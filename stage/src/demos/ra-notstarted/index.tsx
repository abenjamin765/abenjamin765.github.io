import { ChevronDown, ChevronsUpDown } from 'lucide-react'
import { Stage, type Act } from '../../../kit'
import '../ra-urgency/shared.css'
import './tile.css'

// Decision: Not started comes first. Close-up of the student table: the
// pointer clicks the Status header and the red Not started rows travel to the
// top; a second click puts the default order back.
type S = { sorted: boolean }

const ROWS: [string, 'none' | 'prog' | 'done', string][] = [
  ['Caleb Nguyen', 'prog', 'In progress'],
  ['Diego Fuentes', 'done', 'Completed in 10m'],
  ['Aisha Patel', 'none', 'Not started'],
  ['Elena Voss', 'done', 'Completed in 20m'],
  ['Amara Okafor', 'none', 'Not started'],
]
const H = 38
const order = (sorted: boolean) =>
  ROWS.map((r, i) => {
    if (!sorted) return i
    const first = ROWS.filter((o) => o[1] === 'none')
    const rest = ROWS.filter((o) => o[1] !== 'none')
    return r[1] === 'none' ? first.indexOf(r) : first.length + rest.indexOf(r)
  })

const REST = { x: 330, y: 150 }
async function script(a: Act<S>) {
  await a.wait(1100)
  await a.move({ at: 'sort', x: 0.4, y: 0.5 }, { duration: 650 })
  await a.wait(150)
  await a.click()
  await a.set({ sorted: true })
  await a.wait(350)
  await a.move(REST, { duration: 500 })
  await a.wait(2300)
  await a.move({ at: 'sort', x: 0.4, y: 0.5 }, { duration: 500 })
  await a.wait(150)
  await a.click()
  await a.set({ sorted: false })
  await a.wait(300)
  await a.move(REST, { duration: 500 })
  await a.wait(900)
}

export default function RaNotStarted() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 600, width: 342, height: 300 }} initial={{ sorted: false }} poster={{ sorted: true }} script={script} play="loop"
      cursor={{ at: REST, style: 'arrow' }} className="rt rn">
      {(s) => {
        const pos = order(s.sorted)
        return (
          <div className="rn-table rt-table">
            <div className="rt-tr rt-tr--head rn-tr">
              <span>Student <ChevronsUpDown size={16} /></span>
              <span className="rn-sort" data-target="sort" data-cursor="pointer" data-on={s.sorted || undefined}>
                Status
                <span className="rn-ic"><ChevronsUpDown size={16} className="rn-a" /><ChevronDown size={16} strokeWidth={2.6} className="rn-b" /></span>
              </span>
            </div>
            <div className="rn-body">
              {ROWS.map(([n, k, st], i) => (
                <div key={n} className="rt-tr rn-tr rn-row" style={{ transform: `translateY(${pos[i] * H}px)`, transitionDelay: `${(s.sorted ? pos[i] : 4 - pos[i]) * 40}ms` }}>
                  <span className="rt-name">{n}</span>
                  <span className="rt-st" data-k={k}>{st}</span>
                </div>
              ))}
            </div>
          </div>
        )
      }}
    </Stage>
  )
}
