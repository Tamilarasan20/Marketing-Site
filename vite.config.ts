import { defineConfig, type Plugin } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import homeConfig from './home.config.json'

// In development, serve the standalone Home 2 page at the addresses it has in production.
const home2: Plugin = {
  name: 'home-2',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const [path, query] = (req.url ?? '').split('?')
      if (path === '/home-2' || (path === '/' && homeConfig.home === 2)) req.url = '/home-2/index.html' + (query ? `?${query}` : '')
      next()
    })
  },
}

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    home2,
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],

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
