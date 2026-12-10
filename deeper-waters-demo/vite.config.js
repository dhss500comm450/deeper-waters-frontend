import { globSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  build: {
    rolldownOptions: {
      input: ['index.html', ...globSync('pages/**/*.html')],
    },
  },
  plugins: [react()],
})
