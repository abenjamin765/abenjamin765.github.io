import { ChevronRight } from 'lucide-react'
import { Avatar, Badge, Bar, Collapse, Stage, Window, type Act } from '../../../kit'
import './hub.css'

// Renaissance-style teacher "Assignments" hub, light. Before: a row only said
// "11/16" and the teacher left for a report. Now opening a row shows WHO needs
// help. Beats: pointer to the overdue Long Winter row, click, the row opens in
// place (rows below are carried down) into a student table with Not started
// students first, those rows take a quiet tint and the row flags
// "Needs attention", the payoff holds, a second click on the row collapses it.
//
// Real strings: group headers, the Long Winter row, its students. Every other
// row is placeholder lines around a real segmented bar.

type S = { open: boolean; attn: boolean }
const initial: S = { open: false, attn: false }

const STUDENTS = [
  { name: 'Harper Lee', tone: 'warning', status: 'Not started', pages: '', short: '' },
  { name: 'Isaac Moreno', tone: 'warning', status: 'Not started', pages: '', short: '' },
  { name: 'Jasmine Kim', tone: 'warning', status: 'Not started', pages: '', short: '' },
  { name: 'Diego Fuentes', tone: 'accent', status: 'In progress', pages: '19 of 32', short: '19/32' },
  { name: 'Elena Voss', tone: 'success', status: 'Completed', pages: '32 of 32 · 17m', short: '17m' },
] as const

type Seg = [number, number, number]
const OTHERS: { group: string; rows: { t: number; seg: Seg; c: number }[] }[] = [
  { group: 'Due soon (3)', rows: [
    { t: 210, seg: [9, 6, 13], c: 168 },
    { t: 168, seg: [4, 10, 14], c: 150 },
    { t: 236, seg: [12, 5, 11], c: 172 },
  ] },
  { group: 'In progress (5)', rows: [
    { t: 190, seg: [20, 4, 4], c: 160 },
    { t: 150, seg: [16, 8, 4], c: 168 },
  ] },
]

function Seg3({ seg }: { seg: Seg }) {
  return (
    <span className="ah-seg">
      <i style={{ flex: seg[0] }} data-k="done" />
      <i style={{ flex: seg[1] }} data-k="prog" />
      <i style={{ flex: seg[2] }} data-k="none" />
    </span>
  )
}

function Group({ children }: { children: string }) {
  return <div className="ah-group">{children}</div>
}

function Filler({ t, seg, c }: { t: number; seg: Seg; c: number }) {
  return (
    <div className="ah-row">
      <span className="ah-chev" />
      <div className="ah-main">
        <Bar w={t} h={9} tone={2} />
        <div className="ah-meter"><Seg3 seg={seg} /><Bar w={c} h={7} tone={1} className="ah-cnt-bar" /></div>
      </div>
      <Bar w={52} h={7} tone={1} className="ah-due" />
    </div>
  )
}

async function script(a: Act<S>) {
  await a.wait(1000)
  a.mark('hover')
  await a.move({ at: 'row', x: 0.72, y: 0.5 })
  await a.wait(300)
  a.mark('open')
  await a.click()
  await a.set({ open: true })
  await a.wait(1300)
  a.mark('attn')
  await a.set({ attn: true })
  await a.move({ at: 'row', x: 0.94, y: 1.6 }, { duration: 700 })
  await a.wait(3400)
  a.mark('close')
  await a.move({ at: 'row', x: 0.72, y: 0.5 })
  await a.wait(250)
  await a.click()
  await a.set({ open: false, attn: false })
  await a.move(a.layout === 'compact' ? { x: 310, y: 250 } : { x: 820, y: 300 }, { duration: 700 })
  await a.wait(900)
}

export default function AssignmentHub() {
  return (
    <Stage<S>
      width={960}
      height={480}
      compact={{ below: 600, width: 358, height: 352 }}
      initial={initial}
      poster={{ open: true, attn: true }}
      script={script}
      play="loop"
      cursor={{ at: { wide: { x: 820, y: 300 }, compact: { x: 310, y: 250 } }, style: 'arrow' }}
      className="ah"
    >
      {(s) => (
        <Window title="Assignments" className="ah-win">
          <div className="ah-body">
            <Group>Overdue (2)</Group>
            <div className="ah-row ah-row--hero" data-target="row" data-open={s.open || undefined} data-cursor="pointer">
              <span className="ah-chev"><ChevronRight size={14} strokeWidth={2} /></span>
              <div className="ah-main">
                <div className="ah-title">Reading Activity: The Long Winter, Ch. 4</div>
                <div className="ah-meter">
                  <Seg3 seg={[14, 3, 11]} />
                  <span className="ah-cnt" data-attn={s.attn || undefined}>
                    <span className="ah-c1">14 complete · </span>
                    <span className="ah-c2">3 in progress · </span>
                    <b>11 not started</b>
                  </span>
                  <Badge tone="warning" dot className="ah-flag" data-on={s.attn || undefined}>Needs attention</Badge>
                </div>
              </div>
              <span className="ah-due-t">Due 9/17</span>
            </div>
            <Collapse open={s.open}>
              <div className="ah-table">
                <div className="ah-tr ah-tr--head"><span>Student</span><span>Status</span><span>Pages read</span></div>
                {STUDENTS.map((st) => (
                  <div key={st.name} className="ah-tr" data-need={st.status === 'Not started' ? (s.attn ? 'on' : 'off') : undefined}>
                    <span className="ah-who"><Avatar name={st.name} size={22} />{st.name}</span>
                    <span><Badge tone={st.tone}>{st.status}</Badge></span>
                    <span className="ah-pages"><span className="ah-wide">{st.pages || '—'}</span><span className="ah-short">{st.short || '—'}</span></span>
                  </div>
                ))}
              </div>
            </Collapse>
            <Filler t={196} seg={[6, 2, 18]} c={164} />
            {OTHERS.map((g) => (
              <div key={g.group}>
                <Group>{g.group}</Group>
                {g.rows.map((r, i) => <Filler key={i} {...r} />)}
              </div>
            ))}
          </div>
        </Window>
      )}
    </Stage>
  )
}
