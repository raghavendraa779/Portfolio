import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';

/**
 * Resolve Vite base path for GitHub Pages.
 * - Defaults to '/' for local dev and user sites (username.github.io).
 * - Set VITE_BASE_PATH='/<repo-name>/' when deploying as a project repository site.
 */
const base = process.env.VITE_BASE_PATH?.trim() || '/';

export default defineConfig({
  base,
  plugins: [
    {
      enforce: 'pre',
      ...mdx({
        providerImportSource: undefined,
      }),
    },
    react(),
  ],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
});
