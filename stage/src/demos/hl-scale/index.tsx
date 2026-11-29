import { Stage, type Act } from '../../../kit'
import '../hl-hero/shared.css'
import '../hl-hero/hero.css'
import '../hl-hero/tile.css'

// Decision: scale the structure, not the staff. Six teams grow to sixteen on
// the same board; the tabs cause both directions.
type S = { n: number }
const REST = { x: 640, y: 262 }
const COMPACT_REST = { x: 300, y: 282 }

async function script(a: Act<S>) {
  const rest = a.layout === 'wide' ? REST : COMPACT_REST
  await a.wait(1100)
  await a.click({ at: 'latest', x: 0.5, y: 0.5 })
  for (let k = 7; k <= 16; k++) { a.put({ n: k }); await a.wait(55) }
  await a.move(rest, { duration: 500 })
  await a.wait(2300)
  await a.click({ at: 'first', x: 0.5, y: 0.5 })
  for (let k = 15; k >= 6; k--) { a.put({ n: k }); await a.wait(35) }
  await a.move(rest, { duration: 500 })
  await a.wait(600)
}

export default function HlScale() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 600, width: 342, height: 300 }} initial={{ n: 6 }} poster={{ n: 16 }} script={script} play="loop"
      cursor={{ at: { wide: REST, compact: COMPACT_REST } }} className="hl ht">
      {(s) => (
        <div className="hl-page ht-page">
          <div className="hs-top">
            <div className="hs-big"><b>{s.n}</b><small>project teams</small></div>
            <div className="hh-tabs"><span data-target="first" data-on={s.n < 16 || undefined}>Cohort 1</span><span data-target="latest" data-on={s.n === 16 || undefined}>Latest</span></div>
          </div>
          <div className="hs-grid">
            {Array.from({ length: 16 }, (_, i) => (
              <div key={i} className="hs-chip" data-on={i < s.n || undefined} data-new={i >= 6 || undefined}>T{i + 1}</div>
            ))}
          </div>
          <div className="hs-key"><span><i />First cohort</span><span><i data-new />Added as the program grew</span></div>
        </div>
      )}
    </Stage>
  )
}
