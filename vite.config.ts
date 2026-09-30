import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the build can be served from a GitHub Pages sub-path.
export default defineConfig({
  base: './',
  plugins: [react()],
})
