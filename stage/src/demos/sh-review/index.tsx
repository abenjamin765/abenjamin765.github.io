import { Avatar, Badge, Bar, Button, Pin, Stage, type Act } from '../../../kit'
import '../shapes-trace/tiles.css'
import './review.css'

// Review is part of authoring. The cursor accepts the first interpretation;
// the other statuses tick in; Re-run (pressed by the cursor) clears them.

type S = { shown: number }
const initial: S = { shown: 0 }
const poster: S = { shown: 4 }

async function script(a: Act<S>) {
  await a.wait(1200)
  a.mark('accept')
  await a.click({ at: 'accept', x: 0.8, y: 0.85 })
  a.put({ shown: 1 })
  for (const n of [2, 3, 4]) { await a.wait(550); a.put({ shown: n }) }
  await a.move('rest')
  await a.wait(3200)
  a.mark('reset')
  await a.click({ at: 'rerun', x: 0.8, y: 0.85 })
  a.put({ shown: 0 })
  await a.move('rest')
  await a.wait(1000)
}

const ITEMS = [
  { t: 'Title → song.Title', tone: 'success', s: 'Accepted' },
  { t: 'Clicking plays the song', tone: 'accent', s: 'Edited' },
  { t: 'Clicking creates an order', tone: 'danger', s: 'Rejected' },
  { t: 'Explicit badge rule', tone: 'warning', s: 'Unresolved' },
] as const

export default function ShapesReview() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 600, width: 342, height: 300 }} initial={initial} poster={poster} script={script} cursor={{ at: 'rest' }} className="tl rv">
      {(s, _r, layout) => {
        const compact = layout === 'compact'
        return (
          <>
            {!compact && (
              <section className="rv-shot tl-surface">
                <div className="rv-row">
                  <div className="rv-song">
                    <span className="tl-art rv-art" />
                    <div><b className="rv-title">Low Tide</b><div className="tl-meta"><span className="rv-e">E</span>Marlow Fen · 4:18</div></div>
                  </div>
                  <div className="rv-notes"><Bar w="86%" h={8} tone={1} /><Bar w="64%" h={8} tone={1} /><Bar w="72%" h={8} tone={1} /></div>
                </div>
                <Pin name="1" size={22} corner="bl" className="rv-pin rv-pin1" />
                <Pin name="2" size={22} corner="br" tone="ink" className="rv-pin rv-pin2" />
                <Pin name="3" size={22} corner="tl" tone="ink" className="rv-pin rv-pin3" />
                <Pin name="4" size={22} corner="tl" tone="ink" className="rv-pin rv-pin4" />
              </section>
            )}
            <section className="rv-list tl-surface">
              <header><b>Interpretations</b><Button size="small" variant="ghost" data-target="rerun">Re-run</Button></header>
              {ITEMS.map((it, i) => (
                <div key={it.t} className="rv-item">
                  <span className="rv-n">{i + 1}</span>
                  <span className="rv-t">{it.t}</span>
                  <span className="rv-cell">
                    {i === 0 && <span className="rv-ac" data-off={s.shown > 0 || undefined}><Button size="small" variant="primary" data-target="accept">Accept</Button></span>}
                    <span className="rv-st" data-on={s.shown > i || undefined}>
                      {i === 3 && <Avatar name="Dana K" size={18} />}
                      <Badge tone={it.tone} dot>{it.s}</Badge>
                    </span>
                  </span>
                </div>
              ))}
            </section>
            <span data-target="rest" style={{ position: 'absolute', left: compact ? 300 : 660, top: 280 }} />
          </>
        )
      }}
    </Stage>
  )
}
