import path from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Mirrors the `define` in vite.config.ts so `~/constants` can be imported.
  define: {
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
  },
  resolve: {
    alias: {
      '~': path.resolve(import.meta.dirname, './src'),
    },
  },
});
