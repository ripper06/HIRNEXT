# HIRNEXT

A full-stack job portal with a Node/Express backend and a React + Vite frontend.

## Tech stack
- Backend: Node.js, Express, Mongoose (MongoDB), JWT
- Frontend: React, Vite, Tailwind CSS
- Services: Cloudinary (file storage), Google GenAI (chatbot/ATS)

## Quickstart
1. Clone the repository

2. Backend (development)

```bash
cd backend
npm install
npm run dev
```

3. Frontend (development)

```bash
cd frontend
npm install
npm run dev
```

4. Build frontend

```bash
cd frontend
npm run build
```

## Environment variables
Create a `.env` file in the `backend/` folder and define at minimum:

- `PORT` — backend port (example: `5000`)
- `MONGO_URI` — MongoDB connection string
- `SECRET_KEY` — JWT signing secret
- `GEMINI_API_KEY` — Google GenAI API key (used by the chatbot)
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

Notes:
- Cloudinary credentials are used by `backend/utils/cloudinary.js` for uploads.
- CORS origin is set to `http://localhost:5173` in `backend/index.js` by default.

## NPM scripts
- Backend: `npm run dev` (nodemon) — see `backend/package.json`
- Frontend: `npm run dev`, `npm run build` — see `frontend/package.json`

## API (high level)
- User routes: `/api/v1/user` — authentication, profile, uploads
- Company routes: `/api/v1/company`
- Job routes: `/api/v1/job`
- Application routes: `/api/v1/application`
- Chat & resume parsing: `/chat-bot` — chatbot and resume upload endpoints

See the `backend/routes` directory for exact endpoints and controllers.

## Important files
- `backend/index.js` — server entry (CORS origin: `http://localhost:5173`)
- `backend/utils/db.js` — MongoDB connection
- `backend/utils/cloudinary.js` — Cloudinary configuration and uploader
- `backend/routes/chatbot.route.js` — resume parsing and AI assistant endpoints
- `frontend/src` — React app source and components

## Notes & tips
- Ensure `MONGO_URI` and `SECRET_KEY` are set before starting the backend.
- The chatbot feature requires a valid `GEMINI_API_KEY` and may incur billing.
- Profile/resume uploads require Cloudinary credentials.


