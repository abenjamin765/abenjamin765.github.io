// node scripts/deck-qa.mjs <slug> [--sizes L,M,W,T,P,H] [--wait 3000] [--still] [--out dir] [--compare dir] [--base url]
//
// QA for a slideshow at /work/slides/<slug>.html. Needs the dev server running (node dev-server.js at the repo root).
//   · renders every slide at each size and saves a JPEG per slide plus a contact sheet per size
//   · checks that nothing inside a stage pokes outside it
//   · collects console errors and failed requests
//   · on the L size: arrow keys (three quick presses), Home/End, prev/next disabled at the ends, every #hash link,
//     and the full-screen toggle
//   · --still renders with reduced motion: demos hold their still frame and entrances show their end state,
//     so two runs are comparable; --compare <dir> then diffs each slide against an earlier --still run
// Exits 1 if anything failed. Output defaults to $TMPDIR/deck-qa/<slug>.
import { mkdirSync, writeFileSync, existsSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { launch } from './browser.mjs'

const args = process.argv.slice(2)
const slug = args[0]?.startsWith('--') ? undefined : args[0]
const opt = (name, fallback) => { const i = args.indexOf(`--${name}`); return i < 0 ? fallback : args[i + 1] }
if (!slug) { console.error('Usage: node scripts/deck-qa.mjs <slug> [--sizes L,M,W,T,P,H] [--wait ms] [--still] [--out dir] [--compare dir]'); process.exit(2) }

const SIZES = { L: [1440, 900, false], M: [1024, 768, false], W: [2560, 1080, false], T: [820, 1180, true], P: [390, 844, true], H: [844, 390, true] }
const sizes = opt('sizes', 'L,M,W,T,P,H').split(',')
const still = args.includes('--still')
const wait = +opt('wait', still ? 900 : 3000)
const base = opt('base', 'http://127.0.0.1:4173')
const out = resolve(opt('out', join(tmpdir(), 'deck-qa', slug + (still ? '-still' : ''))))
const compare = opt('compare')
const url = `${base}/work/slides/${slug}.html`
mkdirSync(out, { recursive: true })
// A fresh run: clear earlier screenshots so contact sheets never mix runs
for (const f of readdirSync(out)) if (/\.jpg$/.test(f)) rmSync(join(out, f))

const problems = []
const browser = await launch()

for (const tag of sizes) {
  const [w, h, mobile] = SIZES[tag]
  const page = await browser.newPage({ viewport: { width: w, height: h }, isMobile: mobile, hasTouch: mobile, reducedMotion: still ? 'reduce' : 'no-preference' })
  page.on('pageerror', (e) => problems.push(`${tag} page error: ${e.message}`))
  page.on('console', (m) => m.type() === 'error' && problems.push(`${tag} console: ${m.text()}`))
  page.on('response', (r) => r.status() >= 400 && problems.push(`${tag} ${r.status()} ${r.url()}`))
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForTimeout(600)
  const ids = await page.$$eval('.slide', (s) => s.map((x) => x.id))
  const stage = await page.$eval('.stage', (e) => { const r = e.getBoundingClientRect(); return `${Math.round(r.width)}×${Math.round(r.height)}` })
  for (const [i, id] of ids.entries()) {
    await page.evaluate((id) => document.getElementById(id).scrollIntoView(), id)
    await page.waitForTimeout(wait)
    const over = await page.evaluate((id) => {
      const st = document.querySelector(`#${id} .stage`), r = st.getBoundingClientRect()
      return [...st.querySelectorAll('h1,h2,p,li,figure,img,svg,canvas,.demo,[class*="c-"] > *')]
        .filter((e) => { const q = e.getBoundingClientRect(); return q.width && q.height && (q.bottom > r.bottom + 1 || q.right > r.right + 1 || q.top < r.top - 1 || q.left < r.left - 1) })
        .filter((e) => !e.closest('.demo--bare'))
        .filter((e) => e.matches('.demo') || !e.closest('.demo'))  // demo content is clipped by its frame; check the frame
        .map((e) => `${e.tagName.toLowerCase()}.${String(e.className.baseVal ?? e.className).split(' ')[0]}`).slice(0, 3)
    }, id)
    if (over.length) problems.push(`${tag} #${id} overflows the stage: ${over.join(', ')}`)
    await page.screenshot({ path: join(out, `${tag}-${String(i + 1).padStart(2, '0')}-${id}.jpg`), type: 'jpeg', quality: 70 })
  }
  console.log(`${tag} ${w}×${h}: ${ids.length} slides, stage ${stage}`)

  if (tag === 'L' && !still) {
    const hash = () => page.evaluate(() => location.hash.slice(1))
    await page.goto(url, { waitUntil: 'networkidle' }); await page.waitForTimeout(500)
    for (let k = 0; k < 3; k++) { await page.keyboard.press('ArrowRight'); await page.waitForTimeout(120) }
    await page.waitForTimeout(1400)
    if ((await hash()) !== ids[3]) problems.push(`keys: three quick presses landed on #${await hash()}, expected #${ids[3]}`)
    await page.keyboard.press('End'); await page.waitForTimeout(1500)
    if ((await hash()) !== ids.at(-1)) problems.push('keys: End did not reach the last slide')
    if (!(await page.$eval('[data-go="1"]', (b) => b.disabled))) problems.push('nav: next not disabled on the last slide')
    await page.keyboard.press('Home'); await page.waitForTimeout(1500)
    if (!(await page.$eval('[data-go="-1"]', (b) => b.disabled))) problems.push('nav: previous not disabled on the first slide')
    for (const id of ids) {
      await page.goto(`${url}#${id}`, { waitUntil: 'networkidle' }); await page.waitForTimeout(700)
      if ((await hash()) !== id) problems.push(`hash: #${id} landed on #${await hash()}`)
    }
    await page.click('.deck-fs'); await page.waitForTimeout(600)
    const fsOn = await page.evaluate(() => !!document.fullscreenElement)
    await page.keyboard.press('f'); await page.waitForTimeout(600)
    const fsOff = await page.evaluate(() => !document.fullscreenElement)
    if (!fsOn || !fsOff) problems.push('full screen: button or F key did not toggle')
    console.log('L navigation, hash links and full screen checked')
  }
  await page.close()
}

// Contact sheets, and the optional diff against an earlier --still run, built in a local page.
const sheet = await browser.newPage({ viewport: { width: 1600, height: 1000 } })
for (const tag of sizes) {
  const [w, h] = SIZES[tag]
  const cols = w > h ? 3 : 7, cw = Math.floor(1600 / cols), ch = Math.round(cw * h / w)
  const files = readdirSync(out).filter((f) => f.startsWith(`${tag}-`) && f.endsWith('.jpg')).sort()
  writeFileSync(join(out, '_sheet.html'), `<body style="margin:0;display:grid;grid-template-columns:repeat(${cols},${cw}px);background:#ddd">${files.map((f) => `<img src="${f}" style="width:${cw}px;height:${ch}px;display:block;outline:1px solid #ccc">`).join('')}</body>`)
  await sheet.setViewportSize({ width: cw * cols, height: Math.ceil(files.length / cols) * ch })
  await sheet.goto('file://' + join(out, '_sheet.html')); await sheet.waitForTimeout(300)
  await sheet.screenshot({ path: join(out, `sheet-${tag}.jpg`), type: 'jpeg', quality: 72, fullPage: true })
}
if (compare) {
  const files = readdirSync(out).filter((f) => /^[A-Z]-\d\d-.*\.jpg$/.test(f) && existsSync(join(compare, f)))
  writeFileSync(join(out, '_diff.html'), '<body></body>')
  await sheet.goto('file://' + join(out, '_diff.html'))
  for (const f of files) {
    const share = await sheet.evaluate(async ([a, b]) => {
      const load = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = src })
      const [x, y] = await Promise.all([load(a), load(b)])
      const c = new OffscreenCanvas(x.width, x.height), g = c.getContext('2d')
      g.drawImage(x, 0, 0); const p = g.getImageData(0, 0, x.width, x.height).data
      g.drawImage(y, 0, 0); const q = g.getImageData(0, 0, x.width, x.height).data
      let n = 0; for (let k = 0; k < p.length; k += 4) if (Math.abs(p[k] - q[k]) + Math.abs(p[k + 1] - q[k + 1]) + Math.abs(p[k + 2] - q[k + 2]) > 60) n++
      return n / (p.length / 4)
    }, [join(out, f), join(resolve(compare), f)].map((path) => 'data:image/jpeg;base64,' + readFileSync(path).toString('base64')))
    if (share > 0.002) problems.push(`diff: ${f} differs from the baseline in ${(share * 100).toFixed(2)}% of pixels`)
  }
  console.log(`compared ${files.length} slides against ${compare}`)
}
await browser.close()

console.log(`\nOutput: ${out}`)
if (problems.length) { console.log(`\n${problems.length} problem(s):\n- ${problems.join('\n- ')}`); process.exit(1) }
console.log('All checks passed.')
