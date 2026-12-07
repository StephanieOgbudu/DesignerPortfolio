import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base + fixed file names: the build runs from any folder or host
// (Netlify, GitHub Pages, the claude.ai link) without path changes.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/app.js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
});
