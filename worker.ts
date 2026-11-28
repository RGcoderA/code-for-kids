/**
 * Cloudflare Worker — only handles Help Kat API.
 * Static files (including /illustrations/*.png) are served by Assets automatically.
 */
import { handleHelpKat, handleHelpKatOptions, type HelpKatEnv } from './api/help-kat-handler.ts'

export interface Env extends HelpKatEnv {
    ASSETS: { fetch: (request: Request) => Promise<Response> }
}

export default {
    async fetch(request: Request, env: Env): Promise<Response> {
        const url = new URL(request.url)

        // With run_worker_first = ["/api/*"], this Worker mainly sees API calls.
        if (url.pathname === '/api/help-kat' || url.pathname === '/api/help-kat/') {
            if (request.method === 'OPTIONS') {
                return handleHelpKatOptions(request)
            }
            if (request.method === 'POST') {
                return handleHelpKat(request, env)
            }
            return new Response('Method Not Allowed', { status: 405 })
        }

        // Fallback: serve static assets / SPA
        return env.ASSETS.fetch(request)
    },
}