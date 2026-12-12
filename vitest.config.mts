import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./setupTests.ts'],
    include: ['components/**/*.test.{ts,tsx}'],
  },
  resolve: {
    alias: {
      components: path.resolve(import.meta.dirname, 'components'),
      constants: path.resolve(import.meta.dirname, 'constants'),
      pages: path.resolve(import.meta.dirname, 'pages'),
      styles: path.resolve(import.meta.dirname, 'styles'),
    },
  },
});
