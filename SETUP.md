# Code for Kids — Local Setup

## Requirements

- Node.js 20+ (22 recommended)
- npm 10+
- Chrome or Safari (best for Read Aloud / Speech)

## Install & run

```bash
# 1. Unzip, then enter the folder
cd code-for-kids

# 2. Install dependencies
npm install

# 3. Copy env file (optional keys for Help Kat / Supabase)
cp .env.example .env

# 4. Start the app
npm run dev
```

Open **http://127.0.0.1:4321**

Download page (zip + setup reminders): **http://127.0.0.1:4321/download.html**

## Quick smoke test

1. Click **Try as guest**
2. Open **Studio** — keep **when program starts**, snap **print** under it → `Hello World` → **Run**
3. Confirm the console shows `Hello World`
4. Open a **lesson** → **Read this lesson aloud**
5. Click **Help Kat** → ask: `What is a print block?`

## Help Kat API keys (Gemini / Grok)

Help Kat calls a **server** route (`/api/help-kat`). Keys must **never** use a `VITE_` prefix.

1. Get a key from [Google AI Studio](https://aistudio.google.com/apikey) and/or [xAI](https://console.x.ai/).
2. Put it in `.env` (same folder as `package.json`):

```bash
GEMINI_API_KEY=your_gemini_key_here
# optional model override
GEMINI_MODEL=gemini-2.0-flash

# and/or Grok
XAI_API_KEY=your_xai_key_here
# GROK_API_KEY=...   # alias for XAI_API_KEY
# XAI_MODEL=grok-2-latest
```

3. Restart the dev server (`Ctrl+C`, then `npm run dev`).
4. Ask Help Kat something — if the key works, the demo banner goes away.

Priority: **Gemini first**, then **Grok**, then built-in kid-friendly demo replies.

### Cloudflare Pages (recommended host)

Do **not** use GitHub Pages for Help Kat — it has no server. Use Cloudflare Pages:

- Build: `npm run build` → output `dist`
- Function: `functions/api/help-kat.ts` → `POST /api/help-kat`
- Secrets: `GEMINI_API_KEY`, `XAI_API_KEY`
- Supabase build vars: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`

Full guide: **[CLOUDFLARE.md](CLOUDFLARE.md)** (`npm run deploy` or connect the GitHub repo in the Cloudflare dashboard).

## Optional Supabase

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Run `supabase/schema.sql` in the Supabase SQL editor. Without these, the app uses browser `localStorage` demo mode.

## Other commands

```bash
npm run build    # production build
npm run preview  # preview build + Help Kat API middleware
npm run lint     # oxlint
```

## Troubleshooting

| Issue | Fix |
|---|---|
| Port 4321 in use | Stop other Vite processes, or change `server.port` in `vite.config.ts` |
| Blocked host / Cursor preview | Keep `server.allowedHosts: true` in `vite.config.ts` |
| Help Kat demo only | Add `GEMINI_API_KEY` or `XAI_API_KEY` to `.env` and restart |
| Read aloud silent | Use Chrome/Safari; click the page once; install system voices |
| Blockly blank / cut off | Resize the window once, or hard refresh; studio auto-resizes the canvas |
| Zip download | Open `/download.html` or click **Zip** in the nav |
