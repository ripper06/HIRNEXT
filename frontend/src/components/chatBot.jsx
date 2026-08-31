import { useState } from "react";
import axios from "axios";
import "../index.css";

export default function ChatBot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [jd, setJd] = useState("");
  const [resume, setResume] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [fileName, setFileName] = useState("");

  // 🔥 Send message
  const sendMessage = async (customMsg = null) => {
    const msg = customMsg || input;
    if (!msg) return;

    // 🚨 Prevent sending without resume
    if (!resume || resume.trim().length < 50) {
      alert("Please upload a valid resume PDF first.");
      return;
    }

    // 🚨 Prevent sending while uploading
    if (uploading) {
      alert("Resume is still uploading, please wait...");
      return;
    }

    console.log("Sending Resume Length:", resume.length);

    setMessages((prev) => [...prev, { role: "user", text: msg }]);
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8000/chat-bot/chat", {
        message: msg,
        jd,
        resume,
      });

      setMessages((prev) => [
        ...prev,
        { role: "bot", text: res.data.reply },
      ]);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
    setInput("");
  };

  // 🔥 PDF Upload Handler
  const handleFileUpload = async (file) => {
    if (!file) return;

    setFileName(file.name);
    const formData = new FormData();
    formData.append("resume", file);

    setUploading(true);

    try {
      const res = await axios.post(
        "http://localhost:8000/chat-bot/upload-resume",
        formData
      );

      const extractedText = res.data.text;

      console.log("Extracted Text Length:", extractedText.length);

      // 🚨 Handle empty or invalid PDF
      if (!extractedText || extractedText.trim().length < 50) {
        alert("This PDF has no readable text. Try another resume.");
        setUploading(false);
        return;
      }

      setResume(extractedText);

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "Resume uploaded and processed successfully.",
        },
      ]);

    } catch (err) {
      console.error(err);
      alert("Error uploading resume");
    }

    setUploading(false);
  };

  return (
    <div className="app">
      
      {/* LEFT PANEL */}
      <div className="sidebar">
        <h2>📄 Job Assistant</h2>

        {/* 🔥 PDF Upload */}
        <div className="upload-box">
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => handleFileUpload(e.target.files[0])}
          />
          {uploading && <p className="status">Uploading & parsing...</p>}
          {fileName && <p className="filename">{fileName}</p>}
        </div>

        <textarea
          placeholder="Paste Job Description..."
          value={jd}
          onChange={(e) => setJd(e.target.value)}
        />

        <textarea
          placeholder="Resume auto-filled from PDF..."
          value={resume}
          onChange={(e) => setResume(e.target.value)}
        />

        <div className="buttons">
          <button
            disabled={!resume || uploading}
            onClick={() => sendMessage("What skills are required?")}
          >
            Skills
          </button>

          <button
            disabled={!resume || uploading}
            onClick={() => sendMessage("Give ATS score")}
          >
            ATS
          </button>

          <button
            disabled={!resume || uploading}
            onClick={() => sendMessage("Improve my resume")}
          >
            Improve
          </button>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="chat-section">

        <div className="chat-box">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`message ${msg.role}`}
              style={{ whiteSpace: "pre-line" }}
            >
              {msg.text}
            </div>
          ))}

          {loading && <div className="typing">Typing...</div>}
        </div>

        <div className="input-area">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask something..."
          />
          <button onClick={() => sendMessage()}>Send</button>
        </div>

      </div>
    </div>
  );
}