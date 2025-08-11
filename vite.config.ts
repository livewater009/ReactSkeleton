import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000,
    open: true,
    cors: true,
  },
  preview: {
    host: true,
    port: parseInt(process.env.PORT) || 4173,
    allowedHosts: ['palm-detect-frontend.onrender.com']
  }
}) 