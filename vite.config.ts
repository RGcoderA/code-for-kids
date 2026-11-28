import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { helpKatApiPlugin } from './vite-plugins/help-kat-api.ts'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, rootDir, '')
  // Expose server secrets to the Vite middleware process only (never to the browser bundle).
  process.env.GEMINI_API_KEY ||= env.GEMINI_API_KEY || ''
  process.env.XAI_API_KEY ||= env.XAI_API_KEY || ''
  process.env.GROK_API_KEY ||= env.GROK_API_KEY || ''
  process.env.GEMINI_MODEL ||= env.GEMINI_MODEL || ''
  process.env.XAI_MODEL ||= env.XAI_MODEL || ''

  return {
  plugins: [react(), tailwindcss(), helpKatApiPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(rootDir, './src'),
    },
  },
  server: {
    port: 4321,
    host: '0.0.0.0',
    strictPort: true,
    // Cursor port-forward hosts change per session; allow all so the proxy works.
    allowedHosts: true,
  },
  preview: {
    port: 4321,
    host: '0.0.0.0',
    allowedHosts: true,
  },
  optimizeDeps: {
    exclude: ['pyodide'],
  },
  worker: {
    format: 'es',
  },
}
})
