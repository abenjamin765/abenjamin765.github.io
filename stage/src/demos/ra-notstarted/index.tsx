import { ChevronDown, ChevronsUpDown } from 'lucide-react'
import { Stage, type Act } from '../../../kit'
import '../ra-urgency/shared.css'
import './tile.css'

// Decision: Not started comes first. Close-up of the student table: the
// Status header is pressed and the red Not started rows rise to the top.
type S = { sorted: boolean }

// [name, kind, status, score]
const ROWS: [string, 'none' | 'prog' | 'done', string, string][] = [
  ['Caleb Nguyen', 'prog', 'In progress', '--'],
  ['Diego Fuentes', 'done', 'Completed in 10m', '20 / 20 (100%)'],
  ['Aisha Patel', 'none', 'Not started', '--'],
  ['Elena Voss', 'done', 'Completed in 20m', '20 / 20 (100%)'],
  ['Amara Okafor', 'none', 'Not started', '--'],
  ['Ava Coleman', 'none', 'Not started', '--'],
]
const H = 36
const order = (sorted: boolean) =>
  ROWS.map((r, i) => {
    if (!sorted) return i
    const first = ROWS.filter((o) => o[1] === 'none')
    const rest = ROWS.filter((o) => o[1] !== 'none')
    return r[1] === 'none' ? first.indexOf(r) : first.length + rest.indexOf(r)
  })

async function script(a: Act<S>) {
  await a.wait(1300)
  await a.move({ at: 'sort', x: 0.5, y: 0.5 })
  await a.wait(250)
  await a.click()
  await a.set({ sorted: true })
  await a.move({ x: 300, y: 232 }, { duration: 800 })
  await a.wait(3600)
  await a.move({ at: 'sort', x: 0.5, y: 0.5 })
  await a.wait(250)
  await a.click()
  await a.set({ sorted: false })
  await a.move({ x: 300, y: 232 }, { duration: 800 })
  await a.wait(1400)
}

export default function RaNotStarted() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 600, width: 342, height: 300 }} initial={{ sorted: false }} poster={{ sorted: true }} script={script} play="loop"
      cursor={{ at: { x: 300, y: 232 }, style: 'arrow' }} className="rt rn">
      {(s) => {
        const pos = order(s.sorted)
        return (
          <div className="rn-table rt-table">
            <div className="rt-tr rt-tr--head rn-tr">
              <span>Student <ChevronsUpDown size={14} /></span>
              <span className="rn-sort" data-target="sort" data-cursor="pointer" data-on={s.sorted || undefined}>
                Status
                <span className="rn-ic"><ChevronsUpDown size={14} className="rn-a" /><ChevronDown size={14} strokeWidth={2.4} className="rn-b" /></span>
              </span>
            </div>
            <div className="rn-body">
              {ROWS.map(([n, k, st], i) => (
                <div key={n} className="rt-tr rn-tr rn-row" style={{ transform: `translateY(${pos[i] * H}px)`, transitionDelay: `${(s.sorted ? pos[i] : 5 - pos[i]) * 50}ms` }}>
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
