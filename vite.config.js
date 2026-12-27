
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const isVercel = process.env.VERCEL === '1'

export default defineConfig({
  base: isVercel ? '/' : '/Renaatus/',

  plugins: [react()],

  server: {
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
})
