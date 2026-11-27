// node scripts/redraw-price.mjs — renders docs/redraws/price-mockups.html at 3x into the Price case's markdown-*.png (convert to webp after)
import { chromium } from 'playwright-core'
import { resolve } from "node:path"
const site = resolve(import.meta.dirname, "../..")
const src = site + "/docs/redraws/price-mockups.html", out = site + "/newsite/assets/img/folio/project--price-adjustments"
const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage({ viewport: { width: 1400, height: 2600 }, deviceScaleFactor: 3 })
await p.goto('file://' + src); await p.waitForTimeout(500)
await p.evaluate(() => { document.body.style.background = 'transparent' })
const pad = 44
for (const id of ['modal','item-form','order-adjustments','fly-out']) {
  const bb = await p.locator('#' + id).boundingBox()
  await p.screenshot({ path: `${out}/markdown-${id}.png`, omitBackground: true, clip: { x: bb.x - pad, y: bb.y - pad, width: bb.width + pad * 2, height: bb.height + pad * 2 } })
  console.log(id, Math.round(bb.width + pad * 2), Math.round(bb.height + pad * 2))
}
await b.close()
