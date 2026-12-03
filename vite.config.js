import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Static build configuration compatible with GitHub Pages and Netlify
export default defineConfig({
  plugins: [react()],
  base: './',
});
