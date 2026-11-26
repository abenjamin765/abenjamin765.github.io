import { Roll, Stage, type Act } from '../../../kit'
import { ACCENT } from '../gl-hero/shared'
import './tile.css'

// Decision: price one size. Type 42 into Top shelf 3.5 g and the other sizes
// fill from it (bulk discounts, rounded up to $5). Typing over one filled
// cell makes it an explicit Override. Clearing the typed price resets the row.
type S = { q: string; ov: string; focus: '' | 'in' | 'cell' }
const initial: S = { q: '', ov: '', focus: '' }
const FILL = ['$80.00', '$155.00', '$270.00']

async function script(a: Act<S>) {
  await a.wait(600)
  a.mark('type')
  await a.click({ at: 'in', x: 0.9, y: 0.85 })
  await a.set({ focus: 'in' })
  await a.type('q', '42', { interval: 140 })
  await a.set({ focus: '' })
  await a.wait(1500)
  a.mark('override')
  await a.click({ at: 'c3', x: 0.5, y: 0.9 })
  await a.set({ focus: 'cell' })
  await a.type('ov', '265', { interval: 120 })
  await a.set({ focus: '' })
  await a.wait(1300)
  a.mark('clear')
  await a.click({ at: 'in', x: 0.9, y: 0.85 })
  await a.set({ focus: 'in', q: '', ov: '' })
  await a.wait(500)
  await a.set({ focus: '' })
  await a.wait(500)
}

export default function GlPricebook() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 300, width: 342, height: 300 }} initial={initial} poster={{ q: '42', ov: '', focus: '' }} script={script} accent={ACCENT} cursor={{ at: { wide: { x: 290, y: 250 }, compact: { x: 290, y: 250 } } }} className="gl gp">
      {(s) => {
        const on = s.q === '42'
        return (
          <div className="gl-panel gp-panel">
            <div className="gp-title">Flower pricing</div>
            <div className="gp-grid gp-head"><span>Tier</span><span>3.5 g</span><span>7 g</span><span>14 g</span><span>28 g</span></div>
            <div className="gp-grid gp-row">
              <span className="gp-tier">Top shelf</span>
              <span className="gp-box" data-target="in" data-cursor="ibeam" data-focus={s.focus === 'in' || undefined}>
                <span className="gp-txt">{s.q}</span>
                <span className="gp-caret" data-on={s.focus === 'in' || undefined} />
              </span>
              {FILL.map((v, i) => {
                const last = i === 2
                const text = last && s.ov ? `$${s.ov}` : on ? v : '—'
                return (
                  <span key={v} className="gp-cell" data-on={on || undefined} data-focus={(last && s.focus === 'cell') || undefined} data-target={last ? 'c3' : undefined} data-cursor={last ? 'ibeam' : undefined} style={{ transitionDelay: on ? `${i * 110}ms` : '0ms' }}>
                    <b className="gp-val"><Roll variant="fade" align="right">{text}</Roll></b>
                    <i className="gp-tag" data-on={(last && !!s.ov) || undefined}>Override</i>
                  </span>
                )
              })}
            </div>
            <div className="gp-grid gp-row gp-row--static">
              <span className="gp-tier">House</span>
              <span className="gp-box gp-box--st">30.00</span>
              <span className="gp-cell gp-cell--st"><b>$60.00</b><i className="gp-tag" /></span>
              <span className="gp-cell gp-cell--st"><b>$110.00</b><i className="gp-tag" /></span>
              <span className="gp-cell gp-cell--st"><b>$195.00</b><i className="gp-tag" /></span>
            </div>
          </div>
        )
      }}
    </Stage>
  )
}
