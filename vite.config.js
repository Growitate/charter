import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 1311,
    strictPort: true,
    host: '0.0.0.0',
    allowedHosts: ['charter.cyberpunk.co.in', '.cyberpunk.co.in'],
  },
  preview: {
    port: 1311,
    strictPort: true,
    host: '0.0.0.0',
    allowedHosts: ['charter.cyberpunk.co.in', '.cyberpunk.co.in'],
  },
});

