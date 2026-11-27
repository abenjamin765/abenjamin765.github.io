import { Roll, Stage, type Act } from '../../../kit'
import { ACCENT } from '../cp-hero/shared'
import '../cp-hero/tiles.css'

// "Prove it in a pilot": 50 stores light up over 60 days, then the number the
// pilot was for: fewer calls to change pickup method. Bars are directional only;
// the exact figures aren't cleared for publication.
type S = { lit: number; day: number; bars: boolean }
const initial: S = { lit: 0, day: 1, bars: false }

async function script(a: Act<S>) {
  await a.wait(700)
  for (let k = 1; k <= 10; k++) {
    await a.set({ lit: k * 5, day: Math.round((k * 60) / 10) })
    await a.wait(130)
  }
  await a.wait(400)
  await a.set({ bars: true })
  await a.wait(3200)
  await a.set({ bars: false })
  await a.wait(700)
  for (let k = 9; k >= 0; k--) {
    await a.set({ lit: k * 5, day: Math.max(1, Math.round((k * 60) / 10)) })
    await a.wait(70)
  }
  await a.wait(400)
}

export default function CpPilot() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 480, width: 342, height: 300 }} initial={initial} poster={{ lit: 50, day: 60, bars: true }} script={script} accent={ACCENT} className="pm cp">
      {(s, _r, layout) => (
        <div className="cpt-card cpp-card" data-layout={layout}>
          <div className="cpp-top"><h5>Pilot · 50 stores</h5><span className="cpp-day"><Roll variant="fade">{`Day ${s.day}`}</Roll></span></div>
          <div className="cpp-body">
            <div className="cpp-grid">{Array.from({ length: 50 }, (_, k) => <i key={k} data-on={k < s.lit || undefined} />)}</div>
            <div className="cpp-bars">
              <div className="cpp-bar"><span>Calls to change pickup, before</span><i style={{ transform: s.bars ? 'none' : 'scaleX(0.05)' }} /></div>
              <div className="cpp-bar" data-new><span>In the pilot</span><i style={{ transform: s.bars ? 'scaleX(0.3)' : 'scaleX(0.05)' }} /></div>
            </div>
          </div>
        </div>
      )}
    </Stage>
  )
}
