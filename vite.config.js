import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Respect the port injected by the preview/host (falls back to Vite default).
    port: process.env.PORT ? Number(process.env.PORT) : undefined,
    host: true,
  },
  build: {
    target: 'es2018',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // Split heavy vendor libs into their own cacheable chunks.
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('framer-motion')) return 'motion'
            if (id.includes('swiper')) return 'swiper'
            if (
              id.includes('react-router') ||
              id.includes('/react-dom/') ||
              id.includes('/react/')
            )
              return 'react-vendor'
          }
        },
      },
    },
  },
})
