import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `base: './'` keeps asset URLs relative, so the same build works on
// GitHub Pages (served from /portfolio_site/) and on Vercel (served from /).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
