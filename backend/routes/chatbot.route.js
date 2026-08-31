import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import multer from "multer";
import PDF2Json from "pdf2json";
 
const router = express.Router();


dotenv.config();


const upload = multer({
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== "application/pdf") {
      return cb(new Error("Only PDF files are allowed"));
    }
    cb(null, true);
  },
});

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// ✅ New PDF text extractor using pdfjs-dist
function extractTextFromPDF(buffer) {
  return new Promise((resolve, reject) => {
    const parser = new PDF2Json(null, 1); // 1 = suppress verbose logs

    parser.on("pdfParser_dataError", (err) => reject(err.parserError));

    parser.on("pdfParser_dataReady", (data) => {
      try {
        const text = data.Pages.flatMap((page) =>
          page.Texts.map((t) => {
            try {
              return decodeURIComponent(t.R[0].T); // ✅ safe decode per token
            } catch {
              return t.R[0].T; // ✅ fallback: use raw value if decode fails
            }
          })
        ).join(" ");

        resolve(text.trim());
      } catch (err) {
        reject(err);
      }
    });

    parser.parseBuffer(buffer);
  });
}
// --- Prompt builder ---
function buildPrompt(message, jd, resume) {
  let prompt = `
You are an AI Job Assistant.

Job Description:
${jd}

Resume:
${resume}

User Question:
${message}

Instructions:
- DO NOT use markdown (no **, ##, etc.)
- Use simple plain text
- Use "-" for bullet points
- Keep response clean and structured

Tasks:
- Extract required skills
- Compare resume with JD
- Give ATS score (0-100%)
- Suggest improvements
`;

  if (message.toLowerCase().includes("ats")) {
    prompt += `
Return strictly in this format:

Required Skills:
-

Match Percentage:
-

Missing Skills:
-

Suggestions:
-
`;
  }

  return prompt;
}

// --- Chat endpoint ---
router.post("/chat", async (req, res) => {
  const { message, jd, resume } = req.body;

  if (!message || !jd || !resume) {
    return res.status(400).json({ reply: "message, jd, and resume are all required." });
  }

  try {
    const prompt = buildPrompt(message, jd, resume);

    let response;
    try {
      response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
    } catch (err) {
      console.warn("⚠️ Primary model failed, switching to fallback...", err.message);
      response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
    }

    res.json({ reply: response.text });

  } catch (err) {
    console.error("Chat error:", err);
    res.status(500).json({ reply: "Something went wrong. Please try again." });
  }
});

// --- Resume upload endpoint ---
router.post("/upload-resume", upload.single("resume"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  try {
    const text = await extractTextFromPDF(req.file.buffer); // ✅ uses new extractor

    if (!text) {
      return res.status(422).json({ error: "PDF appears to be empty or unreadable" });
    }

    res.json({ text });

  } catch (err) {
    console.error("PDF parse error:", err);
    res.status(500).json({ error: "Failed to parse PDF" });
  }
});

// --- Multer error handler ---
router.use((err, req, res, next) => {
  if (err.message === "Only PDF files are allowed") {
    return res.status(400).json({ error: err.message });
  }
  next(err);
});


export default router;

