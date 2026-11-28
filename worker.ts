/**
 * Cloudflare Worker entry for Code for Kids.
 * - POST /api/help-kat → Help Kat (Gemini / Grok)
 * - everything else → static assets from dist/ (SPA)
 */
import { handleHelpKat, handleHelpKatOptions, type HelpKatEnv } from './api/help-kat-handler.ts'

export interface Env extends HelpKatEnv {
    ASSETS: { fetch: (request: Request) => Promise<Response> }
}

export default {
    async fetch(request: Request, env: Env): Promise<Response> {
        const url = new URL(request.url)

        if (url.pathname === '/api/help-kat' || url.pathname === '/api/help-kat/') {
            if (request.method === 'OPTIONS') {
                return handleHelpKatOptions(request)
            }
            if (request.method === 'POST') {
                return handleHelpKat(request, env)
            }
            return new Response('Method Not Allowed', { status: 405 })
        }

        // Serve Vite build (React Router SPA fallback via not_found_handling)
        return env.ASSETS.fetch(request)
    },
}