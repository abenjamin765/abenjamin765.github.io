import { Book, ChevronDown, ChevronsUpDown, Ellipsis, Lightbulb } from 'lucide-react'
import type { ReactNode } from 'react'
import { Bar, Collapse, Stage, type Act } from '../../../kit'
import './hub.css'

// Renaissance-style teacher "Assignments" hub, matched to the designer's
// Figma frame: a plain white web page, chevron group headers, 44px icon
// tiles, bold type prefix + regular title, a text subline, an outlined due
// pill. Beats: pointer to the Reading Activity row, click, the row lifts into
// a white card and opens in place (rows below carried down) onto a bordered
// student table; Not started (red text, the only emphasis) sorted first; the
// payoff holds; a second click on the row collapses it (caused reset).
//
// Real strings: group headers, the two top rows, the table. Rows below are
// bars around the same anatomy.

type S = { open: boolean }
const initial: S = { open: false }

const STUDENTS = [
  ['Aisha Patel', 'none', '--', '--'],
  ['Amara Okafor', 'none', '--', '--'],
  ['Ava Coleman', 'none', '--', '--'],
  ['Benjamin Frost', 'none', '--', '--'],
  ['Caleb Nguyen', 'prog', '--', '--'],
  ['Diego Fuentes', 'done', '20 / 20 (100%)', '20/20'],
  ['Elena Voss', 'done', '20 / 20 (100%)', '20/20'],
] as const
const STATUS = {
  none: 'Not started',
  prog: 'In progress',
} as const

function Group({ children }: { children: string }) {
  return <div className="ah-group"><ChevronDown size={14} strokeWidth={2} />{children}</div>
}

function Head({ skill, tile, prefix, name, sub, data }: { skill?: boolean; tile: ReactNode; prefix: string; name: string; sub: string; data?: object }) {
  return (
    <div className="ah-row" data-skill={skill || undefined} {...data}>
      <span className="ah-tile" data-k={prefix.startsWith('Reading') ? 'blue' : undefined}>{tile}</span>
      <div className="ah-main">
        <div className="ah-title"><b>{prefix}</b> {name}</div>
        <div className="ah-sub">{sub}</div>
      </div>
      <span className="ah-pill">Due 7/06</span>
      <Ellipsis className="ah-more" size={16} />
    </div>
  )
}

function Filler({ t, c }: { t: number; c: number }) {
  return (
    <div className="ah-row">
      <span className="ah-tile" />
      <div className="ah-main ah-main--bars">
        <Bar w={t} h={10} tone={2} />
        <Bar w={c} h={8} tone={1} />
      </div>
      <Bar w={58} h={22} tone={1} className="ah-pillbar" />
      <span className="ah-more" />
    </div>
  )
}

async function script(a: Act<S>) {
  await a.wait(1000)
  a.mark('hover')
  await a.move({ at: 'row', x: 0.62, y: 0.5 })
  await a.wait(300)
  a.mark('open')
  await a.click()
  await a.set({ open: true })
  await a.wait(1000)
  a.mark('hold')
  await a.move(a.layout === 'compact' ? { x: 330, y: 62 } : { x: 860, y: 260 }, { duration: 700 })
  await a.wait(3800)
  a.mark('close')
  await a.move({ at: 'row', x: 0.62, y: 0.5 })
  await a.wait(250)
  await a.click()
  await a.set({ open: false })
  await a.move(a.layout === 'compact' ? { x: 330, y: 62 } : { x: 860, y: 260 }, { duration: 700 })
  await a.wait(1200)
}

export default function AssignmentHub() {
  return (
    <Stage<S>
      width={960}
      height={520}
      compact={{ below: 600, width: 358, height: 400 }}
      initial={initial}
      poster={{ open: true }}
      script={script}
      play="loop"
      cursor={{ at: { wide: { x: 860, y: 260 }, compact: { x: 330, y: 62 } }, style: 'arrow' }}
      className="ah"
    >
      {(s) => (
        <div className="ah-page">
          <Group>New Assignments (2)</Group>
          <Head skill tile={<Lightbulb size={22} fill="currentColor" strokeWidth={1.5} />} prefix="Skill Practice:" name="Symmetry & Shapes Exploration" sub="6 Complete, 23 Working, 21 Not started" />
          <div className="ah-card" data-open={s.open || undefined}>
            <Head
              data={{ 'data-target': 'row', 'data-cursor': 'pointer' }}
              tile={<Book size={22} strokeWidth={2.2} />}
              prefix="Reading Activity:"
              name="Reading Comprehension — “The Long Winter”"
              sub="6 Complete, 23 Working, 21 Not started"
            />
            <Collapse open={s.open}>
              <div className="ah-table">
                <div className="ah-tr ah-tr--head">
                  <span>Student <ChevronsUpDown size={14} /></span>
                  <span className="ah-sort">Status <ChevronDown size={14} strokeWidth={2.2} /></span>
                  <span className="ah-r">Score <ChevronsUpDown size={14} /></span>
                </div>
                {STUDENTS.map(([n, k, score, short]) => (
                  <div key={n} className="ah-tr" data-n={n === 'Elena Voss' ? 'last' : undefined}>
                    <span className="ah-name">{n}</span>
                    <span className="ah-st" data-k={k}>{k === 'done' ? `Completed in ${n.startsWith('D') ? 10 : 20}m` : STATUS[k]}</span>
                    <span className="ah-r ah-score"><span className="ah-wide">{score}</span><span className="ah-short">{short}</span></span>
                  </div>
                ))}
              </div>
            </Collapse>
          </div>
          <Group>Overdue (2)</Group>
          <Filler t={230} c={190} />
          <Filler t={180} c={190} />
        </div>
      )}
    </Stage>
  )
}
