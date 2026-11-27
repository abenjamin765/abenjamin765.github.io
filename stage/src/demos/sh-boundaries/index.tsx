import { Lock } from 'lucide-react'
import { Stage, type Act } from '../../../kit'
import '../shapes-trace/tiles.css'
import './boundaries.css'

// Boundaries around shared identity. The Recording gets a new version and the
// Playlist Entry keeps the version the listener added. The cursor switches the
// version and later switches it back.

type S = { remaster: boolean; pulse: boolean }
const initial: S = { remaster: false, pulse: false }
const poster: S = { remaster: true, pulse: true }

async function script(a: Act<S>) {
  await a.wait(900)
  a.mark('change')
  await a.click({ at: 'version', x: 0.5, y: 0.9 })
  a.put({ remaster: true })
  await a.wait(700)
  a.put({ pulse: true })
  await a.move('rest')
  await a.wait(2400)
  a.mark('reset')
  await a.click({ at: 'version', x: 0.5, y: 0.9 })
  a.put({ remaster: false, pulse: false })
  await a.move('rest')
  await a.wait(700)
}

export default function ShapesBoundaries() {
  return (
    <Stage<S> width={340} height={300} initial={initial} poster={poster} script={script} cursor={{ at: 'rest' }} className="tl bd">
      {(s) => (
        <>
          <div className="bd-wrap" />
          <section className="bd-card bd-product">
            <span className="bd-chip">Recording</span>
            <div className="bd-row"><span className="tl-pre">Version</span><b className="bd-price" data-target="version" data-cursor="pointer" data-changed={s.remaster || undefined} data-flash={s.pulse || undefined}>{s.remaster ? 'Remaster' : 'Studio'}</b></div>
          </section>
          <section className="bd-card bd-line" data-pulse={s.pulse || undefined}>
            <span className="bd-chip bd-chip--line">Playlist Entry</span>
            <div className="bd-row"><span className="tl-pre">Position</span><b>3</b></div>
            <div className="bd-row"><span className="tl-pre">Version</span><b>Studio</b><span className="bd-rec"><Lock size={12} strokeWidth={2} />recorded</span></div>
          </section>
          <div className="bd-break" data-on={s.pulse || undefined}><span>not linked</span></div>
          <span data-target="rest" style={{ position: 'absolute', left: 300, top: 262 }} />
        </>
      )}
    </Stage>
  )
}
