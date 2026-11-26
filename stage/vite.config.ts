import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

// Builds the case-study demos into ../assets/stage as static ES modules (no build step for the site itself).
// The entry is content-hashed so a cached loader can never point at chunks a rebuild deleted;
// after each build, every page's <script> tag is rewritten to the new entry name.
const site = resolve(__dirname, '..')

function rewritePages(): Plugin {
  return {
    name: 'rewrite-page-entry',
    writeBundle(_, bundle) {
      const entry = Object.values(bundle).find((f) => f.type === 'chunk' && f.isEntry)
      if (!entry) return
      const pages = ['index.html', '404.html', ...readdirSync(join(site, 'work')).filter((f) => f.endsWith('.html')).map((f) => `work/${f}`)]
      for (const page of pages) {
        const file = join(site, page)
        const html = readFileSync(file, 'utf8')
        const next = html.replace(/\/assets\/stage\/mount(?:-[\w-]+)?\.js/g, `/assets/stage/${entry.fileName}`)
        if (next !== html) writeFileSync(file, next)
      }
    },
  }
}

export default defineConfig(({ command }) => ({
  plugins: [react(), rewritePages()],
  base: command === 'build' ? '/assets/stage/' : '/',
  server: { host: '127.0.0.1' },
  build: {
    target: 'es2022', outDir: '../assets/stage', emptyOutDir: true,
    rollupOptions: { input: { mount: 'src/mount.tsx' }, output: { entryFileNames: '[name]-[hash].js', chunkFileNames: '[name]-[hash].js', assetFileNames: '[name]-[hash][extname]' } },
  },
  resolve: { dedupe: ['react', 'react-dom'] },
}))
