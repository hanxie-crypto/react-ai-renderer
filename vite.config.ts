import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  root: './',
  server: {
    port: 3456,
    open: '/index.html'
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@examples': path.resolve(__dirname, './examples')
    }
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('development')
  }
});