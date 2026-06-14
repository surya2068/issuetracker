import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// FastAPI Gateway runs on port 8000
// Spring Boot Backend runs on port 8080
// Node.js Backend runs on port 3001
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // All /api calls go to the FastAPI gateway which routes them further
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
