import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'

// Serve the SPA with a real 404 for unknown navigation requests in local preview.
function status(server) {
  const ids = JSON.parse(fs.readFileSync('src/data/generated/services.json')).map((s) => s.id)
  const route = new RegExp(
    '^/(?:((?:lv|en|ru)(?:/(?:experience|contact|consultation|studio|privacy|prices|services(?:/(?:' +
      ids.join('|') +
      '))?))?)/?)?$',
  )
  server.middlewares.use((req, res, next) => {
    const path = req.url.split('?')[0]
    if (req.headers.accept?.includes('text/html') && !route.test(path) && path != '/index.html') {
      res.writeHead(404, {
        'Content-Type': 'text/html; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
      })
      return res.end(fs.readFileSync('dist/index.html'))
    }
    next()
  })
}
export default defineConfig({
  build: { sourcemap: false },
  plugins: [react(), { name: 'demo-status', configurePreviewServer: status }],
  server: {
    fs: {
      deny: [
        '.env',
        '.env.*',
        '*.{crt,pem}',
        '**/.git/**',
        '**/LUNA_STUDIO_RIGA_PREMIUM_WEBSITE_PACK/**',
        '**/artwork/**',
        '**/qa/**',
        '**/*.md',
      ],
    },
  },
  preview: { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
})
