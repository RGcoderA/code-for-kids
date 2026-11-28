# Code for Kids

Learn Python with colourful drag-and-drop blocks. Blocks generate real Python, which runs safely in the browser with Pyodide.

## Features

- **Coding Studio** — Blockly workspace, live Python (Monaco), Run/Stop console
- **Curriculum** — 8 progressive levels with lessons, quizzes, and practice challenges
- **Challenges** — output-based automatic evaluation (many solutions accepted)
- **Projects** — save / rename / reopen Blockly JSON + Python
- **Gamification** — XP, coins, streaks, achievement badges
- **Auth** — Supabase when configured; local demo mode otherwise

## Stack

React · TypeScript · Vite · Tailwind CSS · Google Blockly · Blockly Python generator · Pyodide (Web Worker) · Monaco Editor · Supabase / PostgreSQL · Lucide

## Quick start

```bash
npm install
cp .env.example .env   # optional — leave empty for demo mode
npm run dev
```

Open [http://127.0.0.1:4321](http://127.0.0.1:4321).

Click **Try as guest** (or register), open **Studio**. Keep the **when program starts** event block, snap a **print** block under it, type `Hello World`, click **Run**.

## Deploy on Cloudflare Pages

Help Kat needs a server function (not GitHub Pages). This repo is ready for **Cloudflare Pages**:

- Static app → `dist/`
- API → `functions/api/help-kat.ts` (`POST /api/help-kat`)
- Secrets → `GEMINI_API_KEY` / `XAI_API_KEY`
- Supabase → `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` (build-time)

See **[CLOUDFLARE.md](CLOUDFLARE.md)** for dashboard + CLI steps (`npm run deploy`).

## Environment variables

| Variable | Description |
|---|---|
| `VITE_SUPABASE_URL` | Supabase project URL (optional) |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon/public key (optional) |
| `GEMINI_API_KEY` | Google Gemini key for Help Kat (server-only) |
| `XAI_API_KEY` / `GROK_API_KEY` | xAI Grok key for Help Kat (server-only fallback) |

Never put the Supabase **service role** key in the frontend. Never prefix AI keys with `VITE_` — they must stay server-side (`/api/help-kat`).

Without Supabase variables the app uses **local demo mode** (profiles, progress, and projects in `localStorage`). Without AI keys, Help Kat still answers with built-in kid-friendly demos.

### Help Kat & Read Aloud

- **Help Kat** — floating assistant (mascot in the corner). Calls Gemini first, then Grok, then demo replies.
- **Read aloud** — lesson pages use the browser Speech API to narrate explanations (no API key).

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite on port **4321** |
| `npm run build` | Typecheck + production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run oxlint |

## Database setup (Supabase)

1. Create a Supabase project.
2. Enable Email authentication.
3. Run [`supabase/schema.sql`](supabase/schema.sql) in the SQL editor (tables + RLS).
4. Copy the project URL and anon key into `.env`.

Row Level Security keeps students to their own `profiles`, `projects`, `student_progress`, `user_achievements`, and `xp_transactions`. Curriculum tables are readable by authenticated users. Parent/teacher linking is reserved for a later phase.

## Architecture

```
src/
  blockly/          Custom kid-friendly blocks + toolbox
  components/
    studio/         Blockly, Monaco, console, input modal
    layout/         Navbar + shell
  context/          Auth (Supabase or local demo)
  data/             Courses, lessons, challenges, achievements
  lib/              Storage, Pyodide runner, evaluation, friendly errors
  pages/            Landing, auth, dashboard, courses, studio, …
  workers/          Pyodide execution Web Worker
supabase/
  schema.sql        PostgreSQL + RLS
```

**Execution pipeline**

1. Student builds blocks in Blockly.
2. Blockly Python generator produces source.
3. Code is sent to a dedicated Web Worker.
4. Pyodide runs the code with timeouts, output limits, and a child-friendly `input()` modal.
5. stdout/stderr return to the React console (never on your application server).

## Deployment

Build static assets with `npm run build` and host the `dist/` folder (Vercel, Netlify, Cursor Apps, etc.).

Set `VITE_SUPABASE_*` in the host’s environment if you want cloud auth/persistence.

## MVP checklist

- [x] Drag PRINT → Hello World → see Python → Run → console output
- [x] Variables, math, if, loops
- [x] Beginner challenge with automatic evaluation
- [x] Save and reopen projects
- [x] Lessons, XP, badges (local / Supabase-ready)
