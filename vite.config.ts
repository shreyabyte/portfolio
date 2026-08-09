import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR can be disabled via the `DISABLE_HMR` environment variable.
      // File watching may be disabled to avoid flicker during automated edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // When `DISABLE_HMR` is true, disable file watching to save CPU.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
