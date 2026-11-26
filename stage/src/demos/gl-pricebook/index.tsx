import { Stage, type Act } from '../../../kit'
import { ACCENT } from '../gl-hero/shared'
import './tile.css'

// Decision: price one size. Type $42 for 3.5 g and the larger sizes fill from the
// category's price book (bulk discount, rounded up to the next $5). Clearing the
// price returns the rows to empty. One panel, nothing moves; only values change.
type S = { q: string; focus: boolean; sel: boolean }
const initial: S = { q: '', focus: false, sel: false }
const ROWS = [
  { size: '7 g', off: '5% off', val: '$80' },
  { size: '14 g', off: '10% off', val: '$155' },
  { size: '28 g', off: '20% off', val: '$270' },
]

async function script(a: Act<S>) {
  await a.wait(500)
  await a.click({ at: 'price', x: 0.75, y: 0.5 })
  await a.set({ focus: true })
  await a.type('q', '42', { interval: 160 })
  await a.wait(300)
  await a.set({ focus: false })
  await a.wait(2600)
  // Caused reset: select the price and delete it.
  await a.click({ at: 'price', x: 0.75, y: 0.5 })
  await a.set({ focus: true, sel: true })
  await a.wait(350)
  await a.set({ q: '', sel: false })
  await a.wait(700)
  await a.set({ focus: false })
  await a.wait(400)
}

export default function GlPricebook() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 300, width: 342, height: 300 }} initial={initial} poster={{ q: '42', focus: false, sel: false }} script={script} accent={ACCENT} cursor={{ at: { wide: { x: 300, y: 270 }, compact: { x: 300, y: 270 } } }} className="gl gp">
      {(s) => {
        const on = s.q === '42'
        return (
          <div className="gl-panel gp-panel">
            <div className="gp-head">
              <span className="gp-title">Top shelf flower</span>
              <span className="gp-sub">Price book</span>
            </div>
            <div className="gp-row gp-row--in">
              <span className="gp-size">3.5 g</span>
              <span className="gp-input" data-target="price" data-cursor="ibeam" data-focus={s.focus || undefined}>
                <span className="gp-dollar">$</span>
                <span className="gp-typed" data-sel={s.sel || undefined}>{s.q}</span>
                <span className="gp-caret" data-on={(s.focus && !s.sel) || undefined} />
                <span className="gp-ph" data-off={(!!s.q || s.focus) || undefined}>0</span>
              </span>
            </div>
            {ROWS.map((r, i) => (
              <div className="gp-row" key={r.size} data-on={on || undefined} style={{ transitionDelay: on ? `${120 + i * 140}ms` : '0ms' }}>
                <span className="gp-size">{r.size}</span>
                <span className="gp-off">{r.off}</span>
                <span className="gp-val">
                  <span className="gp-dash">—</span>
                  <b>{r.val}</b>
                </span>
                <span className="gp-auto">Auto</span>
              </div>
            ))}
          </div>
        )
      }}
    </Stage>
  )
}
