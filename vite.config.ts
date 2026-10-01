import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the build works from a GitHub Pages sub-path
// (https://<user>.github.io/procuresmart/). The build goes to docs/ so Pages
// can serve it straight from the main branch.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: 'docs', emptyOutDir: true },
})
