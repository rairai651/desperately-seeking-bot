# Demo Backend

This is a small Express backend for testing the Desperately Seeking Bot frontend integration. It returns clearly labelled sample analysis text; it does **not** call an AI model.

## Run

Open a terminal in this `backend` folder and run:

```bash
npm install
npm run dev
```

The API runs at `http://localhost:5000`.

- `GET /api/health` checks the server.
- `POST /api/analyze` accepts `{ "problem": { "title": "...", "category": "...", "description": "..." } }` and returns `{ "analysis": "...", "mode": "demo" }`.
- `GET /api/submissions` lists submissions stored in memory while the server is running.

Submissions are not persistent and are cleared when the server restarts. This is for local demonstration only, not production use.
