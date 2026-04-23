import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
      '@assets': '/src/assets',
      '@component': '/src/component',
      '@data': '/src/data-nodes',
      '@tree': '/src/component/tree-components',
    },
  },
})
