import { Book, Sigma } from 'lucide-react'
import { Code, Collapse, Stage, type Act } from '../../../kit'
import '../ra-urgency/shared.css'
import './tile.css'

// Decision: change the API, not just the screen. The response starts as a bare
// count, then grows line by line; each student object that appears drops its
// row into the table under the assignment, newest row highlighted. The grown
// state stays on screen for most of the loop; one move resets both.
type S = { full: boolean; n: number; open: boolean; rows: number; hl: number }
const initial: S = { full: false, n: 0, open: false, rows: 0, hl: -1 }

const STUDENTS: [string, 'none' | 'prog' | 'done', string][] = [
  ['Aisha Patel', 'none', 'Not started'],
  ['Amara Okafor', 'none', 'Not started'],
  ['Caleb Nguyen', 'prog', 'In progress'],
  ['Diego Fuentes', 'done', 'Completed in 10m'],
]
const LINES = [
  '{', '  "completed": 11,', '  "total": 16,', '  "students": [',
  '    { "id": 204, "status": "not_started" },',
  '    { "id": 117, "status": "not_started" },',
  '    { "id": 81, "status": "in_progress" },',
  '    { "id": 42, "status": "completed" }',
  '  ]', '}',
]

async function script(a: Act<S>) {
  const keep = a.layout === 'compact' ? 3 : 4
  await a.wait(1300)
  await a.set({ full: true, n: 4 })
  await a.wait(450)
  await a.set({ open: true })
  for (let i = 0; i < keep; i++) {
    await a.set({ n: 5 + i, rows: i + 1, hl: i })
    await a.wait(480)
  }
  await a.set({ n: 10, hl: -1 })
  await a.wait(2600)
  await a.set({ full: false, open: false, rows: 0, n: 0 })
  await a.wait(1000)
}

export default function RaApi() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 600, width: 342, height: 330 }} initial={initial} poster={{ full: true, n: 10, open: true, rows: 4, hl: -1 }} script={script} play="loop" className="rt ra">
      {(s, _r, layout) => {
        const compact = layout === 'compact'
        // compact shows three students: drop the last object and its comma
        const lines = compact ? [...LINES.slice(0, 6), '    { "id": 81, "status": "in_progress" }', ...LINES.slice(8)] : LINES
        const n = compact && s.n >= 8 ? s.n - 1 : s.n
        return (
          <>
            <div className="ra-code">
              <Collapse open={!s.full}><Code numbers={false} lines={['{ "completed": 11, "total": 16 }']} /></Collapse>
              <Collapse open={s.full} solid><Code numbers={false} lines={lines.slice(0, compact ? 9 : 10).map((t, i) => (compact && i === 6 ? '    { "id": 81, "status": "in_progress" }' : t))} count={n} /></Collapse>
            </div>
            <div className="rt-page ra-page">
              <div className="rt-row ra-row">
                <span className="rt-tile" data-k="blue"><Book size={20} strokeWidth={2.2} /></span>
                <div className="rt-main"><div className="rt-title"><b>Reading Activity</b></div><div className="rt-sub">The Long Winter</div></div>
                <span className="ra-count" data-gone={s.open || undefined}>11/16</span>
              </div>
              <Collapse open={s.open}>
                <div className="rt-table ra-table">
                  {STUDENTS.slice(0, compact ? 3 : 4).map(([name, k, st], i) => (
                    <div key={name} className="rt-tr ra-tr" data-in={i < s.rows || undefined} data-hl={i === s.hl || undefined}>
                      <span className="rt-name">{name}</span>
                      <span className="rt-st" data-k={k}>{st}</span>
                    </div>
                  ))}
                </div>
              </Collapse>
              <div className="rt-row ra-row ra-row--muted">
                <span className="rt-tile"><Sigma size={20} strokeWidth={2.2} /></span>
                <div className="rt-main"><div className="rt-title"><b>Math Challenge</b></div><div className="rt-sub">Area &amp; Perimeter</div></div>
                <span className="ra-count">9/14</span>
              </div>
            </div>
          </>
        )
      }}
    </Stage>
  )
}
