import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // Development server configuration
  server: {
    port: 5173,
    open: true
  },

  // Build configuration
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})