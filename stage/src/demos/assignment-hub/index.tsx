import { Book, ChevronDown, ChevronsUpDown, Ellipsis, Lightbulb, ListChecks, Sigma } from 'lucide-react'
import { Stage, type Act } from '../../../kit'
import './hub.css'

// Renaissance-style teacher "Assignments" hub, matched to the designer's
// Figma frame. Beats: the pointer clicks the Reading Activity row, it lifts
// into a white card and opens in place (rows below carried down) onto the
// student table in default order; the pointer clicks the Status header and
// the Not started rows rise to the top (rows travel, never swap) with a brief
// soft tint; a short hold; a click on the row collapses it.
//
// Real strings: group headers, the open row, its students, and muted titles in
// the Overdue group. One filler row would sit at the cropped edge; none needed.

type S = { open: boolean; sorted: boolean; tint: boolean }
const initial: S = { open: false, sorted: false, tint: false }

type K = 'none' | 'prog' | 'done'
// default (mixed) order
const STUDENTS: [string, K, string, string, string][] = [
  ['Caleb Nguyen', 'prog', 'In progress', '--', '--'],
  ['Diego Fuentes', 'done', 'Completed in 10m', '20 / 20 (100%)', '20/20'],
  ['Aisha Patel', 'none', 'Not started', '--', '--'],
  ['Elena Voss', 'done', 'Completed in 20m', '20 / 20 (100%)', '20/20'],
  ['Amara Okafor', 'none', 'Not started', '--', '--'],
  ['Ava Coleman', 'none', 'Not started', '--', '--'],
  ['Benjamin Frost', 'none', 'Not started', '--', '--'],
]
const pos = (list: typeof STUDENTS, sorted: boolean) => {
  const first = list.filter((r) => r[1] === 'none')
  const rest = list.filter((r) => r[1] !== 'none')
  return list.map((r, i) => (!sorted ? i : r[1] === 'none' ? first.indexOf(r) : first.length + rest.indexOf(r)))
}

async function script(a: Act<S>) {
  const compact = a.layout === 'compact'
  const rest = compact ? { x: 330, y: 70 } : { x: 860, y: 70 }
  await a.wait(900)
  a.mark('hover')
  await a.move({ at: 'row', x: 0.55, y: 0.5 })
  await a.wait(200)
  a.mark('open')
  await a.click()
  await a.set({ open: true })
  await a.wait(900)
  a.mark('sort')
  await a.move({ at: 'sort', x: 0.45, y: 0.5 })
  await a.wait(150)
  await a.click()
  await a.set({ sorted: true, tint: true })
  await a.wait(350)
  await a.move(rest, { duration: 600 })
  await a.set({ tint: false })
  await a.wait(2400)
  a.mark('close')
  await a.move({ at: 'row', x: 0.55, y: 0.5 })
  await a.wait(150)
  await a.click()
  await a.set({ open: false })
  await a.wait(500)
  await a.set({ sorted: false })
  await a.move(rest, { duration: 600 })
  await a.wait(1100)
}

function Head({ prefix, name, sub, data, k, icon }: { prefix: string; name: string; sub: string; data?: object; k?: string; icon: React.ReactNode }) {
  return (
    <div className="ah-row" {...data}>
      <span className="ah-tile" data-k={k}>{icon}</span>
      <div className="ah-main">
        <div className="ah-title"><b>{prefix}</b> {name}</div>
        <div className="ah-sub">{sub}</div>
      </div>
      <span className="ah-pill">Due 7/06</span>
      <Ellipsis className="ah-more" size={18} />
    </div>
  )
}

function Muted({ icon, pre, name, sub, due, k, late, extra }: { icon: React.ReactNode; pre: string; name: string; sub: string; due: string; k?: string; late?: boolean; extra?: boolean }) {
  return (
    <div className={`ah-row ah-row--muted${extra ? ' ah-extra' : ''}`}>
      <span className="ah-tile" data-k={k}>{icon}</span>
      <div className="ah-main">
        <div className="ah-title"><b>{pre}</b> {name}</div>
        <div className="ah-sub">{sub}</div>
      </div>
      <span className={`ah-pill${late ? ' ah-pill--late' : ''}`}>{due}</span>
      <Ellipsis className="ah-more" size={18} />
    </div>
  )
}

