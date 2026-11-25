import { Bar, Stage, Text, type Act } from '../../../kit'
import { TileHat } from '../many-hats/tile'

// Decision: a critic who doesn't deliver. Allie's challenge pins itself to the
// plan as a citable note that stays on record.
type S = { card: number; pinned: boolean; out: boolean }
const initial: S = { card: 0, pinned: false, out: false }
const poster: S = { card: 2, pinned: true, out: false }

async function script(a: Act<S>) {
  await a.wait(900)
  a.put({ card: 1 })
  await a.wait(2000)
  a.put({ card: 2 })
  await a.wait(500)
  a.put({ pinned: true })
  a.mark('payoff')
  await a.wait(3600)
  a.put({ out: true })
  await a.wait(420)
  a.snap({ card: 0, pinned: false })
  await a.wait(60)
  a.put({ out: false })
  await a.wait(300)
}

export default function Critic() {
  return (
    <Stage width={340} height={300} compact={{ below: 400, width: 342, height: 300 }} initial={initial} poster={poster} script={script} play="loop" accent="#2747d6" className="mt">
      {(s) => (
        <>
          <div className="mt-fade" data-out={s.out || undefined}><div className="mt-plan mt-ease" style={{ top: 70, boxShadow: '0 8px 28px rgba(0,0,0,.35)', transform: s.card === 2 ? 'none' : 'translateY(36px)' }}>
            <div className="mt-row" data-hit={s.pinned || undefined}><span className="mt-row__t">Waitlist incentives</span></div>
            <div className="mt-fade" data-out={s.out || undefined}><div className="mt-note" data-on={s.pinned || undefined}>Objection #2 · kept on record</div></div>
            <div className="mt-row"><Bar w={64} h={8} r={4} tone={2} /></div>
            <div className="mt-row"><Bar w={96} h={8} r={4} tone={2} /></div>
          </div></div>
          <div className="mt-fade" data-out={s.out || undefined}>
            <TileHat who="allie" size={40} style={{ position: 'absolute', left: 20, top: 26, boxShadow: '0 0 0 2px #15161a' }} />
            <div className="mt-card mt-ease" style={{ left: 72, right: 20, top: 24, boxShadow: '0 6px 22px rgba(0,0,0,.35)', zIndex: 2, opacity: s.card === 0 ? 0 : 1, transform: s.card === 0 ? 'translateY(-10px)' : 'none' }}>
              <Text className="mt-quote" style={{ whiteSpace: 'normal', fontSize: 13 }}>Waitlist incentives exceed the core pickup need.</Text>
            </div>
          </div>
        </>
      )}
    </Stage>
  )
}
