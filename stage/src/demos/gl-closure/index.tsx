import { ChevronsUpDown, Clock, Ellipsis, Info, Lock, Store, TriangleAlert, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { Camera, Count, Roll, Stage, type Act, type Layout } from '../../../kit'
import { Swap } from '../gl-hero/shared'
import './closure.css'

// Green Loom, the second hero moment: one decision, and the business follows.
//
// An operator starts a legal closure and types the store's name to confirm.
// The view pulls back from that decision to the rest of the same business,
// and each part catches up in the product's own words: the storefront stops
// taking orders (browsing stays open), the shopper's cart is kept but can't
// check out, stock holds are released (on hand does not change), open orders
// are flagged for review (not cancelled), and one audit event records the
// counts. Every consequence is what greenLoomv2 does in one transaction:
//   src/server/commands/storefront/manage-interruptions.ts  activateClosure
//   src/components/admin/storefront/interruptions-panel.tsx  the buttons, the callout
//   src/components/ui/consequential-dialog.tsx               "Close <store>?", type to confirm
//   src/app/(admin)/admin/storefront/actions.tsx:127         the toast and its counts
//   src/components/shopper/store-header.tsx:66, manage-windows.ts:50, storefront-view.tsx:19
//   src/app/(shopper)/store/[storeSlug]/cart/page.tsx:34     the cart's words
//   src/components/admin/orders/order-words.tsx:196          "Flagged by closure"
//   src/envy/representations/inventory-record/row.tsx        reserved, available
//
// Not shown because it isn't true: orders are not cancelled, on-hand stock is
// not changed, and reopening is not one click (two people, each with a code;
// order flags and released holds stay). So the loop restarts on a cut, never
// on a reopen. The app's first dialog (reason, notice) is skipped; the film
// goes from "Start a legal closure" straight to the typed confirmation.
// The staggered catch-up is storytelling: the product does it in one transaction.
// Sample data, fictional store. The audit event is drawn as its stored record:
// the app writes it but has no screen that lists audit events.

const STORE = 'Tidewater Hemp'
const NOTICE = 'We’ll be back soon.'
/** The audit event's metadata, as activateClosure writes it. The toast repeats the first and third. */
const COUNTS = { releasedReservations: 3, cartsToRecheck: 2, flaggedOrders: 4, flaggedFulfillments: 2, eligible_approver_count: 2 }
const N = Object.keys(COUNTS).length
/** Stock at one location; `reserved` is live holds, which a closure releases. Three holds in all. */
const STOCK = [
  { title: 'Coastal Haze Flower', variant: '3.5 g · ELM-HAZE-3-5', onHand: 14, reserved: 2 },
  { title: 'Strawberry Gummies', variant: '10 pk · FD-STRAW-10', onHand: 9, reserved: 1 },
  { title: 'Blue Dream Vape', variant: '0.5 g · CN-BDREAM-05', onHand: 6, reserved: 0 },
]

type S = {
  /** The view is pushed in on the decision. */
  focus: boolean
  press: '' | 'start' | 'close'
  dialog: boolean
  typed: number
  /** The closure exists. */
  closed: boolean
  toast: boolean
  /** Pulled back: the rest of the business is in view. */
  wide: boolean
  /** How far the closure has reached: 1 storefront, 2 cart, 3 stock, 4 orders, 5 the audit event. */
  reached: number
  /** Lines of the audit event's metadata written so far. */
  rows: number
  /** The cut between loops. */
  out: boolean
}

const initial: S = { focus: true, press: '', dialog: false, typed: 0, closed: false, toast: false, wide: false, reached: 0, rows: 0, out: false }
const poster: S = { ...initial, focus: false, typed: STORE.length, closed: true, toast: true, wide: true, reached: 5, rows: N }

async function script(a: Act<S>) {
  // A store taking orders
  await a.wait(1400)
  a.mark('start')
  await a.set({ press: 'start' })
  await a.wait(170)
  await a.set({ press: '', dialog: true })
  await a.wait(1300)
  // The store's name, typed to confirm
  a.mark('type')
  for (let i = 1; i <= STORE.length; i++) {
    a.put({ typed: i })
    await a.wait(46)
  }
  await a.wait(520)
  a.mark('confirm')
  await a.set({ press: 'close' })
  await a.wait(180)
  await a.set({ press: '', dialog: false, closed: true })
  await a.wait(420)
  await a.set({ toast: true })
  await a.wait(1500)
  // Pull back: the same business, everywhere else it lives
  a.mark('reveal')
  await a.set({ focus: false, wide: true })
  await a.wait(1900)
  for (const n of [1, 2, 3, 4]) {
    a.mark(`reach-${n}`)
    await a.set({ reached: n })
    await a.wait(900)
  }
  a.mark('audit')
  await a.set({ reached: 5 })
  await a.wait(520)
  for (let r = 1; r <= N; r++) {
    a.put({ rows: r })
    await a.wait(120)
  }
  // The business, closed and consistent
  a.mark('hold')
  await a.wait(3400)
  // A cut, not a reopen: reopening takes two people, and would not undo the flags
  await a.set({ out: true })
  await a.wait(420)
  await a.snap({ ...initial, out: true })
  await a.wait(60)
  await a.set({ out: false })
  await a.wait(260)
}

// Wide: where the admin panel sits in the full view (closure.css), for the push-in.
const ADMIN = { x: 302, y: 24, width: 356, height: 360 }

/** One part of the business: a caption and the product's own surface. `hit` is the moment the closure reaches it. */
function Rep({ label, kind, hit, show, children }: { label: string; kind: string; hit?: boolean; show?: boolean; children: ReactNode }) {
  return (
    <div className={`gc-rep gc-rep--${kind}`} data-hit={hit || undefined} data-in={show || undefined}>
      <div className="gc-rep__in">
        <div className="gc-cap">{label}</div>
        {children}
      </div>
    </div>
  )
}

const Note = ({ tone, icon, children, hide }: { tone: 'amber' | 'red'; icon: ReactNode; children: ReactNode; hide?: boolean }) => (
  <div className={`gc-note gc-note--${tone}`} data-hide={hide || undefined}>{icon}<div>{children}</div></div>
)

function Admin({ s }: { s: S }) {
  const ready = s.typed === STORE.length
  return (
    <div className="gc-panel gc-admin" data-target="admin">
      <div className="gc-bar">
        <b>{STORE}</b><ChevronsUpDown size={14} />
        <span className={`gl-badge ${s.closed ? 'gl-badge--red' : 'gl-badge--gray'}`}><Roll variant="fade">{s.closed ? 'Closed' : 'Store open'}</Roll></span>
      </div>
      <div className="gc-page">
        <div className="gc-title">Pauses &amp; closures</div>
        <div className="gc-open" data-hide={s.closed || undefined}>
          <div>
            <div className="gc-h2">Taking orders on every method</div>
            <div className="gc-purpose">Pause a method for weather or capacity, or start a legal closure when the law requires the store to stop selling.</div>
          </div>
          <div className="gc-btns">
            <span className="gl-btn">Pause methods</span>
            <span className="gl-btn gc-danger" data-press={s.press === 'start' || undefined}>Start a legal closure</span>
          </div>
        </div>
        <div className="gc-closed" data-hide={!s.closed || undefined}>
          <Note tone="red" icon={<Lock size={16} />}>
            <b>Closed by a legal closure. No one can order from {STORE}.</b>
            <span>Reason: Regulator’s notice, received Dec 1</span>
            <span>Shoppers see: “{NOTICE}”</span>
            <span>Started by Dana Ortiz.</span>
            <span>Approvals to reopen: 0 of 2</span>
          </Note>
        </div>
      </div>
      <div className="gc-scrim" data-on={s.dialog || undefined} />
      <div className="gc-dialog" data-on={s.dialog || undefined}>
        <div className="gc-dialog__t">Close {STORE}?</div>
        <div className="gc-dialog__d">Ordering stops for every method, all stock holds are released, open carts must be checked again, and open orders are flagged for review. Reopening needs two approvals. This applies to <b>{STORE}</b>.</div>
        <div className="gc-label">Type <b>{STORE}</b> to confirm</div>
        <div className="gc-input" data-focus={s.dialog || undefined}>{STORE.slice(0, s.typed)}<i key={s.typed} /></div>
        <div className="gc-dialog__f">
          <span className="gl-btn gc-cancel">Cancel</span>
          <span className={`gl-btn gc-confirm${ready ? '' : ' gl-btn--off'}`} data-press={s.press === 'close' || undefined}>Close</span>
        </div>
      </div>
      <div className="gc-toast" data-on={s.toast || undefined}>
        <span>Store closed. {COUNTS.releasedReservations} stock holds released, {COUNTS.flaggedOrders} open orders flagged.</span><X size={14} />
      </div>
    </div>
  )
}

function Storefront({ closed }: { closed: boolean }) {
  return (
    <div className="gc-panel gc-shop" data-crop>
      <div className="gc-shop__head">
        <div className="gc-shop__row"><b>{STORE}</b><span>Cart (2)</span></div>
        <div className="gc-sign">
          <b><Roll>{closed ? 'CLOSED' : 'OPEN'}</Roll></b><span>·</span>
          <Swap at={closed ? 1 : 0}>{[<span key="o">Order by 8:00 PM for today</span>, <span key="c">Ordering is closed right now.</span>]}</Swap>
        </div>
      </div>
      <div className="gc-fold" data-open={closed || undefined}>
        <div><Note tone="amber" icon={<Info size={16} />}>Ordering is closed right now. You can still browse. {NOTICE}</Note></div>
      </div>
      <div className="gc-shop__body">
        <div className="gc-h1">{STORE}</div>
        <Swap at={closed ? 1 : 0} className="gc-sub">{[<span key="o">Order for pickup, local delivery.</span>, <span key="c">Ordering is not available right now.</span>]}</Swap>
        <div className="gc-tiles">
          <div className="gc-tile"><i /><b>Coastal Haze Flower</b><span>$42.00</span></div>
          <div className="gc-tile"><i /><b>Strawberry Gummies</b><span>$24.00</span></div>
        </div>
      </div>
    </div>
  )
}

function Cart({ closed }: { closed: boolean }) {
  return (
    <div className="gc-panel gc-cart">
      <div className="gc-cart__t">Order summary</div>
      <div className="gc-kv"><span>Coastal Haze Flower</span><span>$42.00</span></div>
      <div className="gc-kv"><span>Strawberry Gummies</span><span>$24.00</span></div>
      <div className="gc-act">
        <span className="gl-btn gc-checkout" data-hide={closed || undefined}>Check out</span>
        <Note tone="amber" icon={<Info size={16} />} hide={!closed}>Ordering is paused right now. Your cart is saved.</Note>
      </div>
    </div>
  )
}

function Order({ flagged }: { flagged: boolean }) {
  return (
    <div className="gc-panel gc-order">
      <div className="gc-order__who">
        <span className="gc-mode"><Store size={24} strokeWidth={1.7} /></span>
        <div><b>Maya R.</b><span>Store pickup</span></div>
        <Ellipsis size={16} className="gc-dots" />
      </div>
      <div className="gc-order__sum"><span><b>GL-1042</b> · 1 item</span><span>$42.00</span></div>
      <div className="gc-order__do">
        <div className="gc-signal">
          <div data-hide={flagged || undefined}><Clock size={16} /><span>Needs review</span><span className="gl-badge gl-badge--gray gc-hold"><Clock size={12} />20 h 0 min</span></div>
          <div className="gc-signal__red" data-hide={!flagged || undefined}><TriangleAlert size={16} /><span>Flagged by closure</span></div>
        </div>
        <span className="gc-accept" data-loud={flagged || undefined}>Accept…</span>
        <span className="gc-age">Ordered <i>4 min ago</i></span>
      </div>
    </div>
  )
}

function Stock({ released }: { released: boolean }) {
  return (
    <div className="gc-panel gc-stock">
      <div className="gc-stock__h"><span>Product</span><span>On hand</span><span>Available</span></div>
      {STOCK.map((r) => (
        <div key={r.title} className="gc-stock__r">
          <b>{r.title}</b>
          <span>{r.onHand}</span>
          <span><b><Count value={released ? r.onHand : r.onHand - r.reserved} duration={600} /></b></span>
          <div className="gc-stock__more">
            <span>{r.variant}</span>
            {r.reserved > 0 && <div className="gc-fold" data-open={!released || undefined}><div><span>{r.reserved} reserved · 0 unavailable</span></div></div>}
          </div>
        </div>
      ))}
    </div>
  )
}

function Audit({ rows }: { rows: number }) {
  return (
    <div className="gc-panel gc-audit">
      <div className="gc-audit__op"><code>regulatory_close</code><span className="gl-badge gl-badge--gray">allow</span></div>
      <div className="gc-audit__by"><code>service_interruption</code> · Dana Ortiz · 1:04 PM</div>
      <div className="gc-audit__meta">
        {Object.entries(COUNTS).map(([k, v], i) => (
          <div key={k} className="gc-audit__kv" data-on={rows > i || undefined}><code>{k}</code><span>{v}</span></div>
        ))}
      </div>
    </div>
  )
}

const LABEL =
  'Green Loom, sample data. A store that is taking orders. An operator starts a legal closure and types the store’s name, Tidewater Hemp, to confirm. The store’s status changes to Closed, and the same decision reaches the rest of the business: the storefront says ordering is closed and shoppers can still browse; the shopper’s cart is saved but cannot check out; three stock holds are released and available stock rises while on-hand stock stays the same; open orders are flagged by the closure, not cancelled; and one audit event records the counts. Reopening needs two approvals.'

export default function GlClosure() {
  return (
    <div role="img" aria-label={LABEL}>
      <Stage<S> width={960} height={620} compact={{ below: 640, width: 358, height: 770 }} initial={initial} poster={poster} script={script} seen={0.6} accent="#0f6b45" className="gl gc">
        {(s, _rect, layout: Layout) => {
          const compact = layout === 'compact'
          return (
            <Camera focus={!compact && s.focus ? ADMIN : null} pad={24} duration={1300}>
              <div className="gc-scene" data-layout={layout} data-wide={s.wide || undefined} data-out={s.out || undefined}>
                <div className="gc-col gc-col--shop">
                  <Rep label="Storefront" kind="shop" hit={s.reached >= 1}><Storefront closed={s.reached >= 1} /></Rep>
                  <Rep label="A shopper’s cart" kind="cart" hit={s.reached >= 2}><Cart closed={s.reached >= 2} /></Rep>
                </div>
                <div className="gc-col gc-col--admin">
                  <Admin s={s} />
                  <Rep label="Audit event" kind="audit" show={s.reached >= 5}><Audit rows={s.rows} /></Rep>
                </div>
                <div className="gc-col gc-col--ops">
                  <Rep label="Order board" kind="order" hit={s.reached >= 4}><Order flagged={s.reached >= 4} /></Rep>
                  <Rep label="Inventory" kind="stock" hit={s.reached >= 3}><Stock released={s.reached >= 3} /></Rep>
                </div>
              </div>
            </Camera>
          )
        }}
      </Stage>
    </div>
  )
}
