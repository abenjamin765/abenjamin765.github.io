import { Stage, type Act, type Layout } from '../../../kit'
import { Avatar, Pill } from './shared'
import './shared.css'
import './hero.css'

// UX MEOW cohort board. One object: Team 4's card is stuck in Explore. The
// mentor opens it, the check-in prompt "Where is the work stuck?" is on the
// drawer, a short unblock note is typed and added, the drawer closes and the
// card travels to Prototype. Reset is caused: the Week 2 tab is clicked and
// the card travels back.

type S = { sel: boolean; panel: boolean; focus: boolean; note: string; added: boolean; adv: boolean }
const initial: S = { sel: false, panel: false, focus: false, note: '', added: false, adv: false }
const poster: S = { sel: false, panel: false, focus: false, note: '', added: true, adv: true }
const NOTE = 'Interview notes disagree. Sort them by task, then sketch two ways in.'
const NOTE_C = 'Sort the notes by task, then sketch two.'

const PHASES = ['Frame', 'Explore', 'Prototype', 'Share']
type T = { id: number; name: string; mentor: string }
const TEAMS: Record<number, T> = {
  1: { id: 1, name: 'Tool rental returns', mentor: 'Marcus' },
  2: { id: 2, name: 'Pro pickup alerts', mentor: 'Dana' },
  3: { id: 3, name: 'Project checklist', mentor: 'Lee' },
  4: { id: 4, name: 'Aisle finder', mentor: 'Priya' },
  5: { id: 5, name: 'Receipt search', mentor: 'Sam' },
  6: { id: 6, name: 'Paint matcher', mentor: 'Ana' },
}
const cols = (adv: boolean): number[][] => [[5], adv ? [2] : [4, 2], adv ? [4, 1, 3] : [1, 3], [6]]

const GEO: Record<Layout, { cw: number; gap: number; ch: number; step: number; show: number[]; rest: { x: number; y: number }; tab: string }> = {
  wide: { cw: 196, gap: 16, ch: 92, step: 104, show: [0, 1, 2, 3], rest: { x: 770, y: 400 }, tab: '' },
  compact: { cw: 146, gap: 10, ch: 78, step: 88, show: [1, 2], rest: { x: 300, y: 240 }, tab: '' },
}

async function script(a: Act<S>) {
  const rest = GEO[a.layout].rest
  await a.wait(900)
  a.mark('open')
  await a.move({ at: 'card4', x: 0.5, y: 0.5 }, { duration: 600 })
  await a.wait(120)
  await a.click()
  await a.set({ sel: true, panel: true })
  await a.wait(600)
  a.mark('note')
  await a.click({ at: 'note', x: 0.6, y: 0.5 })
  await a.set({ focus: true })
  await a.type('note', a.layout === 'wide' ? NOTE : NOTE_C, { interval: 38 })
  await a.wait(350)
  a.mark('add')
  await a.click({ at: 'add', x: 0.5, y: 0.5 })
  await a.set({ added: true, focus: false })
  await a.wait(700)
  await a.set({ panel: false })
  await a.move(rest, { duration: 500 })
  await a.wait(250)
  a.mark('advance')
  await a.set({ adv: true, sel: false })
  await a.wait(2600)
  a.mark('reset')
  await a.click({ at: 'week2', x: 0.5, y: 0.5 })
  await a.set({ adv: false, added: false, note: '' })
  await a.move(rest, { duration: 500 })
  await a.wait(1200)
}

export default function HlHero() {
  return (
    <Stage<S> width={960} height={480} compact={{ below: 600, width: 358, height: 436 }} initial={initial} poster={poster} script={script} play="loop"
      cursor={{ at: { wide: GEO.wide.rest, compact: GEO.compact.rest }, style: 'arrow' }} className="hl hh">
      {(s, _r, layout) => {
        const g = GEO[layout]
        const c = cols(s.adv)
        const colX = (i: number) => g.show.indexOf(i) * (g.cw + g.gap)
        const wide = layout === 'wide'
        return (
          <div className="hl-page hh-page">
            <div className="hh-head">
              <h4><span className="hh-logo" />UX MEOW{wide && <em>6 teams · 12 interns · 12 mentors</em>}</h4>
              <div className="hh-tabs"><span data-target="week2" data-on={!s.adv || undefined}>Week 2</span><span data-on={s.adv || undefined}>Week 3</span></div>
            </div>
            <div className="hh-board">
              {g.show.map((p) => (
                <div key={p}>
                  <div className="hh-col" style={{ left: colX(p), width: g.cw }} />
                  <div className="hh-colhead" style={{ left: colX(p) + 12 }}>{PHASES[p]}<i>{c[p].length}</i></div>
                </div>
              ))}
              {c.flatMap((ids, p) => ids.map((id, i) => ({ id, p, i }))).sort((x, y) => x.id - y.id).map(({ id, p, i }) => {
                if (!g.show.includes(p)) return null
                const t = TEAMS[id]
                const stuck = id === 4 && !s.added
                const ok = id === 4 && s.added
                return (
                  <div key={id} className="hl-card" data-target={`card${id}`} data-cursor="pointer" data-sel={(id === 4 && s.sel) || undefined} data-stuck={stuck || undefined}
                    style={{ width: g.cw - 16, height: g.ch, transform: `translate(${colX(p) + 8}px, ${48 + i * g.step}px)`, transitionDelay: id === 4 && s.adv ? '0ms' : '0ms' }}>
                    <b>Team {id}</b>
                    <span className="s">{t.name}</span>
                    {stuck ? <Pill k="stuck">Stuck</Pill> : ok ? <Pill k="ok">Unblocked</Pill> : wide ? <span className="s" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Avatar n={t.mentor} />{t.mentor}</span> : null}
                  </div>
                )
              })}
            </div>
            <div className="hh-panel" data-open={s.panel || undefined}>
              <div className="hh-ph">Team 4 check-in<div className="hl-btn" data-target="add" data-done={s.added || undefined}>{s.added ? 'Added ✓' : 'Add note'}</div></div>
              <div className="hh-prompt"><small>Mentor prompt</small><b>Where is the work stuck?</b></div>
              <div className="hh-note" data-target="note" data-cursor="ibeam" data-focus={s.focus || undefined}>
                <span className="ph" data-hide={s.note ? true : undefined}>Add an unblock note…</span>{s.note}<span className="hh-caret" data-on={s.focus || undefined} />
              </div>
            </div>
          </div>
        )
      }}
    </Stage>
  )
}
