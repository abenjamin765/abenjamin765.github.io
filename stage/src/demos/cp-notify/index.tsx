import { Stage, type Act } from '../../../kit'
import { ACCENT, HD } from '../cp-hero/shared'
import '../cp-hero/tiles.css'

// "Answer every check-in": one notification, three states. The card holds its
// box; only its words change, and the row that names the state lights up.
type S = { i: number }
const MSG = [
  { t: 'Thanks for checking in.', b: 'We’ll be out in 10 min with your order.' },
  { t: 'Something went wrong.', b: 'Call the store to check in.' },
  { t: 'Thanks for checking in.', b: 'Your order will be out soon!' },
]
const NAMES = ['Arrival acknowledged', 'Check-in failed', 'Order coming out']

async function script(a: Act<S>) {
  await a.wait(2000)
  await a.set({ i: 1 })
  await a.wait(1900)
  await a.set({ i: 2 })
  await a.wait(1900)
  await a.set({ i: 0 })
  await a.wait(400)
}

export default function CpNotify() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 480, width: 342, height: 300 }} initial={{ i: 0 }} poster={{ i: 0 }} script={script} accent={ACCENT} className="pm cp cpn">
      {(s) => (
        <>
          <div className="cpn-card">
            <img src={HD} alt="" />
            <div className="cpn-text">
              <div className="cpn-head">The Home Depot<span>now</span></div>
              {MSG.map((m, k) => (
                <span key={k} className="cpn-msg" data-on={s.i === k || undefined}><b>{m.t}</b>{m.b}</span>
              ))}
            </div>
          </div>
          <div className="cpn-list">
            {NAMES.map((n, k) => (
              <div key={n} className="cpn-row" data-on={s.i === k || undefined}><i />{n}</div>
            ))}
          </div>
        </>
      )}
    </Stage>
  )
}
