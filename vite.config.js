import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Normal builds (Vercel, npm run build) keep images and the song as separate cached files.
export default defineConfig({
  plugins: [react()],
  build: { assetsInlineLimit: process.env.INLINE_ASSETS ? 10000000 : 4096 },
})
