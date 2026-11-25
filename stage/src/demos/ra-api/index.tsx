import { Book } from 'lucide-react'
import { Bar, Code, Collapse, Stage, type Act } from '../../../kit'
import '../ra-urgency/shared.css'
import './tile.css'

// Decision: change the API, not just the screen. The response grows from a
// bare count to include the students; at the same beat the row's "11/16"
// gives way to the student table it now has the data for. Ambient, no cursor;
// the table closes first, then the response, to loop.
type S = { open: boolean; back: boolean }

const STUDENTS: [string, 'none' | 'prog' | 'done', string][] = [
  ['Aisha Patel', 'none', 'Not started'],
  ['Amara Okafor', 'none', 'Not started'],
  ['Ava Coleman', 'none', 'Not started'],
  ['Caleb Nguyen', 'prog', 'In progress'],
  ['Diego Fuentes', 'done', 'Completed in 10m'],
]

async function script(a: Act<S>) {
  await a.wait(1600)
  await a.set({ open: true, back: false })
  await a.wait(5200)
  await a.set({ open: false, back: true })
  await a.wait(1600)
}

export default function RaApi() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 600, width: 342, height: 300 }} initial={{ open: false, back: true }} poster={{ open: true, back: false }} script={script} play="loop" className="rt ra">
      {(s) => (
        <>
          <div className="ra-code">
            <Collapse open={s.back}><Code numbers={false} lines={['{ "completed": 11, "total": 16 }']} /></Collapse>
            <Collapse open={s.open} solid><Code numbers={false} lines={['{', '  "completed": 11,', '  "total": 16,', '  "students": [', '    { "id": 204, "status": "not_started" },', '    { "id": 117, "status": "in_progress" }', '  ]', '}']} /></Collapse>
          </div>
          <div className="rt-page ra-page">
            <div className="rt-row ra-row">
              <span className="rt-tile" data-k="blue"><Book size={20} strokeWidth={2.2} /></span>
              <div className="rt-main"><Bar w={120} h={10} tone={2} /><Bar w={90} h={8} tone={1} /></div>
              <span className="ra-count" data-gone={s.open || undefined}>11/16</span>
            </div>
            <Collapse open={s.open}>
              <div className="rt-table ra-table">
                {STUDENTS.map(([n, k, st]) => (
                  <div key={n} className="rt-tr ra-tr">
                    <span className="rt-name">{n}</span>
                    <span className="rt-st" data-k={k}>{st}</span>
                  </div>
                ))}
              </div>
            </Collapse>
          </div>
        </>
      )}
    </Stage>
  )
}
