import { Stage, type Act } from '../../../kit'
import { ACCENT, Check, Seg, WALL } from './shared'

// Seller notification, one email. It opens as the old wall of text, then the
// reader switches to the redesign and the same body restructures in place:
// What happened, What happens next, What's covered, How to prevent the next
// one, in the order the redesign prioritized. Switching back is the reset.

type S = { view: 0 | 1; n: number }
const initial: S = { view: 0, n: 0 }

async function script(a: Act<S>) {
  await a.wait(1700)
  await a.click({ at: 'tgl-new', x: 0.9, y: 0.85 })
  await a.set({ view: 1 })
  await a.wait(200)
  for (let i = 1; i <= 4; i++) {
    await a.set({ n: i })
    await a.wait(i === 2 ? 900 : 750)
  }
  await a.move(a.layout === 'wide' ? { x: 820, y: 400 } : { x: 300, y: 420 }, { duration: 600 })
  await a.wait(2600)
  await a.click({ at: 'tgl-old', x: 0.9, y: 0.85 })
  await a.set({ view: 0, n: 0 })
  await a.move(a.layout === 'wide' ? { x: 700, y: 300 } : { x: 280, y: 300 }, { duration: 500 })
  await a.wait(500)
}

export default function AzHero() {
  return (
    <Stage<S> width={960} height={480} compact={{ below: 640, width: 358, height: 470 }} initial={initial} poster={{ view: 1, n: 4 }} script={script} accent={ACCENT} cursor={{ at: { wide: { x: 700, y: 300 }, compact: { x: 280, y: 300 } } }} className="az">
      {(s, _r, layout) => {
        const c = layout === 'compact'
        const on = (i: number) => (s.n >= i && s.view === 1) || undefined
        const geo = c ? { left: 0, top: 0, width: 358, height: 500 } : { left: 0, top: 22, width: 960, height: 520 }
        return (
          <div className="az-win" data-layout={layout} style={geo}>
            <div className="az-bar">
              {!c && <span>Inbox · Seller notifications</span>}
              <Seg labels={['Original', 'Redesigned']} on={s.view} targets={['tgl-old', 'tgl-new']} widths={c ? [96, 118] : [90, 116]} />
            </div>
            <div className="az-head">
              <div className="az-from"><b>Seller notification</b> · Nov 18</div>
              <div className="az-subj">Your first A-to-z Guarantee claim</div>
            </div>
            <div className="az-body" style={{ height: c ? 358 : 326 }}>
              <div className="az-wall" data-off={s.view === 1 || undefined}>
                <div className="az-wall-in">{WALL.join('\n\n')}</div>
              </div>
              <div className="az-grid" data-off={s.view === 0 || undefined}>
                <section className="az-sec" data-on={on(1)} style={{ height: c ? undefined : 152 }}>
                  <div className="az-h"><span className="az-n">1</span>What happened</div>
                  <p className="az-p">{c ? 'A customer was refunded $32.40. View claim details.' : 'A customer was refunded $32.40 for order 114-2096341.'}</p>
                  {!c && <span className="az-link">View claim details</span>}
                </section>
                <section className="az-sec" data-on={on(2)} style={{ height: c ? undefined : 152 }}>
                  <div className="az-h"><span className="az-n">2</span>What happens next</div>
                  <div className="az-tl">
                    <div><b>Nov 18</b>{c ? 'Refunded' : 'Refund issued'}</div>
                    <div><b>Nov 20</b>{c ? 'Reviewed' : 'Coverage review'}</div>
                    <div><b>Dec 2</b>{c ? 'Updated' : 'Account updated'}</div>
                  </div>
                </section>
                <section className="az-sec" data-on={on(3)}>
                  <div className="az-h"><span className="az-n">3</span>What&rsquo;s covered{c && <span className="az-chip"><Check size={16} strokeWidth={3} />Covered</span>}</div>
                  <p className="az-p">First claims under $50 are covered. Limits depend on the circumstances.</p>
                  {!c && <span className="az-chip"><Check size={16} strokeWidth={3} />Covered · $32.40</span>}
                </section>
                <section className="az-sec" data-on={on(4)}>
                  <div className="az-h"><span className="az-n">4</span>How to prevent the next one</div>
                  {c ? (
                    <p className="az-p">Reply promptly, cancel out-of-stock orders, keep listings accurate.</p>
                  ) : (
                    <ul className="az-ul">
                      <li><Check size={16} strokeWidth={3} />Respond to buyers promptly</li>
                      <li><Check size={16} strokeWidth={3} />Cancel out-of-stock orders</li>
                      <li><Check size={16} strokeWidth={3} />Keep product descriptions accurate</li>
                    </ul>
                  )}
                </section>
              </div>
            </div>
          </div>
        )
      }}
    </Stage>
  )
}
