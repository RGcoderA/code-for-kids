/**
 * Cloudflare Pages Function → POST /api/help-kat
 * Set secrets in the Cloudflare dashboard (or `wrangler pages secret`).
 */
import { handleHelpKat, handleHelpKatOptions, type HelpKatEnv } from '../../api/help-kat-handler'

interface PagesContext {
  request: Request
  env: HelpKatEnv
}

export async function onRequestOptions(context: PagesContext): Promise<Response> {
  return handleHelpKatOptions(context.request)
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  return handleHelpKat(context.request, context.env)
}
