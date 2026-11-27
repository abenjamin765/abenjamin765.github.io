import { Check } from 'lucide-react'
import { Roll, Stage, type Act } from '../../../kit'
import { ACCENT } from '../az-hero/shared'

// "End with prevention": three habits the email asks for. The seller checks
// them off one by one; the count rolls to 3 of 3. Clear is the reset.

type S = { n: number }
const ROWS = [
  ['Respond to buyers promptly', 'Late replies can end in a refund'],
  ['Cancel out-of-stock orders', 'Cancel before the buyer is waiting'],
  ['Keep descriptions accurate', 'What you list is what you ship'],
]
async function script(a: Act<S>) {
  await a.wait(900)
  for (let i = 0; i < 3; i++) {
    await a.click({ at: `r${i}`, x: 0.5, y: 0.5 })
    await a.set({ n: i + 1 })
    await a.wait(600)
  }
  await a.wait(2000)
  await a.click({ at: 'clr', x: 0.9, y: 0.85 })
  await a.set({ n: 0 })
  await a.move(a.layout === 'wide' ? { x: 560, y: 120 } : { x: 280, y: 120 }, { duration: 500 })
  await a.wait(700)
}

export default function AzPrevent() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 480, width: 342, height: 300 }} initial={{ n: 0 }} poster={{ n: 3 }} script={script} accent={ACCENT} cursor={{ at: { wide: { x: 560, y: 120 }, compact: { x: 280, y: 120 } } }} className="az">
      {(s, _r, layout) => {
        const c = layout === 'compact'
        return (
          <div className="azt-card" style={{ left: c ? 0 : 28, top: c ? 16 : 22, width: c ? 342 : 644, height: 420, padding: 0 }}>
            <div className="azt-top" style={{ margin: 0, padding: c ? '16px 20px 10px' : '18px 28px 8px' }}>
              <span style={{ fontSize: c ? 15 : 20, fontWeight: 650 }}>How to prevent the next one</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="azt-lab" style={{ textTransform: 'none', fontSize: 14, minWidth: 54 }}><Roll>{`${s.n} of 3`}</Roll></span>
                <span className="azt-btn" data-target="clr" data-cursor="pointer">Clear</span>
              </span>
            </div>
            {ROWS.map(([t, d], i) => (
              <div key={t} className="azt-row" data-target={`r${i}`} data-cursor="pointer" style={{ padding: c ? '0 20px' : '0 28px', ...(c ? { height: 'auto', minHeight: 56, paddingTop: 8, paddingBottom: 8 } : {}) }}>
                <span className="azt-box" data-on={s.n > i || undefined}><Check size={16} strokeWidth={3} /></span>
                <div style={{ flex: 1 }}><div className="azt-rt" style={c ? { fontSize: 15 } : undefined}>{t}</div><div className="azt-rs" style={c ? { fontSize: 12.5 } : undefined}>{d}</div></div>
                <span className="azt-rs" style={{ fontWeight: 600, width: 48, textAlign: 'right', color: s.n > i ? 'var(--az-green)' : '#9aa1a9', transition: 'color .3s ease' }}>{s.n > i ? 'Done' : 'To do'}</span>
              </div>
            ))}
          </div>
        )
      }}
    </Stage>
  )
}
