import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { buildRss } from './src/lib/rss'

/** Emits /rss.xml from POSTS at build time, and serves the same bytes in dev. */
function rssFeed(): Plugin {
  return {
    name: 'accelerant-rss',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.split('?')[0] !== '/rss.xml') return next()
        res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8')
        res.end(buildRss())
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'rss.xml', source: buildRss() })
    },
  }
}

export default defineConfig({
  plugins: [react(), rssFeed()],
})
