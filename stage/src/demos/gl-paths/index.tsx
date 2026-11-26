import { Check, Search } from 'lucide-react'
import { Roll, Stage, type Act } from '../../../kit'
import { ACCENT } from '../gl-hero/shared'
import '../gl-hero/tiles.css'
import './tile.css'

// Decision: guided first, direct after. A new operator is walked through the
// guided steps to a first publication. A returning operator skips them: the
// search below finds the item and its stock in one step. The steps reset when
// the search finishes, as the next new product starts.
type S = { step: number; q: string; hit: boolean }
const STEPS = ['Add product', 'Review evidence', 'Check readiness']

async function script(a: Act<S>) {
  await a.wait(1000)
  for (const n of [1, 2, 3]) { await a.set({ step: n }); await a.wait(650) }
  await a.wait(500)
  await a.type('q', 'Peach', { interval: 120 })
  await a.set({ hit: true })
  await a.wait(2200)
  await a.set({ q: '', hit: false, step: 0 })
  await a.wait(500)
}

export default function GlPaths() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 300, width: 342, height: 300 }} initial={{ step: 0, q: '', hit: false }} poster={{ step: 3, q: 'Peach', hit: true }} script={script} accent={ACCENT} className="gl gt gp">
      {(s) => (
        <div className="gt-card gp-card" style={{ left: 20, top: 18, width: 300, height: 264 }}>
          <div className="gp-sec">
            <div className="gp-cap">First publication</div>
            {STEPS.map((t, i) => (
              <div key={t} className="gp-step" data-on={s.step === i || undefined} data-done={s.step > i || undefined}>
                <span className="gp-n"><b className="n">{i + 1}</b><Check className="c" size={13} strokeWidth={3} /></span>{t}
              </div>
            ))}
          </div>
          <div className="gp-sec gp-sec--b">
            <div className="gp-cap">Returning operator</div>
            <div className="gp-search"><Search size={16} /><span className="gp-q"><i data-hide={s.q ? true : undefined}>Search this workspace</i>{s.q}</span></div>
            <div className="gp-hit" data-on={s.hit || undefined}><b>Peach Orchard Chew</b><span><Roll>{s.hit ? '24 avail' : '0 avail'}</Roll></span></div>
          </div>
        </div>
      )}
    </Stage>
  )
}
