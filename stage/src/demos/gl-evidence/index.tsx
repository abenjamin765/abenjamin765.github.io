import { Roll, Stage, type Act } from '../../../kit'
import { ACCENT } from '../gl-hero/shared'
import '../gl-hero/tiles.css'
import './tile.css'

// Decision: evidence gets its own record. The certificate rows sit on the
// product at first; they travel into a Lab Result card of their own, linked
// to the product by a line, and the product card closes up around what is
// left. The header names the state, which is also the cause of the reset.
type S = { split: boolean }

const GEO = {
  wide: { pl: 24, pw: 300, ll: 376, lw: 300, top: 28 },
  compact: { pl: 12, pw: 148, ll: 182, lw: 148, top: 28 },
}
const H = 52, R = 40

async function script(a: Act<S>) {
  await a.wait(1800)
  await a.set({ split: true })
  await a.wait(3400)
  await a.set({ split: false })
  await a.wait(1600)
}

export default function GlEvidence() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 600, width: 342, height: 300 }} initial={{ split: false }} poster={{ split: true }} script={script} accent={ACCENT} className="gl gt ge">
      {(s, _r, layout) => {
        const g = GEO[layout]
        const rows = [['Form', 'Chew'], ['Flavor', 'Peach'], ['Package', '10 chews']]
                const lab = [[layout === 'wide' ? 'COA' : '', 'COA-DEMO-88421'], ['Valid until', 'Oct 31']]
        return (
          <>
            <div className="gt-card" style={{ left: g.pl, top: g.top, width: g.pw, height: s.split ? H + 3 * R : H + 5 * R }} />
            <div className="gt-h" style={{ position: 'absolute', left: g.pl, top: g.top, width: g.pw }}>Product<i><Roll variant="fade">{s.split ? 'Identity' : 'With evidence'}</Roll></i></div>
            <div className="gt-card" style={{ left: g.ll, top: g.top, width: g.lw, height: H + 3 * R, opacity: s.split ? 1 : 0, transform: s.split ? 'none' : 'translateX(-24px)' }} />
            <div className="gt-h" style={{ position: 'absolute', left: g.ll, top: g.top, width: g.lw, opacity: s.split ? 1 : 0, transition: 'opacity .4s var(--ease)' }}>Lab Result<i>Valid</i></div>
            <i className="ge-link" style={{ left: g.pl + g.pw, top: g.top + 26, width: g.ll - g.pl - g.pw, transform: `scaleX(${s.split ? 1 : 0})` }} />
            {rows.map(([k, v], i) => (
              <div key={k} className="gt-row gt-rule" style={{ left: g.pl, top: g.top + H + i * R, width: g.pw }}><span>{k}</span><b>{v}</b></div>
            ))}
            <div className="gt-row gt-rule" style={{ left: g.ll, top: g.top + H, width: g.lw, opacity: s.split ? 1 : 0 }}><span>Lab</span><b>{layout === 'wide' ? 'GreenCheck Labs' : 'GreenCheck'}</b></div>
            {lab.map(([k, v], i) => (
              <div key={i} className="gt-row gt-row--lab gt-rule" style={{ left: g.pl, top: g.top + H + (3 + i) * R, width: g.pw, transform: s.split ? `translate(${g.ll - g.pl}px, ${-2 * R}px)` : 'none', transitionDelay: s.split ? `${i * 60}ms` : '0ms' }}><span>{k}</span><b>{v}</b></div>
            ))}
          </>
        )
      }}
    </Stage>
  )
}
