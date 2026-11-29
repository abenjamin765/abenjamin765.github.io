import { Roll, Stage, type Act, type Layout } from '../../../kit'
import { ACCENT } from '../in-hero/shared'
import '../in-hero/jr.css'

// "Trial it, then fold it in": a playhead is dragged across six months of free
// trial; the track fills behind it. At month 6 the label turns into Sponsored
// Jobs, and the line under the chips states the trial's limit (a segment of free
// posts) until then. Dragging it back is the reset.

type S = { ph: number }
const G: Record<Layout, { cl: number; cw: number; ct: number; tl: number; tw: number }> = {
  wide: { cl: 28, cw: 644, ct: 36, tl: 28, tw: 588 },
  compact: { cl: 16, cw: 310, ct: 20, tl: 20, tw: 270 },
}
const START = 0.12

async function script(a: Act<S>) {
  const g = G[a.layout]
  const x = (f: number) => g.cl + g.tl + g.tw * f
  const y = g.ct + 78
  await a.wait(1000)
  await a.drag({ x: x(1), y }, (at) => a.put({ ph: Math.min(1, Math.max(START, (at.x - g.cl - g.tl) / g.tw)) }), { duration: 2800 })
  await a.wait(2200)
  await a.drag({ x: x(START), y }, (at) => a.put({ ph: Math.min(1, Math.max(START, (at.x - g.cl - g.tl) / g.tw)) }), { duration: 900 })
  await a.set({ ph: START })
  await a.wait(500)
}

export default function InTrial() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 560, width: 342, height: 300 }} initial={{ ph: START }} poster={{ ph: 1 }} script={script} accent={ACCENT} cursor={{ at: { wide: { x: 127, y: 114 }, compact: { x: 68, y: 98 } } }} className="jr jr-tile">
      {(s, _r, layout) => {
        const g = G[layout]
        const month = Math.min(6, Math.ceil(s.ph * 6))
        const done = s.ph >= 0.995
        return (
          <div className="jr-t-row" style={{ left: g.cl, top: g.ct, width: g.cw, height: 330, padding: 0, overflow: 'visible' }}>
            <div style={{ padding: layout === 'wide' ? '20px 28px 0' : '18px 20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 20, fontWeight: 700 }}>Refresh</span>
              <span className="jr-age" style={{ margin: 0 }} data-fresh={done || undefined}><Roll>{done ? 'In Sponsored Jobs' : `Free trial · month ${month} of 6`}</Roll></span>
            </div>
            <div className="jr-seg" style={{ left: g.tl, top: 71, width: g.tw }}><i style={{ transform: `scaleX(${s.ph})`, transformOrigin: 'left' }} /></div>
            <span className="jr-knob" data-cursor="grab" style={{ left: g.tl + g.tw * s.ph, top: 71 }} />
            {[1, 2, 3, 4, 5, 6].map((m) => (
              <span key={m} style={{ position: 'absolute', top: 100, left: g.tl + (g.tw / 6) * (m - 1), width: g.tw / 6, textAlign: 'center', fontSize: 14, fontWeight: month >= m ? 700 : 400, color: month >= m ? '#2d2d2d' : '#8b8b8b' }}>{m}</span>
            ))}
            <div style={{ position: 'absolute', left: g.tl, top: 150, display: 'flex', gap: layout === 'wide' ? 10 : 6, alignItems: 'center' }}>
              <span className="jr-chip" style={layout === 'wide' ? undefined : { padding: '0 10px' }} data-on={!done || undefined}>Free job posts</span>
              <span style={{ color: '#8b8b8b' }}>→</span>
              <span className="jr-chip" style={layout === 'wide' ? undefined : { padding: '0 10px' }} data-on={done || undefined}>Sponsored Jobs</span>
            </div>
            <div style={{ position: 'absolute', left: g.tl, top: 206, width: g.tw, fontSize: 14, lineHeight: 1.4, color: '#595959' }}><Roll>{done ? 'Now a Sponsored Jobs feature' : 'Free to a segment of free posts'}</Roll></div>
          </div>
        )
      }}
    </Stage>
  )
}
