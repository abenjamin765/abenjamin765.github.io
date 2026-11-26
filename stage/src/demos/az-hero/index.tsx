import { Stage, type Act } from '../../../kit'
import { ACCENT, Seg, WALL } from './shared'
import sofa from './img/sofa.jpg'
import './hero.css'

// A desktop mail client holding the shipped email. Before: the old wall of
// text. After: the redesign builds top-down in the same column, then the
// column scrolls and four chips in the margin name the decisions. Clicking
// Before is the reset.

type S = { view: 0 | 1; n: number; scroll: number; chips: number }
const initial: S = { view: 0, n: 0, scroll: 0, chips: 0 }

// Section tops inside the email column at scroll 0, the scroll stops, and the
// chip docks, per layout. Measured from the rendered DOM.
const L = {
  wide: { T: [233, 495, 607, 728], stops: [147, 409, 521, 631], max: 631, dock: [30, 88, 146, 204], off: 24 },
  compact: { T: [267, 685, 870, 1037], stops: [153, 571, 756, 960], max: 1125, dock: [0, 0, 0, 0], off: 24 },
}
const CHIPS = ['Explain the event', 'Set expectations', 'Covered: first claim', 'Prevent the next one']
const BULLETS = [
  'Respond to customer messages within 24 hours',
  'Approve customer return requests within 48 hours, when appropriate',
  'Refund customers proactively, when appropriate',
  'Confirm shipments within 48 hours, and provide valid tracking information',
  'Promptly cancel any out-of-stock orders',
  'Ensure products match the website description',
]

async function script(a: Act<S>) {
  const wide = a.layout === 'wide'
  const g = L[wide ? 'wide' : 'compact']
  const toggle = { at: 'tgl-', x: 0.85, y: 0.85 }
  await a.wait(2500)
  await a.click({ at: 'tgl-new', x: toggle.x, y: toggle.y })
  await a.set({ view: 1 })
  await a.wait(180)
  for (let i = 1; i <= 5; i++) { await a.set({ n: i }); await a.wait(120) }
  await a.move(wide ? { x: 912, y: 330 } : { x: 330, y: 300 }, { duration: 600 })
  await a.wait(700)
  for (let i = 0; i < 4; i++) {
    await a.set({ scroll: Math.min(g.stops[i], g.max) })
    await a.wait(650)
    await a.set({ chips: i + 1 })
    await a.wait(i === 3 ? 1900 : 900)
  }
  await a.click({ at: 'tgl-old', x: toggle.x, y: toggle.y })
  await a.set({ view: 0, n: 0, chips: 0, scroll: 0 })
  await a.wait(1100)
  await a.move(wide ? { x: 640, y: 330 } : { x: 280, y: 300 }, { duration: 500 })
}

function Tag({ i, on }: { i: number; on: boolean }) {
  return <div className="em-tag" data-on={on || undefined}><span>{CHIPS[i]}</span></div>
}

