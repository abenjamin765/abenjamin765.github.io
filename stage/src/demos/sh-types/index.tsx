import { Box, Database } from 'lucide-react'
import { Connector, Stage, Toggle, type Act } from '../../../kit'
import '../shapes-trace/tiles.css'
import './types.css'

// Model first, then style every representation. Turning song.Duration on in
// the definition draws a line to each representation and the field appears
// in all three; the cursor turns it off again to reset.

type S = { on: boolean; lines: number }
const initial: S = { on: false, lines: 0 }
const poster: S = { on: true, lines: 3 }

async function script(a: Act<S>) {
  await a.wait(1100)
  a.mark('toggle')
  await a.click({ at: 'dur', x: 0.5, y: 0.5 })
  a.put({ on: true })
  for (const n of [1, 2, 3]) { await a.wait(260); a.put({ lines: n }) }
  await a.move('rest')
  await a.wait(3800)
  a.mark('reset')
  await a.click({ at: 'dur', x: 0.5, y: 0.5 })
  a.put({ on: false, lines: 0 })
  await a.move('rest')
  await a.wait(900)
}

const Row = ({ pre, name, on, children, ...r }: { pre: string; name: string; on?: boolean; children?: React.ReactNode } & Record<string, unknown>) => (
  <div className="ty-attr" {...r}><i data-on={on || undefined} /><Database size={15} strokeWidth={1.5} /><span><span className="tl-pre">{pre}.</span><span className="tl-name">{name}</span></span>{children}</div>
)

export default function ShapesTypes() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 600, width: 342, height: 300 }} initial={initial} poster={poster} script={script} cursor={{ at: 'rest' }} className="tl ty">
      {(s, rect, layout) => {
        const compact = layout === 'compact'
        const dur = rect('dur')
        const t = [rect('rep-card'), rect('rep-list'), rect('rep-table')]
        return (
          <>
            <section className="ty-panel tl-surface">
              <header><span className="tl-cube"><Box size={14} strokeWidth={1.6} /></span><span className="tl-pre">Playlist ›</span><b>Song</b></header>
              <Row pre="song" name="Title" on><Toggle on className="ty-tg" /></Row>
              <Row pre="artist" name="Name" on><Toggle on className="ty-tg" /></Row>
              <Row pre="song" name="Duration" on={s.on} data-target="dur"><Toggle on={s.on} className="ty-tg" data-cursor="pointer" /></Row>
              <Row pre="album" name="Title" on><Toggle on className="ty-tg" /></Row>
              <Row pre="song" name="Explicit?"><Toggle on={false} className="ty-tg" /></Row>
            </section>

            <div className="ty-board tl-surface" />
            <div className="ty-card" data-target="rep-card">
              <span className="tl-art ty-art" />
              <div><b>Low Tide</b><div className="tl-meta">Marlow Fen<span className="tl-dur" data-on={s.lines >= 1 || undefined}>· 4:18</span></div></div>
            </div>
            <div className="ty-list" data-target="rep-list">
              <span className="tl-art ty-art2" />
              <div><b>Lanterns</b><div className="tl-meta">The Quiet Hours<span className="tl-dur" data-on={s.lines >= 2 || undefined}>· 3:22</span></div></div>
            </div>
            <div className="ty-table" data-target="rep-table">
              <b>Still Glass</b><span className="tl-meta">Ines Varga</span><span className="ty-col" data-on={s.lines >= 3 || undefined}>3:19</span>
            </div>

            {dur.width > 0 && t.map((r, i) => r.width > 0 && (
              <Connector key={i} show={s.lines > i} from={{ x: dur.x + dur.width + 4, y: dur.y + dur.height / 2 }} to={{ x: r.x - 4, y: r.y + r.height / 2 }} route="curve" />
            ))}
            <span data-target="rest" style={{ position: 'absolute', left: compact ? 300 : 660, top: 280 }} />

          </>
        )
      }}
    </Stage>
  )
}
