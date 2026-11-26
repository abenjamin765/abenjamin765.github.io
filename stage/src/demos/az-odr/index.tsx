import { Collapse, Roll, Stage, type Act } from '../../../kit'
import { ACCENT } from '../az-hero/shared'

// "Set expectations": the account-health bar gets a plain-language
// explanation. The seller opens "What this means" and the claim's slice shows
// on the bar with one sentence beside it; closing it is the reset.

type S = { open: boolean }
async function script(a: Act<S>) {
  await a.wait(3400)
  await a.click({ at: 'x', x: 0.9, y: 0.8 })
  await a.set({ open: false })
  await a.wait(1300)
  await a.click({ at: 'x', x: 0.9, y: 0.8 })
  await a.set({ open: true })
  await a.move({ x: 280, y: 270 }, { duration: 500 })
  await a.wait(300)
}

export default function AzOdr() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 480, width: 342, height: 300 }} initial={{ open: true }} poster={{ open: true }} script={script} accent={ACCENT} cursor={{ at: { x: 280, y: 270 } }} className="az">
      {(s) => (
        <div className="azt-card" style={{ left: 16, top: 24, width: 308, height: 420, padding: '18px 20px' }}>
          <div className="azt-lab">Account health</div>
          <div style={{ fontSize: 22, fontWeight: 650, marginTop: 4 }}>Order Defect Rate</div>
          <div className="azt-bar" style={{ margin: '16px 0 8px', height: 16 }}>
            <i style={{ width: '16%', background: '#9aa3ab' }} />
            <i style={{ left: '16%', width: s.open ? '9%' : 0, background: 'var(--az-amber)', borderRadius: 0, transition: 'width .6s var(--ease)' }} />
          </div>
          <div className="azt-note" style={{ height: 20 }}>
            <span>Your orders</span>
            <span style={{ opacity: s.open ? 1 : 0, transition: 'opacity .3s ease', color: 'var(--az-amber)', fontWeight: 600 }}>This claim</span>
          </div>
          <Collapse open={s.open}>
            <p className="azt-ex" style={{ margin: '10px 0 0', fontSize: 15 }}>A refunded claim counts toward your Order Defect Rate. The next section explains what is covered.</p>
          </Collapse>
          <div className="azt-btn" data-target="x" data-cursor="pointer" style={{ position: 'absolute', left: 14, top: 0, transform: `translateY(${s.open ? 232 : 150}px)`, willChange: 'transform', transition: 'transform .5s var(--ease)', width: 160, textAlign: 'center' }}>
            <Roll>{s.open ? 'Hide explanation' : 'What this means'}</Roll>
          </div>
        </div>
      )}
    </Stage>
  )
}
