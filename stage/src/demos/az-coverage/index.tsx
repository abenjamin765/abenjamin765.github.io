import { Roll, Stage, type Act } from '../../../kit'
import { ACCENT, FadeSwap } from '../az-hero/shared'

// "Cover eligible first claims": two claims, one rule. $32.40 is under $50 and
// shows Covered; $58.00 is over and says why it is not. Tabs cause the change.

type S = { i: 0 | 1 }
const C = [{ o: 'Order 2096', amt: '$32.40', w: 46, ok: true }, { o: 'Order 4417', amt: '$58.00', w: 82, ok: false }]
async function script(a: Act<S>) {
  await a.wait(2000)
  await a.click({ at: 'b', x: 0.9, y: 0.85 })
  await a.set({ i: 1 })
  await a.wait(2300)
  await a.click({ at: 'a', x: 0.9, y: 0.85 })
  await a.set({ i: 0 })
  await a.move({ x: 280, y: 250 }, { duration: 500 })
  await a.wait(600)
}

export default function AzCoverage() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 480, width: 342, height: 300 }} initial={{ i: 0 }} poster={{ i: 0 }} script={script} accent={ACCENT} cursor={{ at: { x: 280, y: 250 } }} className="az">
      {(s) => {
        const c = C[s.i]
        return (
          <div className="azt-card" style={{ left: 16, top: 20, width: 308, height: 420, padding: '18px 20px' }}>
            <div className="az-seg" style={{ marginBottom: 12 }}>
              <i style={{ width: 106, transform: `translateX(${s.i * 106}px)` }} />
              <span data-on={!s.i || undefined} data-target="a" data-cursor="pointer" style={{ width: 106, textAlign: 'center', boxSizing: 'border-box' }}>Order 2096</span>
              <span data-on={s.i || undefined} data-target="b" data-cursor="pointer" style={{ width: 106, textAlign: 'center', boxSizing: 'border-box' }}>Order 4417</span>
            </div>
            <div className="azt-lab">Refund issued</div>
            <div className="azt-amt"><Roll>{c.amt}</Roll></div>
            <span className="azt-chip" data-k={c.ok ? 'ok' : 'no'} style={{ width: 178 }}><span style={{ width: 150, textAlign: 'center' }}><FadeSwap texts={['Covered by Amazon', 'Over the $50 limit']} on={s.i} height={20} /></span></span>
            <div className="azt-bar"><i style={{ width: `${c.w}%`, background: c.ok ? undefined : '#8a929b' }} /><b style={{ left: '71%' }} /></div>
            <div className="azt-note"><span>$0</span><span><b>$50</b> first-claim limit</span></div>
          </div>
        )
      }}
    </Stage>
  )
}
