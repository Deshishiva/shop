# AI Shopping Chat Agent (Mobiles) - Fullstack Demo

This project is a simple **frontend + backend** demo of an AI shopping chat assistant for mobile phones.
It includes:

- **Frontend**: static HTML/CSS/JS UI (`/frontend`)
- **Backend**: Node.js + Express API that serves the frontend and handles `/api/chat` (`/backend`)
- **Local product catalog**: `frontend/data/mobiles.json`
- **Logic**: local deterministic logic in `backend/aiLogic.js` plus optional OpenAI integration if you provide `OPENAI_API_KEY`.

## Quick start (local)

1. Install Node.js v18+
2. Clone or unzip project
3. Start backend:
```bash
cd backend
npm install
# optionally set OPENAI_API_KEY in your environment
node server.js
```
4. Open `http://localhost:3000` in your browser

## How it works

- Frontend sends `{ query }` to `POST /api/chat`.
- Backend runs `safety.check()` then `aiLogic.getResponse()`.
- `aiLogic.getResponse()` uses local logic first. If `OPENAI_API_KEY` is present, it will attempt to call OpenAI and prefer that reply.
- The server returns either `{ reply: "..." }` or `{ type: "compare", compare: [...] }`

## Notes

- **Security**: Do NOT commit your API keys to the repo. Use environment variables.
- **Model choice**: The `aiLogic` example uses OpenAI as an example. You can replace `callOpenAI()` with calls to Google Gemini or other models.
- **Limitations**: The local logic is simple and meant for demo/assignment use only. For production, add more robust NLU, logging, and testing.
