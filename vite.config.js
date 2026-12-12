import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react()],
  base: './',
  server: { port: 5174 },
  build: {
    rollupOptions: {
      input: {
        mia: resolve(__dirname, 'index.html'),
        rafa: resolve(__dirname, 'rafa.html'),
      },
    },
  },
});
