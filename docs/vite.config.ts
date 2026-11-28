import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  root: 'docs',
  plugins: [react()],
  build: { outDir: 'dist', emptyOutDir: true },
  server: { port: 5189, strictPort: true },
  preview: { port: 5189, strictPort: true },
  resolve: { dedupe: ['react', 'react-dom'] },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-dom/client',
      'react/jsx-runtime',
      'react/jsx-dev-runtime',
      'clsx',
      'tailwind-merge',
      'class-variance-authority',
      'shiki',
    ],
  },
});
