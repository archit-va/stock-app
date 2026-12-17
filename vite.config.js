import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import { readFileSync } from 'node:fs'
import { formatVersion, istStamp } from './src/lib/version.js'

const { n } = JSON.parse(readFileSync(new URL('./version.json', import.meta.url), 'utf8'))

// Lowercase-only file names (hex hashes): safe even if a tool or host changes upper/lower case.
export default defineConfig({
  define: { __APP_VERSION__: JSON.stringify(formatVersion(n)), __BUILD_TIME__: JSON.stringify(istStamp()) },
  build: { rollupOptions: { output: { hashCharacters: 'hex', chunkFileNames: (c) => `assets/${c.name.toLowerCase()}-[hash].js`, entryFileNames: 'assets/[name]-[hash].js', assetFileNames: 'assets/[name]-[hash][extname]' } } },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      manifest: {
        name: 'Stock Taking',
        short_name: 'Stock',
        start_url: '/',
        display: 'standalone',
        background_color: '#f8fafc',
        theme_color: '#0f172a',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
      workbox: { navigateFallback: '/index.html', skipWaiting: true, clientsClaim: true, cleanupOutdatedCaches: true },
    }),
  ],
})
