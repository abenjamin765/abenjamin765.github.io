import { Check, IdCard, Leaf, ShieldCheck } from 'lucide-react'
import { Stage, type Act } from '../../../kit'
import '../gl-hero/shared.css'
import './order.css'

// Green Loom case, chapter 06: all of that, just to place an order. One order
// through five scenes under a persistent strip: the product record, its listing
// on the storefront, checkout (age, pickup, pay at pickup), the dispatch board
// (On hold / In queue / Packing / Dispatched) and the ID-checked handoff.
// Words are the app's own (greenLoomv2: order-words LANES, add-to-cart,
// checkout-flow, checkout.ts:91, fulfillment.ts:238). Product "Coastal Haze" is
// seed data; the store name and price are sample data.

type S = { scene: number; age: boolean; lane: number; handed: boolean }
const STEPS = ['Record', 'Listing', 'Checkout', 'Board', 'Handoff']
const LANES = ['On hold', 'In queue', 'Packing', 'Dispatched']
// Other orders on the board, drawn as blank cards so the lanes read as a working board.
const GHOSTS = [1, 2, 0, 2]
const initial: S = { scene: 0, age: false, lane: 1, handed: false }
const poster: S = { scene: 4, age: true, lane: 3, handed: true }

async function script(a: Act<S>) {
  const wide = a.layout === 'wide'
  await a.wait(1600)
  a.mark('listing'); await a.set({ scene: 1 }); await a.wait(900)
  await a.click({ at: 'add', x: 0.5, y: 0.55 }); await a.wait(300)
  a.mark('checkout'); await a.set({ scene: 2 }); await a.wait(1300)
  await a.click({ at: 'confirm-age', x: 0.5, y: 0.55 }); await a.set({ age: true }); await a.wait(1000)
  await a.click({ at: 'place', x: 0.5, y: 0.55 }); await a.wait(300)
  a.mark('board'); await a.set({ scene: 3 }); await a.wait(1000)
  await a.set({ lane: 2 }); await a.wait(1200)
  a.mark('handoff'); await a.set({ scene: 4 }); await a.wait(1400)
  await a.click({ at: 'handed', x: 0.5, y: 0.55 }); await a.set({ handed: true, lane: 3 })
  await a.move(wide ? { x: 900, y: 500 } : { x: 320, y: 600 }, { duration: 500 })
  await a.wait(3000)
  a.mark('next')
  await a.set({ scene: 0, age: false, lane: 1, handed: false })
  await a.wait(400)
}

const Scene = ({ on, children, k }: { on: boolean; children: React.ReactNode; k: string }) => (
  <section className={`go-scene go-${k}`} data-on={on || undefined} aria-hidden={!on}>{children}</section>
)

export default function GlOrder() {
  return (
    <Stage<S> width={960} height={540} compact={{ below: 600, width: 358, height: 640 }} initial={initial} poster={poster} script={script} accent="#0f6b45" cursor={{ at: { wide: { x: 900, y: 500 }, compact: { x: 320, y: 600 } } }} className="gl go">
      {(s, _r, layout) => {
        const c = layout === 'compact'
        return (
          <>
            <header className="go-strip">
              <span className="go-id" data-on={s.scene >= 2 || undefined}>Order 1042</span>
              {c && <span className="go-step">{s.scene + 1} of 5 · {STEPS[s.scene]}</span>}
              <ol>
                {STEPS.map((t, i) => <li key={t} data-done={s.scene > i || undefined} data-now={s.scene === i || undefined}><i><span className="go-n">{i + 1}</span><Check className="go-ck" size={12} strokeWidth={3} /></i>{t}</li>)}
              </ol>
            </header>

            <div className="go-stage">
              <Scene on={s.scene === 0} k="record">
                <div className="go-photo go-photo--sm"><Leaf aria-hidden /></div>
                <div className="go-col">
                  <p className="go-k">Staff · Catalog · Product</p>
                  <h4>Coastal Haze</h4>
                  <div className="go-rows">
                    <div><span>Variant</span><b>3.5 g</b></div>
                    <div><span>Lot</span><span className="gl-badge">Lab record linked</span></div>
                    <div><span>Stock · Elm Street</span><b>24 on hand</b></div>
                    <div><span>Listing · Elm Street</span><b>$32 · Published</b></div>
                  </div>
                </div>
              </Scene>

              <Scene on={s.scene === 1} k="listing">
                <div className="go-photo"><Leaf aria-hidden /></div>
                <div className="go-ptext">
                  <p className="go-k">Elm Street</p>
                  <h4>Coastal Haze</h4>
                  <p className="go-price">3.5 g · $32</p>
                  <span className="gl-btn" data-target="add" data-cursor="pointer">Add to cart</span>
                </div>
              </Scene>

              <Scene on={s.scene === 2} k="checkout">
                <aside className="go-cart">
                  <p className="go-k">Your cart</p>
                  <div className="go-line"><div className="go-photo go-photo--xs"><Leaf aria-hidden /></div><span><b>Coastal Haze</b><br />3.5 g · 1</span><b>$32</b></div>
                  <div className="go-total"><span>Total</span><b>$32</b></div>
                </aside>
                <p className="go-k">Shopper · Checkout</p>
                <div className="go-age" data-ok={s.age || undefined}>
                  <ShieldCheck size={18} />
                  <span className="go-agetxt">
                    <span data-hide={s.age || undefined}>We haven’t confirmed your age yet. Confirm it below to continue, or save your cart and come back later.</span>
                    <span data-hide={!s.age || undefined}>Age confirmed.</span>
                  </span>
                  <span className={`gl-btn gl-btn--line go-agebtn`} data-target="confirm-age" data-cursor="pointer" data-off={s.age || undefined}>Confirm age</span>
                </div>
                <div className="go-rows">
                  <div><span>Pickup</span><b>Elm Street</b></div>
                  <div><span>Payment</span><span><b>Pay at pickup.</b> You’ll pay the store when you pick up your order.</span></div>
                </div>
                <span className={`gl-btn go-place${s.age ? '' : ' gl-btn--off'}`} data-target="place" data-cursor="pointer">Place order</span>
              </Scene>

              <Scene on={s.scene === 3 || s.scene === 4} k="board">
                <div className="go-lanes" style={{ ['--lane' as string]: s.lane }}>
                  <div className="go-card" data-now={!s.handed || undefined}>
                    <b>Order 1042 <i>$32</i></b><span>Coastal Haze · 3.5 g</span><span className="go-mode">Pickup</span>
                  </div>
                  {LANES.map((l, i) => (
                    <div key={l} className="go-lane" data-here={s.lane === i || undefined}>
                      <p>{l}</p>
                      <div className="go-slot" />
                      {Array.from({ length: GHOSTS[i] }, (_, g) => <div key={g} className="go-ghost"><i /><i /></div>)}
                    </div>
                  ))}
                </div>
                <div className="go-hand" data-on={s.scene === 4 || undefined}>
                  <IdCard size={18} />
                  <span className="go-agetxt"><span data-hide={s.handed || undefined}>Check the buyer’s ID and age before handing this over, then confirm it.</span><span data-hide={!s.handed || undefined}><b>Handed off.</b> ID and age checked at the counter.</span></span>
                  <span className="gl-btn go-handbtn" data-target="handed" data-cursor="pointer" data-off={s.handed || undefined}>Confirm handoff</span>
                </div>
              </Scene>
            </div>
          </>
        )
      }}
    </Stage>
  )
}
