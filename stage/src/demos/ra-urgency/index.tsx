import { Book, Lightbulb, ListChecks } from 'lucide-react'
import { Bar, Stage, Toggle, type Act } from '../../../kit'
import { Group } from './shared'
import './tile.css'

// Decision: group by urgency, not by product. A flat, mixed list re-sorts into
// collapsible groups: the cursor flips "Urgency", rows travel to their groups
// (staggered), headers fade in, the list holds, a second flip puts it back.
type S = { on: boolean }

// group: 0 New, 1 Overdue, 2 Due soon. flat order = array order.
const ROWS = [
  { g: 0, t: 210, c: 150, k: 'blue' }, { g: 1, t: 170, c: 190, k: '' }, { g: 2, t: 230, c: 140, k: 'quiz' },
  { g: 1, t: 190, c: 170, k: 'blue' }, { g: 2, t: 150, c: 200, k: '' }, { g: 0, t: 200, c: 160, k: 'quiz' },
]
const GROUPS = ['New Assignments (2)', 'Overdue (2)', 'Due soon (3)']
const ROW = 52, HEAD = 36
// y of each row when flat / grouped
const flatY = ROWS.map((_, i) => i * ROW)
const groupY = ROWS.map((r, i) => {
  const before = ROWS.filter((o, j) => (o.g < r.g) || (o.g === r.g && j < i)).length
  return (r.g + 1) * HEAD + before * ROW
})
const headY = [0, 1, 2].map((g) => g * HEAD + ROWS.filter((r) => r.g < g).length * ROW)

async function script(a: Act<S>) {
  await a.wait(1200)
  await a.move({ at: 'tg', x: 0.5, y: 0.5 })
  await a.wait(250)
  await a.click()
  await a.set({ on: true })
  await a.move({ x: a.layout === 'compact' ? 250 : 520, y: 230 }, { duration: 800 })
  await a.wait(3600)
  await a.move({ at: 'tg', x: 0.5, y: 0.5 })
  await a.wait(250)
  await a.click()
  await a.set({ on: false })
  await a.move({ x: a.layout === 'compact' ? 250 : 520, y: 230 }, { duration: 800 })
  await a.wait(1400)
}

const Icon = ({ k }: { k: string }) => (k === 'blue' ? <Book size={20} strokeWidth={2.2} /> : k === 'quiz' ? <ListChecks size={20} strokeWidth={2.2} /> : <Lightbulb size={20} fill="currentColor" strokeWidth={1.5} />)

export default function RaUrgency() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 600, width: 342, height: 300 }} initial={{ on: false }} poster={{ on: true }} script={script} play="loop"
      cursor={{ at: { wide: { x: 520, y: 230 }, compact: { x: 250, y: 230 } }, style: 'arrow' }} className="rt ru">
      {(s) => (
        <div className="rt-page ru-page">
          <div className="ru-bar"><Toggle on={s.on} data-target="tg" data-cursor="pointer" /><Bar w={80} h={10} tone={2} /></div>
          <div className="ru-list">
            {GROUPS.map((g, i) => (
              <div key={g} className="ru-head" data-on={s.on || undefined} style={{ transform: `translateY(${headY[i]}px)`, transitionDelay: s.on ? '350ms' : '0ms' }}><Group>{g}</Group></div>
            ))}
            {ROWS.map((r, i) => (
              <div key={i} className="rt-row ru-row" style={{ transform: `translateY(${(s.on ? groupY : flatY)[i]}px)`, transitionDelay: `${(s.on ? i : 5 - i) * 70}ms` }}>
                <span className="rt-tile" data-k={r.k === 'blue' ? 'blue' : undefined}><Icon k={r.k} /></span>
                <div className="rt-main"><Bar w={r.t} h={10} tone={2} /><Bar w={r.c} h={8} tone={1} /></div>
                <Bar w={56} h={22} tone={1} className="rt-pillbar ru-pill" />
              </div>
            ))}
          </div>
        </div>
      )}
    </Stage>
  )
}
