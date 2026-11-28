// node scripts/new-deck.mjs <slug> "<Title>" "<description: how I …>"
// Starts /work/slides/<slug>.html from templates/deck.html (with the current demo loader and fresh cache tokens)
// and an empty /work/slides/<slug>.css for the deck's own pieces. Refuses to overwrite.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const [slug, title, description = ''] = process.argv.slice(2)
if (!slug || !title) { console.error('Usage: node scripts/new-deck.mjs <slug> "<Title>" "<description>"'); process.exit(2) }
const site = resolve(import.meta.dirname, '..', '..')
const html = join(site, 'work', 'slides', `${slug}.html`), css = join(site, 'work', 'slides', `${slug}.css`)
if (existsSync(html)) { console.error(`${html} already exists`); process.exit(1) }
const mount = readdirSync(join(site, 'assets', 'stage')).find((f) => /^mount-.*\.js$/.test(f))
const fill = { SLUG: slug, TITLE: title, DESCRIPTION: description, V: Math.floor(Date.now() / 1000), MOUNT: mount, COUNT: 4 }
writeFileSync(html, readFileSync(join(import.meta.dirname, '..', 'templates', 'deck.html'), 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => fill[k]))
if (!existsSync(css)) writeFileSync(css, `/* ${title} deck: pieces only this deck uses. The shared system is /slides.css. */\n`)
console.log(`Created ${html}\nand ${css}`)
