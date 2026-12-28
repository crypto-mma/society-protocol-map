import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative asset paths, so dist/ works from any subpath.
  base: './',
  plugins: [react(), tailwindcss()],
})
