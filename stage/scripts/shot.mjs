// node scripts/shot.mjs <url> <out.png> [width] — full-page screenshot
import { chromium } from 'playwright-core'
const [url, out, w = '1280'] = process.argv.slice(2)
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH })
const p = await b.newPage({ viewport: { width: +w, height: 900 }, deviceScaleFactor: 1 })
await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500)
await p.screenshot({ path: out, fullPage: true }); await b.close()
