import { defineConfig } from 'vite';

export default defineConfig({
  base: '/tbsa_demo/',
  server: {
    port: 3000,
    open: true,
    host: '0.0.0.0',
    allowedHosts: true,
  },
});
