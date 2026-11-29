import { Book, Sigma } from 'lucide-react'
import { Code, Collapse, Connector, Stage, type Act } from '../../../kit'
import '../ra-urgency/shared.css'
import './tile.css'

// Decision: change the API, not just the screen. Cause, then effect: the
// response starts as a bare count beside "11/16"; the students array arrives
// as a diff (only the added lines are marked); one not_started record is traced
// to Aisha Patel, who appears first in the opened assignment; then the rest of
// the class fills in under her. The resolved state holds; one move resets both.
type S = { full: boolean; n: number; open: boolean; rows: number; hl: number; trace: boolean }
const initial: S = { full: false, n: 0, open: false, rows: 0, hl: -1, trace: false }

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
  await a.wait(800)
  a.mark('diff')
  await a.set({ full: true, n: 3 })
  await a.wait(450)
  await a.set({ n: 10 })
  await a.wait(900)
  a.mark('trace')
  await a.set({ open: true, rows: 1, hl: 0 })
  await a.wait(450)
  await a.set({ trace: true })
  await a.wait(900)
  a.mark('resolve')
  for (let i = 1; i < keep; i++) { a.put({ rows: i + 1 }); await a.wait(160) }
  await a.wait(2800)
  a.mark('reset')
  await a.set({ full: false, open: false, rows: 0, n: 0, trace: false, hl: -1 })
  await a.wait(900)
}

const ADDED = (i: number, t: string) => (i >= 3 && i <= 8 ? { text: t, kind: 'add' as const } : t)

export default function RaApi() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 600, width: 342, height: 330 }} initial={initial} poster={{ full: true, n: 10, open: true, rows: 4, hl: 0, trace: true }} script={script} play="loop" className="rt ra">
      {(s, rect, layout) => {
        const compact = layout === 'compact'
        // compact shows three students: drop the last object and its comma
        const lines = compact ? [...LINES.slice(0, 6), '    { "id": 81, "status": "in_progress" }', ...LINES.slice(8)] : LINES
        const n = compact && s.n >= 8 ? s.n - 1 : s.n
        return (
          <>
            <div className="ra-code">
              <Collapse open={!s.full}><Code numbers={false} lines={['{ "completed": 11, "total": 16 }']} /></Collapse>
              <Collapse open={s.full} solid><div className="ra-diff"><Code numbers={false} lines={lines.slice(0, compact ? 9 : 10).map((t, i) => ADDED(compact && i >= 7 ? i + 1 : i, compact && i === 6 ? '    { "id": 81, "status": "in_progress" }' : t))} count={n} /><span className="ra-trace" data-target="src" data-on={s.trace || undefined} /></div></Collapse>
            </div>
            {(() => {
              const a = rect('src'), b = rect('dst')
              if (!a.width || !b.width) return null
              return compact ? null : <Connector className="ra-link" show={s.trace} from={{ x: a.x + a.width, y: a.y + a.height / 2 }} to={{ x: b.x, y: b.y + b.height / 2 }} />
            })()}
            <div className="rt-page ra-page">
              <div className="rt-row ra-row">
                <span className="rt-tile" data-k="blue"><Book size={20} strokeWidth={2.2} /></span>
                <div className="rt-main"><div className="rt-title"><b>Reading Activity</b></div><div className="rt-sub">The Long Winter</div></div>
                <span className="ra-count" data-gone={s.open || undefined}>11/16</span>
              </div>
              <Collapse open={s.open}>
                <div className="rt-table ra-table">
                  {STUDENTS.slice(0, compact ? 3 : 4).map(([name, k, st], i) => (
                    <div key={name} className="rt-tr ra-tr" data-in={i < s.rows || undefined} data-hl={i === s.hl || undefined} data-target={i === 0 ? 'dst' : undefined} data-trace={(i === 0 && s.trace) || undefined}>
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
