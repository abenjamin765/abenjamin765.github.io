import { Avatar, Badge, Button, Pin, Stage, Swap, type Act } from '../../../kit'
import { Ellipsis } from 'lucide-react'
import '../shapes-trace/tiles.css'
import './review.css'

// Review is part of authoring. The numbered pins sit exactly on the parts of
// the song row they are about. One judgment at a time: the reviewer accepts the
// mapping, edits the behavior claim (its wording changes in place), rejects the
// commerce claim; the explicit-badge rule stays open with an owner. Unreviewed
// rows wait dimmed. Re-run (pressed by the cursor) clears them.

type S = { shown: number }
const initial: S = { shown: 0 }
const poster: S = { shown: 4 }

async function script(a: Act<S>) {
  await a.wait(700)
  a.mark('accept')
  await a.click({ at: 'act-0', x: 0.6, y: 0.6 })
  a.put({ shown: 1 })
  await a.wait(300)
  a.mark('edit')
  await a.click({ at: 'act-1', x: 0.6, y: 0.6 })
  a.put({ shown: 2 })
  await a.wait(300)
  a.mark('reject')
  await a.click({ at: 'act-2', x: 0.6, y: 0.6 })
  a.put({ shown: 3 })
  await a.wait(350)
  a.mark('open')
  a.put({ shown: 4 })
  await a.move({ at: 'rerun', x: 0.5, y: 2.2 })
  await a.wait(1900)
  a.mark('reset')
  await a.click({ at: 'rerun', x: 0.8, y: 0.85 })
  a.put({ shown: 0 })
  await a.wait(700)
}

const ACTS = ['Accept', 'Edit', 'Reject']
const ITEMS: readonly { t: string; was?: string; tone: 'success' | 'accent' | 'danger' | 'warning'; s: string }[] = [
  { t: 'Title → song.Title', tone: 'success', s: 'Accepted' },
  { t: 'Clicking plays the song', was: 'Clicking opens the album', tone: 'accent', s: 'Edited' },
  { t: 'Clicking creates an order', tone: 'danger', s: 'Rejected' },
  { t: 'Explicit badge rule', tone: 'warning', s: 'Unresolved' },
]

export default function ShapesReview() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 600, width: 342, height: 300 }} initial={initial} poster={poster} script={script} cursor={{ at: { wide: { x: 660, y: 270 }, compact: { x: 300, y: 270 } } }} className="tl rv">
      {(s, rect, layout) => {
        const compact = layout === 'compact'
        const title = rect('t-title'), row = rect('t-row'), more = rect('t-more'), e = rect('t-e')
        const pins = [
          { n: 1, corner: 'bl', x: title.x, y: title.y - 22 },
          { n: 2, corner: 'tr', x: row.x + row.width - 22, y: row.y + row.height - 1 },
          { n: 3, corner: 'br', x: more.x - 22, y: more.y - 22 },
          { n: 4, corner: 'tr', x: e.x - 22, y: e.y + e.height },
        ] as const
        return (
          <>
            {!compact && (
              <section className="rv-shot tl-surface">
                <div className="rv-feed">
                  <div className="rv-row">
                    <div className="rv-song" data-target="t-row">
                    <span className="tl-art rv-art" />
                    <div className="rv-txt">
                      <b className="rv-title" data-target="t-title">Low Tide</b>
                      <div className="tl-meta"><span className="rv-e" data-target="t-e">E</span>Marlow Fen · 4:18</div>
                    </div>
                    <Ellipsis size={18} className="rv-more" data-target="t-more" />
                    </div>
                    <div className="rv-song rv-song--muted">
                      <span className="tl-art rv-art rv-art2" />
                      <div className="rv-txt"><b className="rv-title">Lanterns</b><div className="tl-meta">The Quiet Hours · 3:22</div></div>
                      <Ellipsis size={18} className="rv-more" />
                    </div>
                  </div>
                </div>
                {title.width > 0 && pins.map((p) => (
                  <Pin key={p.n} name={String(p.n)} size={22} corner={p.corner} tone={s.shown >= p.n ? 'accent' : 'ink'} selected={s.shown >= p.n} className="rv-pin" style={{ left: p.x + 24, top: p.y - 28 }} />
                ))}
              </section>
            )}
            <section className="rv-list tl-surface">
              <header><b>Interpretations</b><Button size="small" variant="ghost" data-target="rerun">Re-run</Button></header>
              {ITEMS.map((it, i) => (
                <div key={it.t} className="rv-item" data-hl={s.shown > i || undefined} data-now={s.shown === i || undefined} data-wait={s.shown < i || undefined} data-rejected={i === 2 && s.shown > 2 ? '' : undefined}>
                  <span className="rv-n">{i + 1}</span>
                  <span className="rv-t">{it.was ? <Swap id={s.shown > i ? 'now' : 'was'}>{s.shown > i ? it.t : it.was}</Swap> : it.t}</span>
                  <span className="rv-cell">
                    {i < 3 && <span className="rv-ac" data-off={s.shown !== i || undefined}><Button size="small" variant={i === 2 ? 'danger' : 'primary'} data-target={`act-${i}`}>{ACTS[i]}</Button></span>}
                    <span className="rv-st" data-on={s.shown > i || undefined}>
                      {i === 3 && <Avatar name="Dana K" size={18} />}
                      <Badge tone={it.tone} dot>{it.s}</Badge>
                    </span>
                  </span>
                </div>
              ))}
            </section>
          </>
        )
      }}
    </Stage>
  )
}
