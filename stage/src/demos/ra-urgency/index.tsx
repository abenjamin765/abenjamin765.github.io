import { Book, Lightbulb, ListChecks } from 'lucide-react'
import { Stage, type Act } from '../../../kit'
import { Group } from './shared'
import './tile.css'

// Decision: group by urgency, not by product. Ambient, no cursor: a flat list
// of mixed products (each with its own due pill) re-sorts, rows travelling
// into New Assignments / Overdue / Due soon while the headers grow in; the
// groups hold, then the rows travel back to the flat list.
type S = { on: boolean }

// g: 0 New, 1 Overdue, 2 Due soon. flat order = array order.
const ROWS = [
  { g: 1, k: 'math', pre: 'Math Challenge:', name: 'Area & Perimeter', due: 'Due 6/28' },
  { g: 0, k: 'skill', pre: 'Skill Practice:', name: 'Symmetry & Shapes', due: 'Due 7/06' },
  { g: 2, k: 'quiz', pre: 'Quiz:', name: 'Fractions Check-in', due: 'Due 7/02' },
  { g: 1, k: 'read', pre: 'Reading Activity:', name: 'Bud, Not Buddy, Ch. 8', due: 'Due 6/30' },
  { g: 0, k: 'read', pre: 'Reading Activity:', name: 'The Long Winter', due: 'Due 7/06' },
  { g: 2, k: 'skill', pre: 'Skill Practice:', name: 'Decimals', due: 'Due 7/03' },
] as const
const GROUPS = ['New Assignments (2)', 'Overdue (2)', 'Due soon (2)']
const ROW = 48, HEAD = 38  // grouped: 3 heads + 6 rows = 402px, inside the 440px stage
const flatY = ROWS.map((_, i) => i * ROW)
const groupY = ROWS.map((r, i) => {
  const before = ROWS.filter((o, j) => o.g < r.g || (o.g === r.g && j < i)).length
  return (r.g + 1) * HEAD + before * ROW
})
const headY = [0, 1, 2].map((g) => g * HEAD + ROWS.filter((r) => r.g < g).length * ROW)

async function script(a: Act<S>) {
  await a.wait(1500)
  await a.set({ on: true })
  await a.wait(3300)
  await a.set({ on: false })
  await a.wait(1700)
}

const Icon = ({ k }: { k: string }) => (k === 'read' ? <Book size={18} strokeWidth={2.2} /> : k === 'quiz' ? <ListChecks size={18} strokeWidth={2.2} /> : k === 'math' ? <ListChecks size={18} strokeWidth={2.2} /> : <Lightbulb size={18} fill="currentColor" strokeWidth={1.5} />)

export default function RaUrgency() {
  return (
    <Stage<S> width={700} height={440} compact={{ below: 600, width: 342, height: 440 }} initial={{ on: false }} poster={{ on: true }} script={script} play="loop" className="rt ru">
      {(s) => (
        <div className="rt-page ru-page">
          <div className="ru-list">
            {GROUPS.map((g, i) => (
              <div key={g} className="ru-head" data-on={s.on || undefined} style={{ transform: `translateY(${headY[i]}px)`, transitionDelay: s.on ? '200ms' : '0ms' }}><Group>{g}</Group></div>
            ))}
            {ROWS.map((r, i) => (
              <div key={i} className="rt-row ru-row" style={{ transform: `translateY(${(s.on ? groupY : flatY)[i]}px)`, transitionDelay: `${(s.on ? i : 5 - i) * 50}ms` }}>
                <span className="rt-tile" data-k={r.k === 'read' ? 'blue' : undefined}><Icon k={r.k} /></span>
                <div className="rt-title"><b>{r.pre}</b> {r.name}</div>
                <span className="rt-pill" data-late={r.g === 1 || undefined} data-soon={r.g === 2 || undefined} data-grouped={s.on || undefined}>{r.due}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </Stage>
  )
}
