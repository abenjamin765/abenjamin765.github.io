import { Roll, Stage, type Act } from '../../../kit'
import './objects.css'

// Decision: define the objects before the behavior. The object model sits on
// top (Patron places a Hold, a Hold reserves an Item); the flow and the screen
// below both read from it. When the rule on Hold.expires_at lights up, it runs
// down into the flow's last step and the screen's status.
type S = { on: boolean; out: boolean }
const initial: S = { on: false, out: false }
const poster: S = { on: true, out: false }

async function script(a: Act<S>) {
  await a.wait(1200)
  a.put({ on: true })
  a.mark('payoff')
  await a.wait(3400)
  a.put({ out: true })
  await a.wait(180)
  a.snap({ on: false })
  await a.wait(60)
  a.put({ out: false })
  await a.wait(300)
}

const FLOW = ['Place', 'Ready', 'Pick up', 'Expire']

// Geometry per layout: boxes [left, top, width, height], relation lines with their labels, the flow, the screen and the feeds.
const WIDE = {
  patron: [40, 44, 130, 60], hold: [275, 20, 180, 116], item: [540, 44, 120, 60],
  rel: [{ d: 'M 170 74 H 275', t: 'places', x: 222, y: 66 }, { d: 'M 455 74 H 540', t: 'reserves', x: 497, y: 66 }],
  flow: { x: 40, y: 212, w: 64, g: 8 }, screen: [380, 204, 280, 46],
  caps: [{ t: 'Flow', x: 40, y: 186 }, { t: 'Screen', x: 380, y: 186 }],
  feeds: ['M 365 136 V 166 H 288 V 210', 'M 365 166 H 520 V 202'],
  rule: { x: 350, y: 270 },
}
const COMPACT = {
  patron: [16, 16, 104, 52], item: [16, 84, 104, 52], hold: [176, 16, 150, 120],
  rel: [{ d: 'M 120 42 H 176', t: 'places', x: 148, y: 36 }, { d: 'M 120 110 H 176', t: 'reserves', x: 148, y: 104 }],
  flow: { x: 16, y: 176, w: 72, g: 8 }, screen: [16, 232, 310, 46],
  caps: [],
  feeds: ['M 251 136 V 158 H 292 V 174', 'M 292 206 V 230'],
  rule: null,
}

const Obj = ({ name, attrs, box, hit }: { name: string; attrs: [string, string?][]; box: number[]; hit?: boolean }) => (
  <div className="mo-obj" style={{ left: box[0], top: box[1], width: box[2], height: box[3] }}>
    <b>{name}</b>
    {attrs.map(([k, v]) => (
      <span key={k} className="mo-attr" data-hit={(hit && k === 'expires_at') || undefined}><span>{k}</span>{v && <em>{v}</em>}</span>
    ))}
  </div>
)

export default function Objects() {
  return (
    <Stage width={700} height={300} compact={{ below: 560, width: 342, height: 300 }} initial={initial} poster={poster} script={script} play="loop" accent="#2747d6" className="mt mo">
      {(s, _r, layout) => {
        const G = layout === 'compact' ? COMPACT : WIDE
        const f = G.flow
        return (
          <div className="mt-fade" data-out={s.out || undefined}>
            <svg width="700" height="300" style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} aria-hidden="true">
              {G.rel.map((r) => <path key={r.t} className="mt-line" d={r.d} />)}
              {G.feeds.map((d, i) => <path key={i} className="mt-feed" pathLength={1} d={d} data-on={s.on || undefined} style={{ transitionDelay: s.on ? `${i * 250}ms` : '0ms' }} />)}
            </svg>
            {G.rel.map((r) => <span key={r.t} className="mo-rel" style={{ left: r.x, top: r.y }}>{r.t}</span>)}
            <Obj name="Patron" attrs={[['card_id']]} box={G.patron} />
            <Obj name="Item" attrs={[['barcode']]} box={G.item} />
            <Obj name="Hold" attrs={[['status'], ['ready_at'], ['expires_at', 'ready + 48 h']]} box={G.hold} hit={s.on} />
            {G.caps.map((c) => <span key={c.t} className="mo-cap" style={{ left: c.x, top: c.y }}>{c.t}</span>)}
            {FLOW.map((t, i) => (
              <div key={t} className="mt-step" data-hit={(s.on && i === 3) || undefined} style={{ left: f.x + i * (f.w + f.g), top: f.y, width: f.w }}>{t}</div>
            ))}
            <div className="mt-ui" data-hit={s.on || undefined} style={{ left: G.screen[0], top: G.screen[1], width: G.screen[2], height: G.screen[3] }}>
              <span>Coastal Atlas</span>
              <Roll>{s.on ? 'Expired' : 'Ready for pickup'}</Roll>
            </div>
            {G.rule && <span className="mt-rule mo-rule" data-on={s.on || undefined} style={{ left: G.rule.x, top: G.rule.y }}>One rule, read by the flow and the screen</span>}
          </div>
        )
      }}
    </Stage>
  )
}
