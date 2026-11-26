import { Roll, Stage, type Act } from '../../../kit'
import { ACCENT } from '../gl-hero/shared'
import './tile.css'

// Decision: five axes, one card. Order, payment, stock, age check and
// fulfillment are tracked apart; the stage on the card is derived from them.
// Fulfillment, payment and age check tick; the stage follows. A new order
// arriving (the number rolls) is the cause of the reset.
type S = { f: boolean; p: boolean; g: boolean; n: string; hl: number }
const initial: S = { f: false, p: false, g: false, n: '1042', hl: -1 }

async function script(a: Act<S>) {
  await a.wait(1500)
  await a.set({ f: true, hl: 4 })
  await a.wait(1000)
  await a.set({ p: true, hl: 1 })
  await a.wait(1000)
  await a.set({ g: true, hl: 3 })
  await a.wait(2300)
  await a.set({ hl: -1 })
  await a.wait(500)
  await a.set({ ...initial, n: '1043' })
  await a.wait(900)
}

type V = [string, 'jade' | 'gray' | 'amber' | 'blue']
const cls = (t: string) => `gl-badge${t === 'jade' ? '' : ` gl-badge--${t}`}`

export default function GlAxes() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 300, width: 342, height: 300 }} initial={initial} poster={{ f: true, p: true, g: true, n: '1042', hl: -1 }} script={script} accent={ACCENT} className="gl ga">
      {(s) => {
        const stage: V = s.f && s.p && s.g ? ['Ready', 'jade'] : s.f ? ['Packed', 'blue'] : ['Packing', 'blue']
        const rows: { l: string; v: V }[] = [
          { l: 'Order', v: ['Accepted', 'jade'] },
          { l: 'Payment', v: s.p ? ['Paid', 'jade'] : ['Due at pickup', 'gray'] },
          { l: 'Stock', v: ['Reserved', 'jade'] },
          { l: 'Age check', v: s.g ? ['Verified', 'jade'] : ['Check at handoff', 'amber'] },
          { l: 'Fulfillment', v: s.f ? ['Packed', 'jade'] : ['Packing', 'blue'] },
        ]
        return (
          <div className="gl-panel ga-panel">
            <div className="ga-head">
              <div>
                <div className="ga-title">Order <Roll variant="fade">{s.n}</Roll></div>
                <div className="ga-sub">Stage, derived</div>
              </div>
              <span className={`${cls(stage[1])} ga-stage`}><Roll variant="fade">{stage[0]}</Roll></span>
            </div>
            {rows.map((r, i) => (
              <div key={r.l} className="ga-row" data-hl={s.hl === i || undefined}>
                <span>{r.l}</span>
                <span className={cls(r.v[1])}><Roll variant="fade">{r.v[0]}</Roll></span>
              </div>
            ))}
          </div>
        )
      }}
    </Stage>
  )
}
