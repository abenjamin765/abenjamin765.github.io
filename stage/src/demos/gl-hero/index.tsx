import { Check, FileText, Receipt, Upload } from 'lucide-react'
import { Roll, Stage, type Act } from '../../../kit'
import { ACCENT, Btn } from './shared'
import jar from './img/jar.jpg'
import './hero.css'

// Add with AI: three files land in the drop zone and are sorted with labels,
// Fill everything runs the nine steps down the list, and the product fields
// fill with a "From the files" marker. The cursor edits Description and its
// marker clears (a person confirmed it). Start over is the cause of the reset.
//
// Loop (~11s): files; Fill everything; nine steps; fields fill; edit; Start over.

type S = { files: number; lab: number; filling: boolean; k: number; extra: string; conf: boolean; focus: boolean }
const initial: S = { files: 0, lab: 0, filling: false, k: 0, extra: '', conf: false, focus: false }
const EXTRA = ' Easy evenings.'
const poster: S = { files: 3, lab: 3, filling: false, k: 9, extra: EXTRA, conf: true, focus: false }

const FILES = [
  { n: 'coastal-haze-coa.pdf', c: 'haze-coa.pdf', l: 'Lab report' },
  { n: 'receipt-june-delivery.pdf', c: 'receipt-june.pdf', l: 'Receipt' },
  { n: 'coastal-haze-jar.jpg', c: 'haze-jar.jpg', l: 'Product photo' },
]
const STEPS = ['Read label', 'Read lab', 'Read receipt', 'Research strain', 'Expected profile', 'Short description', 'Long description', 'Tags & SEO', 'Photo text']
const FIELDS = [
  { k: 'name', l: 'Name', v: 'Coastal Haze Flower', at: 1 },
  { k: 'strain', l: 'Strain', v: 'Coastal Haze', at: 4 },
  { k: 'thc', l: 'THCA %', v: '25.6', at: 2 },
  { k: 'desc', l: 'Description', v: 'Citrus and pine. Relaxed, focused.', at: 6 },
]

async function script(a: Act<S>) {
  const rest = a.layout === 'wide' ? { x: 890, y: 440 } : { x: 330, y: 580 }
  await a.wait(500)
  for (let i = 1; i <= 3; i++) {
    await a.set({ files: i })
    await a.wait(260)
    await a.set({ lab: i })
    await a.wait(180)
  }
  await a.wait(400)
  a.mark('fill')
  await a.click('fill')
  await a.set({ filling: true })
  for (let k = 1; k <= 9; k++) {
    await a.wait(260)
    await a.set({ k })
  }
  await a.set({ filling: false })
  await a.wait(800)
  a.mark('edit')
  await a.click('desc')
  await a.set({ focus: true })
  for (let i = 1; i <= EXTRA.length; i++) {
    a.put({ extra: EXTRA.slice(0, i), conf: true })
    await a.wait(55)
  }
  await a.set({ focus: false })
  await a.wait(1700)
  a.mark('reset')
  await a.click('reset')
  await a.set(initial)
  await a.move(rest, { duration: 500 })
  await a.wait(300)
}

const ICON = [FileText, Receipt]

export default function GlHero() {
  return (
    <Stage<S>
      width={960}
      height={480}
      compact={{ below: 640, width: 358, height: 616 }}
      initial={initial}
      poster={poster}
      script={script}
      accent={ACCENT}
      cursor={{ at: { wide: { x: 890, y: 440 }, compact: { x: 330, y: 580 } } }}
      className="gl glh"
    >
      {(s, _r, layout) => {
        const compact = layout === 'compact'
        return (
          <div className="gl-panel glh-panel">
            <div className="glh-top">
              <div>
                <div className="glh-title">Add with AI</div>
                <div className="glh-sub">Flower · New product · Tidewater Hemp Co.</div>
              </div>
              <Btn target="fill" kind={s.k === 9 ? 'soft' : undefined}>
                <span className="glh-bs" data-on={s.filling || undefined}><span className="gl-spin" style={{ borderColor: 'rgba(255,255,255,.4)', borderTopColor: '#fff' }} /></span><Roll variant="fade">{s.filling ? 'Filling' : s.k === 9 ? 'Filled' : 'Fill everything'}</Roll>
              </Btn>
            </div>
            <div className="glh-cols">
              <div>
                <div className="glh-cap">Files<Btn kind="ghost" target="reset">Start over</Btn></div>
                <div className="glh-zone" data-has={s.files > 0 || undefined}>
                  <div className="glh-hint"><Upload size={22} strokeWidth={1.8} /><span><b>Add lab reports, receipts and photos</b></span></div>
                  {FILES.map((f, i) => {
                    const Ic = ICON[i]
                    return (
                      <div key={f.n} className="glh-file" data-in={s.files > i || undefined} data-lab={s.lab > i || undefined} style={{ top: compact ? 6 + i * 36 : 12 + i * 68 }}>
                        <span className="glh-fi">{Ic ? <Ic size={18} strokeWidth={1.8} /> : <img src={jar} alt="" draggable={false} />}</span>
                        <div className="glh-fn"><span>{compact ? f.c : f.n}</span><span className="gl-badge">{f.l}</span></div>
                        <span className="glh-ok"><Check size={12} strokeWidth={3} /></span>
                      </div>
                    )
                  })}
                </div>
              </div>
              <div>
                <div className="glh-cap">AI steps</div>
                <div className="glh-steps">
                  {STEPS.map((n, i) => (
                    <div key={n} className="glh-step" data-done={s.k > i || undefined} data-run={(s.filling && s.k === i) || undefined}>
                      <span className="glh-ic"><i className="w" /><i className="r"><span className="gl-spin" /></i><i className="d"><Check size={12} strokeWidth={3} /></i></span>
                      <span className="glh-sn">{n}</span>
                      <span className="glh-sb"><span className="gl-badge gl-badge--blue w">Waiting</span><span className="gl-badge gl-badge--blue r">Running</span><span className="gl-badge d">Done</span></span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="glh-cap">Product</div>
                <div className="glh-fields">
                  {FIELDS.map((f) => {
                    const filled = s.k >= f.at
                    const desc = f.k === 'desc'
                    const mark = filled && !(desc && s.conf)
                    return (
                      <div key={f.k} className={`glh-f glh-f--${f.k}`}>
                        <div className="glh-fl">{f.l}<span className="glh-mk" data-on={mark || undefined}><Check size={14} strokeWidth={2.6} /><span>From the files</span></span></div>
                        <div className={`glh-in${desc ? ' glh-in--tall' : ''}`} data-target={desc ? 'desc' : undefined} data-cursor={desc ? 'ibeam' : undefined} data-filled={filled || undefined} data-conf={(desc && s.conf && !s.focus) || undefined} data-focus={(desc && s.focus) || undefined}>
                          <span className="glh-v">{desc ? f.v + s.extra : f.v}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        )
      }}
    </Stage>
  )
}
