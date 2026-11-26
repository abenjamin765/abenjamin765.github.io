import { Check, GripVertical } from 'lucide-react'
import { Button, Roll, Stage, type Act } from '../../../kit'
import '../shapes-trace/tiles.css'
import './standards.css'

// Nothing is promoted automatically. Shapes notices two song rows that look
// alike and asks about a shared pattern. The reviewer opens the queue row's
// difference, keeps it as a variation, and the decision is recorded: the
// search row is documented as an implementation, nothing is promoted. A new
// suggestion arriving resets the loop.

type S = { note: boolean; kept: boolean; resolved: boolean; leaving: boolean }
const START: S = { note: false, kept: false, resolved: false, leaving: false }
const poster: S = { note: false, kept: true, resolved: true, leaving: false }

async function script(a: Act<S>) {
  await a.wait(500)
  a.mark('compare')
  await a.move({ at: 'row-b', x: 0.55, y: 0.5 })
  a.put({ note: true })
  await a.wait(500)
  a.mark('keep')
  await a.click({ at: 'keep', x: 0.5, y: 0.5 })
  a.put({ kept: true })
  await a.wait(350)
  a.put({ note: false })
  await a.wait(450)
  a.mark('resolve')
  a.put({ resolved: true })
  await a.move('rest')
  await a.wait(2400)
  // a new suggestion arrives: the sheet leaves and comes back unresolved
  a.mark('reset')
  a.put({ leaving: true })
  await a.wait(450)
  await a.snap({ ...START, leaving: true })
  await a.set({ leaving: false })
  await a.wait(900)
}

export default function ShapesStandards() {
  return (
    <Stage<S> width={340} height={300} initial={START} poster={poster} script={script} cursor={{ at: 'rest' }} className="tl sd">
      {(s) => (
        <>
          <section className="sd-sheet tl-surface" data-leaving={s.leaving || undefined}>
            <header className="sd-head">
              <Roll variant="fade" className="sd-title">{s.resolved ? 'Search row → documented implementation' : '2 song rows look alike'}</Roll>
              <div className="sd-sub" data-off={s.resolved || undefined}>Make a shared pattern?</div>
            </header>

            <div className="sd-label" style={{ top: 52 }}>
              <span>Search results</span>
              <span className="sd-tag sd-tag--impl" data-on={s.resolved || undefined}>Implementation</span>
            </div>
            <div className="sd-row" style={{ top: 72 }} data-sim={!s.resolved || undefined}>
              <span className="sd-art" style={{ background: 'linear-gradient(160deg,#27456b,#e0866a)' }} />
              <div className="sd-txt"><b>Low Tide</b><span>Marlow Fen · Stillroom Sessions</span></div>
            </div>

            <div className="sd-label" style={{ top: 130 }}>
              <span>Up next queue</span>
              <span className="sd-tag" data-on={s.kept || undefined}>Intentional variation</span>
            </div>
            <div className="sd-row" style={{ top: 150 }} data-sim={!s.resolved || undefined} data-target="row-b">
              <GripVertical size={16} className="sd-grip" />
              <span className="sd-art" style={{ background: 'linear-gradient(150deg,#f2b84e,#c9472f)' }} />
              <div className="sd-txt"><b>Lanterns</b><span>The Quiet Hours</span></div>
              <span className="sd-next">Up next</span>
            </div>

            <div className="sd-foot">
              <div className="sd-note" data-on={s.note || undefined}>
                <span>Drag handle + Up next: different job</span>
                <Button size="small" variant="primary" data-target="keep">Keep as variation</Button>
              </div>
              <div className="sd-status" data-on={s.resolved || undefined}>
                <Check size={16} strokeWidth={2.2} />
                <span>Nothing promoted.<br />Decision recorded · by you</span>
              </div>
            </div>
          </section>
          <span data-target="rest" style={{ position: 'absolute', left: 296, top: 282 }} />
        </>
      )}
    </Stage>
  )
}
