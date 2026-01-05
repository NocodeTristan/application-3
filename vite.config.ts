import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
      react(),
      tailwindcss(),],
  base: './',
  resolve: {
    alias: {
      '@nocodex': path.resolve(__dirname, './src/nocodex'),
      '@': path.resolve(__dirname, './src')
    }
  }
})
