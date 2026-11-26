import { Book, Lightbulb, ListChecks } from 'lucide-react'
import { Stage, type Act } from '../../../kit'
import '../ra-urgency/shared.css'
import './tile.css'

// Decision: shared attributes, product-specific results. Three cards from
// different products start offset, like things that don't match, then snap
// into one column grid; "Shared" appears over Assigned/Due (which tint) and
// "Product-specific" over the last field. Ambient, no cursor.
type S = { aligned: boolean; marks: boolean }

const CARDS = [
  { icon: <Lightbulb size={18} fill="currentColor" strokeWidth={1.5} />, k: '', pre: 'Skill Practice:', name: 'Symmetry', label: 'Correct', val: '9 / 12', off: -22 },
  { icon: <Book size={18} strokeWidth={2.2} />, k: 'blue', pre: 'Reading Activity:', name: 'The Long Winter', label: 'Pages', val: '19 of 32', off: 18 },
  { icon: <ListChecks size={18} strokeWidth={2.2} />, k: 'blue', pre: 'Quiz:', name: 'Fractions', label: 'Score', val: '7 / 10', off: -8 },
] as const

async function script(a: Act<S>) {
  await a.wait(1100)
  await a.set({ aligned: true })
  await a.wait(900)
  await a.set({ marks: true })
  await a.wait(2800)
  await a.set({ marks: false })
  await a.wait(300)
  await a.set({ aligned: false })
  await a.wait(1200)
}

export default function RaModel() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 600, width: 342, height: 300 }} initial={{ aligned: false, marks: false }} poster={{ aligned: true, marks: true }} script={script} play="loop" className="rt rm">
      {(s) => (
        <div className="rm-wrap">
          <div className="rm-labels" data-on={s.marks || undefined}>
            <span className="rm-l1">Shared</span>
            <span className="rm-l2">Product-specific</span>
          </div>
          <div className="rm-stack">
            {CARDS.map((c, i) => (
              <div key={c.pre} className="rm-card" style={{ transform: `translateX(${s.aligned ? 0 : c.off}px)`, transitionDelay: `${(s.aligned ? i : 2 - i) * 50}ms` }}>
                <div className="rm-top">
                  <span className="rt-tile rm-tile" data-k={c.k || undefined}>{c.icon}</span>
                  <div className="rt-title"><b>{c.pre}</b> {c.name}</div>
                </div>
                <div className="rm-fields">
                  <div className="rm-shared" data-on={s.marks || undefined}>
                    <div><i>Assigned</i><b>6/30</b></div>
                    <div><i>Due</i><b>7/06</b></div>
                  </div>
                  <div className="rm-diff"><i>{c.label}</i><b>{c.val}</b></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Stage>
  )
}
