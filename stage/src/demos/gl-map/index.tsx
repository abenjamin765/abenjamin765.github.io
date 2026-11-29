import { Stage, type Act } from '../../../kit'
import '../gl-hero/shared.css'
import './map.css'

// Green Loom case, chapter 01: the rabbit hole. One ambition, then what
// opening a store involves, then what operating it involves, then the links
// that cross between them (why software boundaries aren't business
// boundaries). A synthesis, not a compliance checklist: the page says so.

type S = { n: number }
async function script(a: Act<S>) { for (const n of [1, 2, 3, 4]) { await a.wait(n === 1 ? 900 : 1100); await a.set({ n }) } }

const OPEN = [['Licensing', 150, 90], ['Regulations', 90, 200], ['Suppliers', 120, 320], ['Choosing systems', 230, 410]] as const
const RUN = [['Product information', 770, 64], ['Inventory', 800, 150], ['Payments', 840, 240], ['Age verification', 780, 330], ['Staff', 680, 410], ['Delivery', 500, 400], ['Reporting', 570, 104]] as const
// Cross-links arc around the centre, never through it: [a, b, control x, control y]
const CROSS = [['Inventory', 'Product information', 860, 100], ['Regulations', 'Age verification', 420, 470], ['Licensing', 'Reporting', 360, 30]] as const
const POS: Record<string, readonly [number, number]> = Object.fromEntries([...OPEN, ...RUN].map(([t, x, y]) => [t, [x, y] as const]))
const C = [480, 240] as const

export default function GlMap() {
  return (
    <Stage<S> width={960} height={480} compact={{ below: 600, width: 358, height: 560 }} initial={{ n: 0 }} poster={{ n: 4 }} script={script} play="once" className="gl gm">
      {(s, _r, layout) => layout === 'compact' ? (
        <div className="gm-c">
          <p className="gm-core">I want to open a store.</p>
          <div className="gm-g" data-on={s.n >= 2 || undefined}><p>Opening</p>{OPEN.map(([t]) => <span key={t}>{t}</span>)}</div>
          <div className="gm-g" data-on={s.n >= 3 || undefined}><p>Operating</p>{RUN.map(([t]) => <span key={t}>{t}</span>)}</div>
          <p className="gm-x" data-on={s.n >= 4 || undefined}>And they lean on each other: inventory on product information, age checks on the rules.</p>
        </div>
      ) : (
        <>
          <svg className="gm-svg" viewBox="0 0 960 480" aria-hidden>
            {OPEN.map(([t, x, y]) => <line key={t} className="gm-e" data-on={s.n >= 2 || undefined} x1={C[0]} y1={C[1]} x2={x} y2={y} />)}
            {RUN.map(([t, x, y]) => <line key={t} className="gm-e" data-on={s.n >= 3 || undefined} x1={C[0]} y1={C[1]} x2={x} y2={y} />)}
            {CROSS.map(([a, b, cx, cy]) => <path key={a + b} className="gm-x2" data-on={s.n >= 4 || undefined} d={`M${POS[a]![0]} ${POS[a]![1]} Q${cx} ${cy} ${POS[b]![0]} ${POS[b]![1]}`} />)}
          </svg>
          <span className="gm-core gm-abs" style={{ left: C[0], top: C[1] }}>I want to open a store.</span>
          <span className="gm-lab gm-abs" data-on={s.n >= 2 || undefined} style={{ left: 120, top: 30 }}>Opening</span>
          <span className="gm-lab gm-abs" data-on={s.n >= 3 || undefined} style={{ left: 760, top: 24 }}>Operating</span>
          {OPEN.map(([t, x, y], i) => <span key={t} className="gm-n gm-abs" data-on={s.n >= 2 || undefined} style={{ left: x, top: y, transitionDelay: `${i * 90}ms` }}>{t}</span>)}
          {RUN.map(([t, x, y], i) => <span key={t} className="gm-n gm-abs gm-n--run" data-on={s.n >= 3 || undefined} style={{ left: x, top: y, transitionDelay: `${i * 70}ms` }}>{t}</span>)}
        </>
      )}
    </Stage>
  )
}
