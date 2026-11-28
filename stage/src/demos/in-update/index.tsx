import { Roll, Stage, type Act } from '../../../kit'
import { ACCENT } from '../in-hero/shared'
import '../in-hero/jr.css'

// "Require a real update": the Refresh button stays off until the employer
// changes pay, the description or company info. Pay is edited, ticks, and the
// button turns on; ticking Pay off again is the reset.

type S = { pay: boolean }

async function script(a: Act<S>) {
  await a.wait(1200)
  await a.click('pay')
  await a.set({ pay: true })
  await a.move({ at: 'go', x: 0.88, y: 0.55 }, { duration: 500 })  // rest past the label, not on it
  await a.wait(2800)
  await a.click('pay')
  await a.set({ pay: false })
  await a.wait(900)
}

export default function InUpdate() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 480, width: 342, height: 300 }} initial={{ pay: false }} poster={{ pay: true }} script={script} accent={ACCENT} cursor={{ at: { x: 250, y: 90 } }} className="jr jr-tile">
      {(s) => (
        <div className="jr-t-row" style={{ left: 18, top: 24, width: 304, height: 330, padding: 0 }}>
          <div style={{ margin: '16px 16px 12px', fontSize: 17, fontWeight: 700 }}>Update one thing to refresh</div>
          <div className="jr-req" data-target="pay" data-cursor="pointer"><i className="jr-check" data-on={s.pay || undefined}>✓</i><span>Pay</span><span>{s.pay ? '$18–$20' : '$16–$18'}</span></div>
          <div className="jr-req"><i className="jr-check">✓</i><span>Description</span><span>No change</span></div>
          <div className="jr-req"><i className="jr-check">✓</i><span>Company info</span><span>No change</span></div>
          <div style={{ padding: '14px 16px' }}>
            <span className="jr-btn" data-target="go" data-off={!s.pay || undefined} style={{ width: '100%' }}>Refresh this job</span>
          </div>
        </div>
      )}
    </Stage>
  )
}