export default function AssignmentHub() {
  return (
    <Stage<S>
      width={960}
      height={552}
      compact={{ below: 600, width: 358, height: 436 }}
      initial={initial}
      poster={{ open: true, sorted: true, tint: false }}
      script={script}
      play="loop"
      cursor={{ at: { wide: { x: 860, y: 70 }, compact: { x: 330, y: 70 } }, style: 'arrow' }}
      className="ah"
    >
      {(s, _r, layout) => {
        const list = layout === 'compact' ? STUDENTS.filter((r) => r[0] !== 'Elena Voss' && r[0] !== 'Benjamin Frost') : STUDENTS
        const p = pos(list, s.sorted)
        const H = layout === 'compact' ? 34 : 38
        return (
          <div className="ah-page ss-fade-b">
            <div className="ah-group"><ChevronDown size={16} strokeWidth={2} />New Assignments (2)</div>
            <div className="ah-card" data-open={s.open || undefined}>
              <Head data={{ 'data-target': 'row', 'data-cursor': 'pointer' }} k="blue" icon={<Book size={24} strokeWidth={2.2} />} prefix="Reading Activity:" name="Reading Comprehension — “The Long Winter”" sub="6 Complete, 23 Working, 21 Not started" />
              <div className="ah-reveal" data-open={s.open || undefined}>
                <div className="ah-reveal__in">
                  <div className="ah-table">
                    <div className="ah-tr ah-tr--head">
                      <span>Student <ChevronsUpDown size={15} /></span>
                      <span className="ah-sort" data-target="sort" data-cursor="pointer" data-on={s.sorted || undefined}>
                        Status
                        <span className="ah-ic"><ChevronsUpDown size={15} className="ah-a" /><ChevronDown size={15} strokeWidth={2.4} className="ah-b" /></span>
                      </span>
                      <span className="ah-r">Score <ChevronsUpDown size={15} /></span>
                    </div>
                    <div className="ah-body">
                      {list.map(([n, k, st, sc, short], i) => (
                        <div key={n} className="ah-tr ah-trow" data-tint={k === 'none' && s.tint ? '' : undefined} style={{ transform: `translateY(${p[i] * H}px)`, transitionDelay: `${s.sorted ? p[i] * 40 : 0}ms` }}>
                          <span className="ah-name">{n}</span>
                          <span className="ah-st" data-k={k}>{st}</span>
                          <span className="ah-r ah-score"><span className="ah-wide">{sc}</span><span className="ah-short">{short}</span></span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="ah-group"><ChevronDown size={16} strokeWidth={2} />Overdue (2)</div>
            <Muted icon={<Sigma size={24} strokeWidth={2.2} />} pre="Math Challenge:" name="Area & Perimeter" sub="12 Complete, 14 Working, 2 Not started" due="Due 6/28" late />
            <Muted k="blue" icon={<Book size={24} strokeWidth={2.2} />} pre="Reading Activity:" name="Bud, Not Buddy, Ch. 8" sub="20 Complete, 6 Working, 2 Not started" due="Due 6/30" late />
            <div className="ah-group ah-extra"><ChevronDown size={16} strokeWidth={2} />Due soon (3)</div>
            <Muted extra icon={<Lightbulb size={24} fill="currentColor" strokeWidth={1.5} />} pre="Skill Practice:" name="Symmetry & Shapes Exploration" sub="6 Complete, 23 Working, 21 Not started" due="Due 7/09" />
            <Muted extra icon={<ListChecks size={24} strokeWidth={2.2} />} pre="Quiz:" name="Fractions Check-in" sub="18 Complete, 8 Working, 2 Not started" due="Due 7/10" />
          </div>
        )
      }}
    </Stage>
  )
}
