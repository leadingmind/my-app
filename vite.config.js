import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  css: {
    // optional: if you have extra PostCSS plugins
    postcss: {
      plugins: [
        // you don’t need to include tailwindcss here
        // it’s already handled by @tailwindcss/vite
        // but you can add autoprefixer or others:
        // require('autoprefixer')(),
      ],
    },
  },
})
