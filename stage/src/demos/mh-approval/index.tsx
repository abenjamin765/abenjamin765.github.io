import { Button, Check, Roll, Stage, type Act } from '../../../kit'
import { TileHat } from '../many-hats/tile'

// Decision: agreement isn't approval. Three agents agree; the status stays
// "Awaiting you" until You press Approve.
type S = { agreed: number; picked: boolean; out: boolean }
const initial: S = { agreed: 0, picked: false, out: false }
const poster: S = { agreed: 3, picked: true, out: false }
const WHO = [['liza', 'Liza'], ['luke', 'Luke'], ['charlie', 'Charlie']] as const

async function script(a: Act<S>) {
  await a.wait(900)
  a.put({ agreed: 1 })
  await a.wait(450)
  a.put({ agreed: 2 })
  await a.wait(450)
  a.put({ agreed: 3 })
  await a.wait(1600)
  a.mark('approve')
  await a.click({ at: 'approve', x: 0.8, y: 0.75 })
  a.put({ picked: true })
  a.mark('payoff')
  await a.move({ wide: { x: 300, y: 130 }, compact: { x: 300, y: 130 } })
  await a.wait(2600)
  a.put({ out: true })
  await a.wait(420)
  a.snap({ agreed: 0, picked: false })
  await a.wait(60)
  a.put({ out: false })
  await a.wait(300)
}

export default function Approval() {
  return (
    <Stage width={340} height={300} compact={{ below: 400, width: 342, height: 300 }} initial={initial} poster={poster} script={script} play="loop" accent="#2747d6" cursor={{ at: { wide: { x: 300, y: 130 }, compact: { x: 300, y: 130 } } }} className="mt">
      {(s) => (
        <div className="mt-fade" data-out={s.out || undefined}>
          <div className="mt-abs" style={{ left: 20, right: 20, top: 24, display: 'grid', gap: 2 }}>
            {WHO.map(([w, n], i) => (
              <div key={w} className="mt-who" data-on={s.agreed > i || undefined}>
                <TileHat who={w} size={28} />
                {n}
                <span className="mt-agree"><Check on={s.agreed > i} size={16} />Agree</span>
              </div>
            ))}
          </div>
          <div className="mt-card" style={{ left: 20, right: 20, top: 160, height: 220, padding: 16, borderRadius: 16, boxShadow: 'inset 0 0 0 1px var(--ss-line), 0 8px 24px rgba(25,24,19,.08)', display: 'grid', alignContent: 'start', gap: 14 }}>
            <div className="mt-status"><span className="mt-dot" data-ok={s.picked || undefined} /><Roll>{s.picked ? 'Approved by you' : 'Awaiting you'}</Roll></div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button variant="primary" size="large" data-target="approve" data-cursor="pointer" icon={s.picked ? <Check on size={14} /> : undefined}>{s.picked ? 'Approved' : 'Approve'}</Button>
            </div>
          </div>
        </div>
      )}
    </Stage>
  )
}
