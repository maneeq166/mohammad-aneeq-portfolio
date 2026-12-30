import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';
import {generateSeoPages} from './scripts/generate-seo.mjs';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-seo',
      apply: 'build',
      async writeBundle(options) {
        if (!isSsrBuild && options.dir) await generateSeoPages(options.dir);
      },
    },
  ],
  build: {
    sourcemap: false,
    minify: 'esbuild',
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: isSsrBuild ? undefined : {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['motion'],
          icons: ['lucide-react'],
        },
      },
    },
  },
  server: {
    hmr: true,
  },
}));
