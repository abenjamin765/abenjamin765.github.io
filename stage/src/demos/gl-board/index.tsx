import { Stage, type Act } from '../../../kit'
import { ACCENT } from '../gl-hero/shared'
import './tile.css'

// Decision: a board that answers "what next?". One order card stays put; the lane
// strip shows where it is, the badge says its state, and the single button is the
// next action. Each press moves the order one lane. Hand off restarts with a new order.
const LANES = ['On hold', 'In queue', 'Packing', 'Dispatched']
const STEPS = [
  { badge: 'Hold expires in 5 min', tone: 'amber', next: 'Accept…' },
  { badge: 'Oldest first', tone: 'gray', next: 'Start packing' },
  { badge: 'Packing', tone: 'blue', next: 'Mark ready' },
  { badge: 'Ready for pickup', tone: 'jade', next: 'Hand off…' },
] as const
const COUNTS = [[2, 1, 1, 0], [1, 2, 1, 0], [1, 1, 2, 0], [1, 1, 2, 0]]
type S = { step: number; order: number; out: boolean }
const initial: S = { step: 0, order: 0, out: false }
const ORDERS = [
  { id: 'TW-94CF0B', total: '$90.00', items: 'Pickup · 5 items', lines: 'Coastal Haze Flower, Midnight Berry Gummies, +3 more' },
  { id: 'TW-3DFF63', total: '$36.00', items: 'Pickup · 2 items', lines: 'Sunset Pre-Rolls, Strawberry Gummies' },
]

async function script(a: Act<S>) {
  await a.wait(900)
  for (let i = 0; i < 3; i++) {
    await a.click({ at: 'next' })
    await a.set({ step: i + 1 })
    await a.wait(1300)
  }
  // Caused reset: hand off sends the order out, the next one arrives on hold.
  await a.click({ at: 'next' })
  await a.set({ out: true })
  await a.wait(450)
  await a.set({ step: 0, order: 0, out: false })
  await a.wait(600)
}

export default function GlBoard() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 600, width: 342, height: 300 }} initial={initial} poster={{ step: 2, order: 0, out: false }} script={script} accent={ACCENT} cursor={{ at: { wide: { x: 640, y: 270 }, compact: { x: 300, y: 270 } } }} className="gl gb">
      {(s) => {
        const o = ORDERS[s.order % 2]
        const lane = s.step === 3 ? 2 : s.step
        return (
          <div className="gl-panel gb-panel">
            <div className="gb-lanes">
              {LANES.map((l, i) => (
                <span key={l} className="gb-lane" data-on={i === lane || undefined}>{l}<i>{COUNTS[s.step][i]}</i></span>
              ))}
              <span className="gb-ind" style={{ transform: `translateX(${lane * 100}%)` }} />
            </div>
            <div className="gb-card" data-out={s.out || undefined}>
              <div className="gb-top"><b className="gb-id">{o.id}</b><b>{o.total}</b></div>
              <div className="gb-meta">{o.items}</div>
              <div className="gb-lines">{o.lines}</div>
              <div className="gb-foot">
                <span className="gb-stack">
                  {STEPS.map((x, i) => <span key={x.badge} className={`gl-badge gl-badge--${x.tone}`} data-on={i === s.step || undefined}>{x.badge}</span>)}
                </span>
                <span className="gl-btn gb-next" data-target="next" data-cursor="pointer">
                  <span className="gb-stack gb-stack--c">
                    {STEPS.map((x, i) => <span key={x.next} data-on={i === s.step || undefined}>{x.next}</span>)}
                  </span>
                </span>
              </div>
            </div>
          </div>
        )
      }}
    </Stage>
  )
}
