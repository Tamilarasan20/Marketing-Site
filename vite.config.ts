import { defineConfig, type Plugin } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import homeConfig from './home.config.json'
import { existsSync, readFileSync } from 'fs'
import { menuHtml } from './src/app/data/homeMenus'
import { footerHtml } from './src/app/data/siteLinks'
import { liveDemoHtml } from './src/lib/liveDemo'
import { ENGLISH, languageOf } from './src/i18n/site/languages'
import { darkColors, themeScript } from './dark-theme'
import { blogData } from './blog-data'

// Home 2 is a standalone page. It gets the site's footer and menus here, so every page shows the
// same ones, and in development it is served at the addresses it has in production.
const home2: Plugin = {
  name: 'home-2',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => html.replace('<!--site-footer-->', footerHtml).replace('<!--live-demo-->', liveDemoHtml).replace('<!--site-products-->', () => menuHtml('product')).replace('<!--site-solutions-->', () => menuHtml('solutions')).replace('<!--site-resources-->', () => menuHtml('resources')),
  },
  // Preview must serve the prerendered route before Vite falls back to the standalone homepage.
  configurePreviewServer(server) {
    server.middlewares.use((req, _res, next) => {
      const [route, query] = (req.url || '').split('?')
      if (/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/i.test(route)) {
        const html = route + '/index.html'
        if (existsSync(path.join(server.config.root, server.config.build.outDir, html))) {
          req.url = html + (query ? '?' + query : '')
        }
      }
      next()
    })
  },
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const [path, query] = (req.url ?? '').split('?')
      if (path === '/home-2' || (path === '/' && homeConfig.home === 2)) req.url = '/home-2/index.html' + (query ? `?${query}` : '')
      next()
    })
    // The footer's status light. On the published site Vercel runs this file.
    server.middlewares.use('/api/status', (_req, res, next) => {
      server.ssrLoadModule('/api/status.ts').then(async (status) => {
        const answer: Response = await status.default()
        res.setHeader('Content-Type', 'application/json')
        res.end(await answer.text())
      }).catch(next)
    })
    // The AEO checker, in the same way.
    server.middlewares.use('/api/aeo-check', (req, res, next) => {
      const parts: Buffer[] = []
      req.on('data', (part) => parts.push(part)).on('end', () => {
        server.ssrLoadModule('/api/aeo-check.ts').then(async (check) => {
          const body = req.method === 'POST' ? Buffer.concat(parts) : undefined
          const answer: Response = await check.default(new Request('http://localhost/api/aeo-check', { method: req.method, body }))
          res.statusCode = answer.status
          res.setHeader('Content-Type', 'application/json')
          res.end(await answer.text())
        }).catch(next)
      })
    })
  },
}

// Applies a visitor's saved light or dark choice before the page is painted.
const theme: Plugin = {
  name: 'theme',
  transformIndexHtml: { order: 'pre', handler: (html) => html.replace(/<meta name="viewport"[^>]*>/, (tag) => `${tag}\n<script>${themeScript}</script>`) },
}

// In development, /es, /pt-br, /fr and /de pages get their texts here. In a build, prerender.mjs adds them.
const siteText: Plugin = {
  name: 'site-text',
  apply: 'serve',
  transformIndexHtml(html, { originalUrl = '/' }) {
    const language = languageOf(originalUrl.split('?')[0]!)
    if (language === ENGLISH) return html
    const texts = readFileSync(path.resolve(__dirname, `src/i18n/site/locales/${language.code}.json`), 'utf8')
    return html.replace('<html lang="en"', `<html lang="${language.tag}"`).replace('<head>', () => `<head><script>window.__SITE_TEXT__=${texts.replace(/</g, '\\u003c')}</script>`)
  },
}

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    // Our JSX runtime shows the texts in the page's language (src/i18n/site).
    react({ jsxImportSource: '@/i18n/site' }),
    tailwindcss(),
    home2,
    theme,
    siteText,
    blogData(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],

  css: { postcss: { plugins: [darkColors] } },

  build: {
    rollupOptions: {
      input: ['index.html', 'home-2/index.html'],
      output: {
        // Split large, rarely-changing vendor libraries into their own chunks
        // so they cache independently of app code and don't bloat the entry.
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router'],
        },
      },
    },
  },

  server: {
    port: process.env.PORT ? parseInt(process.env.PORT) : 5173,
    strictPort: false,
  },
})