export default function AzHero() {
  return (
    <Stage<S> width={960} height={480} compact={{ below: 640, width: 358, height: 470 }} initial={initial} poster={{ view: 1, n: 5, scroll: typeof window !== 'undefined' && window.innerWidth < 640 ? 756 : 321, chips: 3 }} script={script} accent={ACCENT} cursor={{ at: { wide: { x: 640, y: 330 }, compact: { x: 280, y: 300 } } }} className="azh">
      {(s, _r, layout) => {
        const c = layout === 'compact'
        const g = L[c ? 'compact' : 'wide']
        const sc = Math.min(s.scroll, g.max)
        const built = (i: number) => (s.view === 1 && s.n >= i) || undefined
        return (
          <div className="mx-win" data-layout={layout} style={{ width: c ? 358 : 960, height: c ? 470 : 480 }}>
            <div className="mx-rail">
              <div className="mx-dots"><i /><i /><i /></div>
              <div className="mx-nav">Inbox <span>3</span></div>
              <div className="mx-msg" data-cur><b>Marketplace</b>New A-to-z claim</div>
              <div className="mx-msg"><b>Seller Support</b>Case resolved</div>
              <div className="mx-msg"><b>Payments</b>Funds sent</div>
            </div>
            <div className="mx-pane">
              <div className="mx-head">
                <div className="mx-subj">New A-to-z claim for order 111-111111-111111</div>
                <div className="mx-from">{c ? 'Amazon Marketplace' : 'Amazon Marketplace <seller-notification@marketplace.example>'}</div>
                <div className="mx-tgl"><Seg labels={['Before', 'After']} on={s.view} targets={['tgl-old', 'tgl-new']} widths={[72, 64]} /></div>
              </div>
              <div className="mx-vp">
                <div className="mx-scroll" style={{ transform: `translateY(${-sc}px)` }}>
                  <div className="mx-col em">
                    <div className="mx-new" data-off={s.view === 0 || undefined}>
                      <div className="em-top em-g" data-on={built(1)}>
                        <div className="em-logo">
                          <span className="em-a">amazon</span>
                          <svg className="em-smile" width="62" height="12" viewBox="0 0 62 12" aria-hidden="true"><path d="M3 3 Q30 17 58 2" fill="none" stroke="#f90" strokeWidth="3" strokeLinecap="round" /></svg>
                          <span className="em-m">marketplace</span>
                        </div>
                        <div className="em-date">13 October 2017</div>
                      </div>
                      <div className="em-band em-g" data-on={built(2)}>New A-to-z claim for <u>order ID 111-111111-111111</u></div>
                      <div className="em-pad em-g" data-on={built(3)}>
                        <div className="em-hello">Hello Jerry Smith,</div>
                        <p className="em-intro">The customer, Karry Markman has created an A-to-z claim for <u>order ID 111-111111-111111</u>.</p>
                      </div>
                      <div className="em-pad em-g" data-on={built(4)} data-sec="0">
                        {c && <Tag i={0} on={s.chips >= 1} />}
                        <div className="em-card">
                          <div className="em-card-h">
                            <div><div className="em-claim">Claim: Item not as described</div><div>Amount: $378.98</div></div>
                            <div className="em-btn">View claim</div>
                          </div>
                          <div className="em-prod">
                            <img className="em-thumb" src={sofa} alt="" width="56" height="56" />
                            <div>
                              <div>Divano Roma Furniture - Mid Century Modern…</div>
                              <div><b>Estimated delivery date:</b> 12/07/2017 - 12/11/2017</div>
                              <span className="em-ok">Delivered on time</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="em-pad em-g" data-on={built(5)}>
                        <section><h4 data-sec="0b">What is an A-to-z claim?</h4>
                        <p>Customers can create an A-to-z claim for orders that aren’t delivered or not as described when you don’t respond to their message within 24 hours.</p></section>
                        {c && <Tag i={1} on={s.chips >= 2} />}
                        <section><h4 data-sec="1">What happens now?</h4>
                        <p>This claim will count towards your account’s Order Defect Rate (ODR). You need to keep your ODR below 1% to continue selling on Amazon. Orders with A-to-z claims are refunded to the customer from your account.</p></section>
                        {c && <Tag i={2} on={s.chips >= 3} />}
                        <div className="em-imp" data-sec="2"><b>Important:</b> Because this is your first claim, Amazon will refund the customer’s order for $24.98. Future claims will be refunded from your account.</div>
                        {c && <Tag i={3} on={s.chips >= 4} />}
                        <section><h4 data-sec="3">How can I avoid more A-to-z claims?</h4>
                        <p>To avoid future claims, improve your ODR, and reduce potential disruptions to your selling privileges, we recommend you follow these best practices:</p>
                        <ul>{BULLETS.map((b) => <li key={b}>{b}</li>)}</ul></section>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mx-old" data-off={s.view === 1 || undefined}>
                  <div className="mx-old-in">
                    <b>Seller Central notification</b>
                    {WALL.join('\n\n')}
                  </div>
                </div>
                {!c && CHIPS.map((t, i) => {
                  const aligned = g.off + g.T[i] - sc - 10
                  const dock = g.dock[i]
                  const y = Math.max(aligned, dock)
                  return <div key={t} className="mx-chip" data-on={s.chips > i || undefined} data-dock={aligned < dock || undefined} style={{ transform: `translateY(${y}px)` }}>{t}</div>
                })}
              </div>
            </div>
          </div>
        )
      }}
    </Stage>
  )
}
