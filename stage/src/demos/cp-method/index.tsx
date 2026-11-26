import { Collapse, Roll, Stage, type Act } from '../../../kit'
import homer from '../cp-hero/img/homer.webp'
import { ACCENT, CAR, Chips } from '../cp-hero/shared'
import '../cp-hero/tiles.css'

// "Show one pickup method": the old confirmation listed every way to get an
// order. The other three fold away and the chosen one stays, with its hours.
type S = { one: boolean }
const OTHERS = ['In-store pickup', 'Ship to home', 'Delivery']

async function script(a: Act<S>) {
  await a.wait(2200)
  await a.set({ one: true })
  await a.wait(3600)
  await a.set({ one: false })
  await a.wait(500)
}

export default function CpMethod() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 480, width: 342, height: 300 }} initial={{ one: false }} poster={{ one: true }} script={script} accent={ACCENT} className="pm cp">
      {(s) => (
        <div className="cpt-card cpm-card">
          <div className="cpm-head">
            <h5>Your order is ready</h5>
            <span className="cpm-tag"><Roll variant="fade">{s.one ? 'After' : 'Before'}</Roll></span>
          </div>
          <div className="cpm-list">
            <div className="cpm-row" data-pick={s.one || undefined}>
              <img src={CAR} alt="" width={44} />
              <div><b>Curbside pickup</b><small>Cedartown store · 9am to 6pm</small></div>
            </div>
            {OTHERS.map((o) => (
              <Collapse key={o} open={!s.one}>
                <div className="cpm-row" style={{ marginBottom: 8 }}>{o}</div>
              </Collapse>
            ))}
            <Collapse open={s.one}>
              <div style={{ paddingTop: 4, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Chips sel="" />
                <div className="cpm-row"><img src={homer} alt="" width={36} /><b>Need help? Call the store.</b></div>
              </div>
            </Collapse>
          </div>
        </div>
      )}
    </Stage>
  )
}
