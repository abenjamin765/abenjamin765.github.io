import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Builds the case-study demos into ../assets/stage as static ES modules (no build step for the site itself).
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/assets/stage/' : '/',
  server: { host: '127.0.0.1' },
  build: {
    target: 'es2022', outDir: '../assets/stage', emptyOutDir: true,
    rollupOptions: { input: { mount: 'src/mount.tsx' }, output: { entryFileNames: '[name].js', chunkFileNames: '[name]-[hash].js', assetFileNames: '[name]-[hash][extname]' } },
  },
  resolve: { dedupe: ['react', 'react-dom'] },
}))
