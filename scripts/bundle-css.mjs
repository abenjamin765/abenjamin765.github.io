// Deploy-time CSS bundling. Run on the staged copy of the site, never on the repo:
//   node scripts/bundle-css.mjs _site
// For each HTML page, the stylesheets linked in <head> are joined, in the same
// order, into one file under /assets/css/, and the page links to that file
// instead. The cascade is unchanged; the browser just makes one request
// instead of 5 to 14 before it can paint. Source pages and dev-server.js keep
// using the individual files.
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.argv[2]
if (!root) throw new Error('usage: node scripts/bundle-css.mjs <site dir>')

const htmlFiles = (dir) => readdirSync(dir).flatMap((name) => {
  const p = join(dir, name)
  return statSync(p).isDirectory() ? htmlFiles(p) : name.endsWith('.html') ? [p] : []
})

// Strip comments and indentation. Leaves strings and selectors alone.
const minify = (css) => css
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\n\s*/g, '\n')
  .replace(/\n+/g, '\n')
  .trim()

const linkRe = /<link\b[^>]*\brel=["']?stylesheet["']?[^>]*>/g
const hrefOf = (tag) => (tag.match(/\bhref=["']?([^"'\s>]+)/) || [])[1]
const bundles = new Map()
mkdirSync(join(root, 'assets/css'), { recursive: true })

for (const file of htmlFiles(root)) {
  const html = readFileSync(file, 'utf8')
  const end = html.indexOf('</head>')
  if (end < 0) continue
  const head = html.slice(0, end)
  const tags = head.match(linkRe) || []
  const hrefs = [...new Set(tags.map(hrefOf))]
  if (hrefs.length < 2 || hrefs.some((h) => !h || !h.startsWith('/') || h.includes('{{') || tags.some((t) => /\bmedia=/.test(t)))) continue

  const css = hrefs.map((h) => `/* ${h} */\n` + minify(readFileSync(join(root, h.split('?')[0]), 'utf8'))).join('\n')
  const name = `/assets/css/${createHash('sha256').update(css).digest('hex').slice(0, 10)}.css`
  if (!bundles.has(name)) writeFileSync(join(root, name), css)
  bundles.set(name, hrefs)

  let first = true
  const newHead = head.replace(linkRe, () => (first ? ((first = false), `<link rel="stylesheet" href="${name}">`) : ''))
  writeFileSync(file, newHead + html.slice(end))
}
for (const [name, hrefs] of bundles) console.log(name, '<-', hrefs.join(' '))
