import { Button, Check, Stage, type Act } from '../../../kit'
import { TileHat } from '../many-hats/tile'
import './holds.css'

// The Library Holds disagreement, cropped to the decision (deck slide "practice").
// The proposed scope, an independent critic's objection pinned to two items,
// the two items struck, then the person approves and the reason stays on record.
// No surrounding app: the scope, the objection and the approval share one frame.
// Plays once and holds the record.

const SCOPE = ['Place hold', 'Ready notice', 'Pickup window', 'Branch transfers', 'Waitlist incentives', 'Notification preferences']

type S = { critic: boolean; struck: number; ask: boolean; picked: boolean; rec: boolean }
const initial: S = { critic: false, struck: 0, ask: false, picked: false, rec: false }
const poster: S = { critic: true, struck: 3, ask: true, picked: true, rec: true }

async function script(a: Act<S>) {
  await a.wait(800)
  a.mark('objection')
  a.put({ critic: true })
  await a.wait(800)
  a.mark('strike')
  await a.stagger([1, 2, 3], async (n) => a.put({ struck: n }), 260)
  await a.wait(440)
  a.mark('ask')
  a.put({ ask: true })
  await a.click({ at: 'approve', x: 0.5, y: 0.6 })
  a.put({ picked: true })
  await a.wait(300)
  a.mark('record')
  a.put({ rec: true })
}

export default function MhHolds() {
  return (
    <Stage<S> width={960} height={480} compact={{ below: 600, width: 358, height: 540 }} initial={initial} poster={poster} script={script} play="once" accent="#2747d6" cursor={{ at: { wide: { x: 800, y: 440 }, compact: { x: 300, y: 520 } } }} className="mhh">
      {(s) => (
        <>
          <section className="mhh-scope">
            <header><b>Library Holds</b><span>Proposed MVP</span></header>
            {SCOPE.map((t, i) => {
              const disputed = i >= 3
              return (
                <div key={t} className="mhh-item" data-struck={disputed && s.struck > i - 3 ? '' : undefined}>
                  <span className="mhh-item__t">{t}</span>
                  {disputed && <span className="mhh-mark" data-on={s.critic || undefined}><TileHat who="allie" size={26} /></span>}
                </div>
              )
            })}
          </section>
          <div className="mhh-side">
            <article className="mhh-card mhh-in" data-on={s.critic || undefined}>
              <div className="mhh-who"><TileHat who="allie" size={36} /><span>Allie · <i>Product critic</i></span></div>
              <p className="mhh-quote">Transfers, incentives and a preference center exceed the core need: knowing when a book is ready, and when to pick it up.</p>
            </article>
            <article className="mhh-card mhh-ask mhh-in" data-on={s.ask || undefined}>
              <div className="mhh-ask__row">
                <div>
                  <div className="mhh-who mhh-who--plain"><span>Liza · <i>for you</i></span></div>
                  <p className="mhh-quote">Accept the smaller scope?</p>
                </div>
                <span className="mhh-btns">
                  <Button variant="primary" size="large" data-target="approve" data-cursor="pointer" icon={s.picked ? <Check on size={16} /> : undefined}>{s.picked ? 'Approved' : 'Approve'}</Button>
                  <span className="mhh-revise" data-off={s.picked || undefined}><Button size="large">Revise</Button></span>
                </span>
              </div>
              <div className="mhh-rec" data-on={s.rec || undefined}>
                <Check on size={18} />
                <span><b>Approved by you.</b> <span className="mhh-rec__long">Reason kept: exceeds the core pickup need · cites Allie</span><span className="mhh-rec__short">Reason kept · cites Allie</span></span>
              </div>
            </article>
          </div>
        </>
      )}
    </Stage>
  )
}
