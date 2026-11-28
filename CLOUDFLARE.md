# Deploy Code for Kids on Cloudflare Pages

This app is a Vite SPA plus a **Pages Function** at `/api/help-kat` so Gemini/Grok keys stay server-side.

## One-time setup

1. Push this repo to GitHub (or deploy with Wrangler from your machine).
2. In [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → connect the repo.
3. Build settings:
   - **Framework preset:** Vite (or None)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/` (repo root)

Cloudflare automatically picks up `functions/api/help-kat.ts` for `POST /api/help-kat`.

## Environment variables

### Production secrets (Help Kat — server only)

In the Pages project → **Settings** → **Environment variables** (Production + Preview):

| Name | Required | Notes |
|---|---|---|
| `GEMINI_API_KEY` | Recommended | Google AI Studio key |
| `XAI_API_KEY` | Optional | xAI Grok key (fallback) |
| `GEMINI_MODEL` | Optional | default `gemini-2.0-flash` |
| `XAI_MODEL` | Optional | default `grok-2-latest` |

Do **not** prefix these with `VITE_`.

### Build-time vars (Supabase — browser)

| Name | Required | Notes |
|---|---|---|
| `VITE_SUPABASE_URL` | Optional | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Optional | Supabase **anon** key (safe for browser with RLS) |

After adding `VITE_*` vars, trigger a **new deployment** so Vite can bake them into the build.

Then run `supabase/schema.sql` in the Supabase SQL editor and enable Email auth if you want accounts.

## CLI deploy (optional)

```bash
npm install
npx wrangler login
cp .dev.vars.example .dev.vars   # local secrets for pages:dev
# edit .dev.vars with GEMINI_API_KEY / XAI_API_KEY

npm run pages:dev                # local Pages + Function
npm run deploy                   # upload dist + functions
```

Set production secrets once:

```bash
npx wrangler pages secret put GEMINI_API_KEY --project-name=code-for-kids
npx wrangler pages secret put XAI_API_KEY --project-name=code-for-kids
```

## How the pieces fit

```
Browser (Blockly, Pyodide, UI)
  ├─ Supabase JS  ← VITE_SUPABASE_* (anon + RLS)
  └─ POST /api/help-kat
        └─ Pages Function  ← GEMINI_API_KEY / XAI_API_KEY
```

Local Vite (`npm run dev`) still mounts the same Help Kat logic via `vite-plugins/help-kat-api.ts`.

## Checklist after go-live

1. Open your `*.pages.dev` URL → **Try as guest** → Studio → print Hello World.
2. Ask **Help Kat** something — `demo: false` means a live key worked.
3. (Optional) Sign up / log in with Supabase after schema + `VITE_*` vars.
