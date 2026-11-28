import type { Connect, Plugin } from 'vite'
import { POST } from '../api/help-kat.ts'

/** Mounts POST /api/help-kat during `vite` / `vite preview` using the same handler as production. */
export function helpKatApiPlugin(): Plugin {
  const mount = (middlewares: Connect.Server) => {
    middlewares.use('/api/help-kat', (req, res, next) => {
      if (req.method === 'OPTIONS') {
        res.statusCode = 204
        res.end()
        return
      }
      if (req.method !== 'POST') {
        next()
        return
      }

      const chunks: Buffer[] = []
      req.on('data', (c: Buffer) => chunks.push(c))
      req.on('end', () => {
        void (async () => {
          try {
            const raw = Buffer.concat(chunks).toString('utf8') || '{}'
            const request = new Request('http://localhost/api/help-kat', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: raw,
            })
            const response = await POST(request)
            const text = await response.text()
            res.statusCode = response.status
            res.setHeader('Content-Type', response.headers.get('Content-Type') || 'application/json')
            res.end(text)
          } catch (err) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(
              JSON.stringify({
                error: err instanceof Error ? err.message : 'Help Kat server error',
              }),
            )
          }
        })()
      })
    })
  }

  return {
    name: 'help-kat-api',
    configureServer(server) {
      mount(server.middlewares)
    },
    configurePreviewServer(server) {
      mount(server.middlewares)
    },
  }
}
