import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://budak-atolye.vercel.app',
  server: { port: 4321, host: '127.0.0.1' },
  devToolbar: { enabled: false },
});
