import path from 'path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // IMPORTANT: set the base to the repository name when publishing to GitHub Pages
  base: '/olympic-hotel/',

  plugins: [react()],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },

  build: {
    // Target modern browsers (ES2020+)
    target: 'es2020',

    // Minify with oxc (Vite 8 default, esbuild no longer bundled)
    minify: true,

    // Warn if any chunk > 500KB
    chunkSizeWarningLimit: 500,

    rollupOptions: {
      output: {
        // Split vendor code into its own chunk for better caching
        manualChunks: (id: string) => {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor'
          }
          if (id.includes('@radix-ui')) {
            return 'radix'
          }
        },
      },
    },
  },

  // Dev server
  server: {
    port: 5173,
    open: true,
    // Allow LAN access so you can test on your phone
    host: true,
  },

  // Preview server (after `vite build`)
  preview: {
    port: 4173,
    host: true,
  },
})