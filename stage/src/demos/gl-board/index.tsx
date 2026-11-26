import { Roll, Stage, type Act } from '../../../kit'
import { ACCENT } from '../gl-hero/shared'
import './tile.css'

// Decision: a board that answers "what next?". Four lanes (the crop shows
// three); a card on hold carries its countdown. Accept moves it to In queue,
// Start packing moves it to Packing, and each card's next action is the
// button it carries. A handed-off order leaves and a new one arrives on hold,
// which is the cause of the restart.
type S = { st: 0 | 1 | 2; gone: boolean; ready: boolean }
const initial: S = { st: 0, gone: false, ready: false }

const W = { wide: { lane: 196, gap: 14, pad: 14 }, compact: { lane: 138, gap: 8, pad: 12 } }
const HEAD = 24, STEP = 122

async function script(a: Act<S>) {
  const wide = a.layout === 'wide'
  await a.wait(1300)
  a.mark('accept')
  await a.click('accept')
  await a.set({ st: 1 })
  await a.wait(1100)
  if (wide) {
    a.mark('start')
    await a.click('start')
    await a.set({ st: 2 })
    await a.wait(1800)
  } else await a.wait(1200)
  await a.set({ gone: true })
  await a.wait(500)
  a.put({ st: 0, ready: false })
  await a.wait(120)
  await a.set({ gone: false })
  await a.wait(800)
}

function Card({ id, price, meta, left, top, children, gone, delay = 0 }: { id: string; price: string; meta: string; left: number; top: number; children: React.ReactNode; gone?: boolean; delay?: number }) {
  return (
    <div className="gb-card" style={{ left, top: 0, transform: `translateY(${top}px)`, opacity: gone ? 0 : 1, transitionDelay: `${delay}ms` }}>
      <div className="gb-r1"><b>{id}</b><span>{price}</span></div>
      <div className="gb-meta">{meta}</div>
      {children}
    </div>
  )
}

export default function GlBoard() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 600, width: 342, height: 300 }} initial={initial} poster={{ st: 2, gone: false, ready: false }} script={script} accent={ACCENT} cursor={{ at: { wide: { x: 640, y: 262 }, compact: { x: 300, y: 262 } } }} className="gl gb">
      {(s, _r, layout) => {
        const g = W[layout]
        const lx = (i: number) => g.pad + i * (g.lane + g.gap)
        const lanes = layout === 'wide' ? ['On hold', 'In queue', 'Packing'] : ['On hold', 'In queue']
        // slot index within each lane for the cards
        const holdA = s.st === 0 ? 0 : -1
        const slotA = holdA
        const posB = s.st === 0 ? 1 : 0
        const posC = s.st === 1 ? 1 : 0
        const posD = s.st === 2 && !s.gone ? 1 : 0
        const aLane = s.st
        const y = (slot: number) => HEAD + slot * STEP
        const a = s.gone ? 0 : 1
        const counts = [s.st === 0 ? 1 + a : 1, s.st === 1 ? 1 + a : 1, s.st === 2 ? 1 + a : 1]
        void slotA
        return (
          <div className="gl-panel gb-panel">
            {lanes.map((n, i) => (
              <div key={n + 'bg'} className="gb-lane" style={{ left: lx(i) - 8, width: g.lane + 16 }} />
            ))}
            {lanes.map((n, i) => (
              <div key={n} className="gb-lane-h" style={{ left: lx(i), width: g.lane }}>{n}<i><Roll variant="fade">{String(counts[i])}</Roll></i></div>
            ))}
            <div className="gb-cards">
              <Card id={layout === 'wide' ? 'TW-94CF0B' : '94CF0B'} price="$90.00" meta="Pickup · 5 items" left={lx(aLane)} top={y(0)} gone={s.gone} delay={s.st === 0 ? 0 : 260}>
                <div className="gb-st" data-s={s.st}>
                  <span className="gl-badge gl-badge--amber" data-l="0">{layout === 'wide' ? 'Hold expires in 5 min' : 'Expires in 5 min'}</span>
                  <span className="gb-line" data-l="1">Placed just now</span>
                  <span className="gl-badge gl-badge--blue" data-l="2" style={{ width: 'fit-content' }}>Packing</span>
                </div>
                <div className="gb-btns" data-s={s.st}>
                  <span className="gb-b" data-l="0"><span className="gl-btn gl-btn--soft" data-target="accept" data-cursor="pointer">Accept…</span><em>Reject…</em></span>
                  <span className="gb-b" data-l="1"><span className="gl-btn gl-btn--soft" data-target="start" data-cursor="pointer">Start packing</span></span>
                  <span className="gb-b" data-l="2"><span className="gl-btn gl-btn--soft">Mark ready</span></span>
                </div>
              </Card>
              <Card id={layout === 'wide' ? 'TW-9AAD0F' : '9AAD0F'} price="$18.00" meta="Pickup · 1 item" left={lx(0)} top={y(posB)} delay={s.st === 0 ? 0 : 520}>
                <div className="gb-st"><span className="gl-badge gl-badge--gray">Waiting for payment</span></div>
                <div className="gb-btns static"><em>Cancel…</em></div>
              </Card>
              <Card id={layout === 'wide' ? 'TW-492ED3' : '492ED3'} price="$72.00" meta="Pickup · 4 items" left={lx(1)} top={y(posC)} delay={s.st === 1 ? 0 : s.st === 2 ? 520 : 0}>
                <div className="gb-st"><span className="gb-line on">Placed just now</span></div>
                <div className="gb-btns static"><span className="gl-btn gl-btn--soft">Start packing</span></div>
              </Card>
              {layout === 'wide' && (
                <Card id="TW-067C29" price="$54.00" meta="Pickup · 3 items" left={lx(2)} top={y(posD)} delay={s.st === 2 ? 0 : 0}>
                  <div className="gb-st"><span className="gl-badge">Ready</span></div>
                  <div className="gb-btns static"><span className="gl-btn gl-btn--soft">Hand off…</span></div>
                </Card>
              )}
            </div>
          </div>
        )
      }}
    </Stage>
  )
}
