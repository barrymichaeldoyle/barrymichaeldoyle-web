import { cloudflare } from '@cloudflare/vite-plugin';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    target: 'es2022',
    rolldownOptions: {
      onwarn(warning, warn) {
        if (warning.code && ['SOURCEMAP_BROKEN'].includes(warning.code)) {
          return;
        }

        warn(warning);
      },
    },
  },
  plugins: [
    cloudflare({ viteEnvironment: { name: 'ssr' } }),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        autoStaticPathsDiscovery: true,
        failOnError: true,
        filter: ({ path }) => !path.includes('#'),
      },
      pages: [
        { path: '/' },
        { path: '/sudoku' },
        { path: '/howzit' },
        { path: '/howzit/privacy' },
        { path: '/howzit/terms' },
        { path: '/bonk' },
        { path: '/bonk/help' },
        { path: '/bonk/privacy' },
      ],
    }),
    viteReact(),
  ],
});
