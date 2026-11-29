import { Stage, Text, type Act } from '../../../kit'
import { TileHat } from '../many-hats/tile'
import './critic.css'

// Decision: a critic who doesn't deliver. The plan sits on top; Allie's
// objection arrives below it; the item she questioned is cut, and the cut
// stays on record.
type S = { said: boolean; cut: boolean; out: boolean }
const initial: S = { said: false, cut: false, out: false }
const poster: S = { said: true, cut: true, out: false }

async function script(a: Act<S>) {
  await a.wait(900)
  a.put({ said: true })
  await a.wait(1400)
  a.put({ cut: true })
  a.mark('payoff')
  await a.wait(2600)
  a.put({ out: true })
  await a.wait(180)
  a.snap({ said: false, cut: false })
  await a.wait(60)
  a.put({ out: false })
  await a.wait(400)
}

export default function Critic() {
  return (
    <Stage width={340} height={300} compact={{ below: 400, width: 342, height: 300 }} initial={initial} poster={poster} script={script} play="loop" accent="#2747d6" className="mt mc">
      {(s) => (
        <div className="mt-fade" data-out={s.out || undefined}>
          <div className="mt-plan mc-plan">
            <div className="mt-plan__head"><b>Library Holds</b><span>Proposed MVP</span></div>
            <div className="mt-row"><span className="mt-row__t">Ready notice</span></div>
            <div className="mt-row" data-hit={s.cut || undefined}><span className="mt-row__t">Waitlist incentives</span><span className="mc-rec" data-on={s.cut || undefined}>Cut · on record</span></div>
            <div className="mt-row"><span className="mt-row__t">Branch transfers</span></div>
          </div>
          <div className="mc-said mt-ease" data-on={s.said || undefined}>
            <TileHat who="allie" size={36} style={{ position: 'absolute', left: 0, top: 6, boxShadow: '0 0 0 2px #15161a' }} />
            <div className="mt-card mc-card">
              <span className="mt-card__kicker">Allie · Product critic</span>
              <Text className="mt-quote" style={{ whiteSpace: 'normal', fontSize: 14 }}>Waitlist incentives exceed the core pickup need.</Text>
            </div>
          </div>
        </div>
      )}
    </Stage>
  )
}
