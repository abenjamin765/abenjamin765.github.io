import { Lock, ShoppingBag, Store, Truck } from 'lucide-react'
import { Connector, Stage, type Act } from '../../../kit'
import '../gl-hero/shared.css'
import './closure.css'

// Green Loom case, chapter 03: one rule, several experiences. A manager closes
// the store for a regulatory reason (typing the store name to confirm). In one
// step the same closure reaches the shopper banner, the checkout refusal, the
// staff accept button and the dispatch board, each in its own words. Copy is
// the app's real copy (greenLoomv2: store-header.tsx:66, checkout.ts:235,
// decide-order.ts:87, fulfillment.ts:195). Reopening needs two people. The
// store name is fictional; the closure is store-configured, not a law.

type S = { typed: number; closed: boolean; reached: number }
const NAME = 'Elm Street'
const poster: S = { typed: NAME.length, closed: true, reached: 4 }

async function script(a: Act<S>) {
  await a.wait(700)
  for (let i = 1; i <= NAME.length; i++) { a.put({ typed: i }); await a.wait(55) }
  await a.wait(300)
  a.mark('close')
  await a.click({ at: 'close', x: 0.3, y: 0.55 })
  await a.wait(320)
  a.put({ closed: true })
  await a.wait(350)
  for (const n of [1, 2, 3, 4]) { a.put({ reached: n }); await a.wait(420) }
}

const SURFACES = [
  { k: 'Shopper · store header', icon: ShoppingBag, off: 'Open until 9 pm', on: 'Ordering is closed right now. You can still browse.' },
  { k: 'Shopper · checkout', icon: ShoppingBag, off: 'Place order', on: 'Ordering is closed right now, so we can’t place your order. Your cart is saved.' },
  { k: 'Staff · new order', icon: Store, off: 'Accept order', on: 'A regulatory closure is in effect. Orders can’t be accepted until the store reopens.' },
  { k: 'Staff · dispatch board', icon: Truck, off: 'Hand to driver', on: 'A regulatory closure is in effect. Nothing can leave the store until it reopens.' },
]

export default function GlClosure() {
  return (
    <Stage<S> width={960} height={480} compact={{ below: 600, width: 358, height: 620 }} initial={{ typed: 0, closed: false, reached: 0 }} poster={poster} script={script} play="once" accent="#d9787c" cursor={{ at: { wide: { x: 300, y: 420 }, compact: { x: 300, y: 260 } } }} className="gl gc">
      {(s, rect, layout) => {
        const c = layout === 'compact'
        const src = rect('src')
        return (
          <>
            <section className="gc-admin" data-target="src">
              <p className="gc-k">Store · Pauses</p>
              <h4>Regulatory closure</h4>
              <p className="gc-help">Stops every sale at this store. Reopening needs two people.</p>
              <label className="gc-field">
                <span>Type the store name to confirm</span>
                <span className="gc-input">{NAME.slice(0, s.typed)}<i data-on={s.typed < NAME.length || undefined} /></span>
              </label>
              <span className={`gl-btn gc-close${s.typed < NAME.length ? ' gl-btn--off' : ''}`} data-target="close" data-cursor="pointer" data-closed={s.closed || undefined}>
                <Lock size={15} />{s.closed ? 'Closed' : 'Close the store'}
              </span>
              {!c && (
                <div className="gc-reopen" data-on={s.closed || undefined}>
                  <p>Reopen</p>
                  <span className="gc-slot">Approver 1</span><span className="gc-slot">Approver 2</span>
                </div>
              )}
            </section>

            <div className="gc-list">
              {SURFACES.map((x, i) => {
                const on = s.reached > i
                const I = x.icon
                return (
                  <div key={x.k} className="gc-surf" data-on={on || undefined} data-target={`s${i}`}>
                    <p className="gc-sk"><I size={14} />{x.k}</p>
                    <div className="gc-sv">
                      <span className="gc-off" data-hide={on || undefined}>{x.off}</span>
                      <span className="gc-on" data-hide={!on || undefined}>{x.on}</span>
                    </div>
                  </div>
                )
              })}
            </div>

            {!c && src.width > 0 && SURFACES.map((_, i) => {
              const t = rect(`s${i}`)
              return t.width > 0 && <Connector key={i} className="gc-link" show={s.reached > i} route="curve" from={{ x: src.x + src.width + 2, y: src.y + 150 }} to={{ x: t.x - 4, y: t.y + t.height / 2 }} />
            })}
          </>
        )
      }}
    </Stage>
  )
}
