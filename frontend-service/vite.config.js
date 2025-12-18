import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/auth': {
        target: 'http://localhost:8888',
        changeOrigin: true,
      },

      '/courses': {
        target: 'http://localhost:8888',
        changeOrigin: true,
      },
      '/students': {
        target: 'http://localhost:8888',
        changeOrigin: true,
      },
      '/teachers': {
        target: 'http://localhost:8888',
        changeOrigin: true,
      },
      '/enrollments': {
        target: 'http://localhost:8888',
        changeOrigin: true,
      },
      '/certificates': {
        target: 'http://localhost:8888',
        changeOrigin: true,
      },
      // Fallback
      '/api': {
        target: 'http://localhost:8888',
        changeOrigin: true,
      }
    }
  }
})
