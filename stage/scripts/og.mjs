// Render 1200x630 share images into /assets/og/<slug>.png.
// Needs the static site served at http://127.0.0.1:4180 (python3 -m http.server 4180 from the repo root).
//   CHROME_PATH=... node stage/scripts/og.mjs [slug ...]
import { chromium } from 'playwright-core'

const ill = (f) => `/newsite/img/work/illustrated/${f}`
const pages = {
  home: ['Staff product designer', 'I make complicated products easier to use and easier to build.', '/assets/img/spots/aaron.webp'],
  'price-adjustments': ['The Home Depot · Order Up', 'Apply a discount without starting the order over.', '/assets/img/spots/price-adjustments.webp'],
  'classroom-assignments': ['Renaissance · Assignments', 'Show teachers which students need help today.', ill('classroom-hero-v2.webp')],
  shapes: ['Shapes · Side project', 'A design system that documents the product, not just the UI.', '/assets/img/spots/shapes.webp'],
  'many-hats': ['Many Hats · Side project', 'AI agents prepare and challenge the work. A person approves it.', '/assets/img/spots/many-hats.webp'],
  'indeed-job-refresh': ['Indeed · Job Refresh', 'Renew a job post without posting it twice.', ill('indeed-job-refresh-hero-v2.webp')],
  'curbside-pickup': ['The Home Depot · Curbside pickup', 'Stay in the car. The store knows you’re here.', ill('curbside-pickup-hero-v3.webp')],
  'a-to-z-first-claim': ['Amazon · Seller Central', 'Turn a first claim into a lesson, not a support call.', ill('a-to-z-first-claim-hero-v2.webp')],
  'green-loom': ['Green Loom · Co-founder', 'One system to run a regulated hemp store.', ill('green-loom-hero-v2.webp')],
  'home-depot-design-leadership': ['The Home Depot · UX MEOW', 'Give designers a place to practice leadership.', ill('home-depot-design-leadership-hero-v2.webp')],
}

const slugs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(pages)
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH })
const p = await b.newPage({ viewport: { width: 1200, height: 630 } })
for (const slug of slugs) {
  const [eyebrow, title, img] = pages[slug]
  const round = slug === 'home' ? 'border-radius:50%;background:#f4f4f5;width:400px;height:400px;object-fit:cover' : ''
  await p.setContent(`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&display=swap"><style>
  body{margin:0;width:1200px;height:630px;background:#fff;font-family:Inter,sans-serif;display:grid;grid-template-columns:1.05fr 1fr;align-items:center;overflow:hidden}
  .t{padding:0 0 0 72px}.e{font:600 18px Inter;letter-spacing:.08em;text-transform:uppercase;color:#71717a;margin-bottom:22px}
  h1{font:700 ${title.length > 55 ? 50 : 58}px/1.06 Inter;letter-spacing:-.03em;color:#111113;margin:0}
  .n{margin-top:36px;font:600 20px Inter;color:#111113}.n span{color:#2747d6}
  .i{display:grid;place-items:center;height:100%;padding-right:48px}img{max-width:100%;max-height:440px;${round}}
  </style></head><body><div class="t"><div class="e">${eyebrow}</div><h1>${title}</h1><div class="n">Aaron Benjamin <span>· aaronbenjamin.design</span></div></div>
  <div class="i"><img src="http://127.0.0.1:4180${img}"></div></body></html>`, { waitUntil: 'networkidle' })
  await p.screenshot({ path: new URL(`../../assets/og/${slug}.png`, import.meta.url).pathname })
  console.log('og', slug)
}
await b.close()
