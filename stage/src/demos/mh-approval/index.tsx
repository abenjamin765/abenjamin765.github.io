import { Button, Check, Roll, Stage, type Act } from '../../../kit'
import { TileHat } from '../many-hats/tile'

// Decision: agreement isn't approval. Three agents agree; the status stays
// "Awaiting you" until You press Approve.
type S = { agreed: number; picked: boolean; out: boolean }
const initial: S = { agreed: 0, picked: false, out: false }
const poster: S = { agreed: 3, picked: true, out: false }
const WHO = [['liza', 'Liza'], ['luke', 'Luke'], ['charlie', 'Charlie']] as const

async function script(a: Act<S>) {
  await a.wait(700)
  a.put({ agreed: 1 })
  await a.wait(380)
  a.put({ agreed: 2 })
  await a.wait(380)
  a.put({ agreed: 3 })
  await a.wait(1100)
  a.mark('approve')
  await a.click({ at: 'approve', x: 0.8, y: 0.75 })
  a.put({ picked: true })
  a.mark('payoff')
  await a.move({ wide: { x: 290, y: 280 }, compact: { x: 290, y: 280 } })
  await a.wait(2000)
  a.put({ out: true })
  await a.wait(400)
  // reset fully hidden, and let the status roll settle before fading back in
  a.snap({ agreed: 0, picked: false })
  await a.wait(500)
  a.put({ out: false })
  await a.wait(300)
}

export default function Approval() {
  return (
    <Stage width={340} height={300} compact={{ below: 400, width: 342, height: 300 }} initial={initial} poster={poster} script={script} play="loop" accent="#2747d6" cursor={{ at: { wide: { x: 290, y: 280 }, compact: { x: 290, y: 280 } } }} className="mt">
      {(s) => (
        <div className="mt-fade" data-out={s.out || undefined}>
          <div className="mt-sheet" style={{ left: 18, right: 18, top: 20, height: 330, padding: 12 }}>
            {WHO.map(([w, n], i) => (
              <div key={w} className="mt-who" data-on={s.agreed > i || undefined}>
                <TileHat who={w} size={32} />
                {n}
                <span className="mt-agree"><Check on={s.agreed > i} size={18} />Agree</span>
              </div>
            ))}
            <div className="mt-hr" style={{ margin: '8px 0 14px' }} />
            <div className="mt-status" style={{ paddingLeft: 6 }}><span className="mt-dot" data-ok={s.picked || undefined} /><Roll>{s.picked ? 'Approved by you' : 'Awaiting you'}</Roll></div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 14 }}>
              <Button variant="primary" size="large" data-target="approve" data-cursor="pointer" icon={s.picked ? <Check on size={14} /> : undefined}>{s.picked ? 'Approved' : 'Approve'}</Button>
            </div>
          </div>
        </div>
      )}
    </Stage>
  )
}
