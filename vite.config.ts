import react from '@vitejs/plugin-react';
import { loadEnv } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vitest/config';

export default defineConfig(({ mode }) => {
  // Set the coordinator timezone before Vitest creates worker threads.
  // test.env runs inside those threads, too late to configure Node's Date.
  if (mode === 'test') process.env.TZ = 'Europe/Warsaw';
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const pagesBase = env.VITE_BASE_PATH;
  if (mode === 'pages' && (!pagesBase || !/^\/(?:[A-Za-z0-9._-]+\/)*$/.test(pagesBase)
    || pagesBase.split('/').some((part) => part === '.' || part === '..'))) {
    throw new Error('Set VITE_BASE_PATH to / for a domain root or /repository-name/ for GitHub Pages.');
  }
  return {
    base: mode === 'pages' ? pagesBase : './',
    plugins: [
      react(),
      VitePWA({
        // Keep public/manifest.webmanifest as the only install manifest.
        manifest: false,
        injectRegister: 'script-defer',
        registerType: 'prompt',
        workbox: {
          // Cache the current JPEG illustrations; retain legacy exercise SVGs as source only.
          globPatterns: ['**/*.{js,css,html,jpg,png,webmanifest}', 'icons/*.svg'],
          cleanupOutdatedCaches: true,
          // An update waits until existing app windows close, preserving drafts.
          skipWaiting: false,
          clientsClaim: false,
        },
      }),
    ],
    test: {
      include: ['src/**/*.test.ts'],
      environment: 'node',
      pool: 'threads',
    },
  };
});
