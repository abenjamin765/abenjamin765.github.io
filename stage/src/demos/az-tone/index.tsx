import { Roll, Stage, type Act } from '../../../kit'
import { ACCENT, FadeSwap, Seg } from '../az-hero/shared'

// "Teach, don't discipline": one email opening, one switch. The warning tone
// rewrites in place to the guidance tone: subject, first line and tag roll.

type S = { t: 0 | 1 }
async function script(a: Act<S>) {
  await a.wait(1600)
  await a.click({ at: 'g', x: 0.9, y: 0.85 })
  await a.set({ t: 1 })
  await a.wait(3300)
  await a.click({ at: 'w', x: 0.9, y: 0.85 })
  await a.set({ t: 0 })
  await a.move(a.layout === 'wide' ? { x: 620, y: 230 } : { x: 290, y: 230 }, { duration: 500 })
  await a.wait(800)
}
const SUBJ = ['Claim filed on your account', 'Your first A-to-z claim: what to know']
const LINE = ['A customer was refunded. This affects your account.', 'A customer was refunded. Here is what it means and what to do next.']

export default function AzTone() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 480, width: 342, height: 300 }} initial={{ t: 0 }} poster={{ t: 1 }} script={script} accent={ACCENT} cursor={{ at: { wide: { x: 620, y: 230 }, compact: { x: 290, y: 230 } } }} className="az">
      {(s, _r, layout) => {
        const c = layout === 'compact'
        return (
          <div className="azt-card ss-fade-b" style={{ left: c ? 12 : 28, top: c ? 20 : 24, width: c ? 318 : 644, height: 420, padding: c ? '18px 18px' : undefined }}>
            <div className="azt-top">
              <span className="azt-chip" data-k={s.t ? 'ok' : 'warn'} style={c ? { width: 92 } : undefined}><Roll>{s.t ? 'Guidance' : 'Warning'}</Roll></span>
              <Seg labels={['Warning', 'Guidance']} on={s.t} targets={['w', 'g']} widths={c ? [78, 86] : [84, 92]} />
            </div>
            <div className="azt-subj" style={c ? { fontSize: 20, height: 52 } : undefined}><FadeSwap texts={SUBJ as [string, string]} on={s.t} height={c ? 52 : 56} /></div>
            <p className="azt-p" style={c ? { fontSize: 16, height: 70 } : undefined}><FadeSwap texts={LINE as [string, string]} on={s.t} height={c ? 70 : 50} /></p>
            {/* The email continues: faint body lines that fade out, so the card reads as the top of a longer message */}
            <div className="azt-skel" aria-hidden><i /><i /><i /><i /></div>
          </div>
        )
      }}
    </Stage>
  )
}
