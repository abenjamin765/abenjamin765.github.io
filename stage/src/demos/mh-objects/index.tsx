import { Roll, Stage, Text, type Act } from '../../../kit'
import { TileHat } from '../many-hats/tile'

// Decision: define the objects before the behavior. The object model, the flow
// and the UI state all light up on the same rule.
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

const FLOW = ['Place', 'Ready', 'Pickup', 'Expire']
const ATTR: Record<string, string> = { Patron: 'card_id', Item: 'barcode', Hold: 'expires_at', 'Pickup window': '48 h' }

export default function Objects() {
  return (
    <Stage width={700} height={300} compact={{ below: 560, width: 342, height: 300 }} initial={initial} poster={poster} script={script} play="loop" accent="#2747d6" className="mt">
      {(s, _r, layout) => {
        const c = layout === 'compact'
        const O = c
          ? { w: 142, h: 52, patron: [28, 56], hold: [180, 56], item: [28, 112], pickup: [180, 112] }
          : { w: 126, h: 58, patron: [24, 100], hold: [152, 144], item: [24, 188], pickup: [280, 144] }
        const fx = c ? 28 : 440, fy = c ? 174 : 96, sw = c ? 70 : 56, sg = c ? 8 : 6
        const ux = c ? 28 : 440, uy = c ? 214 : 158, uw = c ? 286 : 242, uh = c ? 40 : 56
        const mid = (p: number[]) => [p[0]! + O.w / 2, p[1]! + O.h / 2]
        const [hx, hy] = mid(O.hold), [px, py] = mid(O.patron), [ix, iy] = mid(O.item), [kx, ky] = mid(O.pickup)
        const exp = fx + 3 * (sw + sg)
        const feeds = c
          ? [`M ${exp + sw / 2} ${O.pickup[1]! + O.h} V ${fy}`, `M ${exp + sw / 2} ${fy + 30} V ${uy}`]
          : [`M ${O.pickup[0]! + O.w} ${ky} H 422 V ${fy + 15} H ${fx}`, `M 422 ${ky} V ${uy + uh / 2} H ${ux}`]
        return (
          <div className="mt-fade" data-out={s.out || undefined}>
            <div className="mt-card" style={{ left: c ? 16 : 12, top: c ? 16 : 20, right: -80, bottom: -40, borderRadius: 20, boxShadow: 'inset 0 0 0 1px var(--ss-line), 0 10px 30px rgba(25,24,19,.07)', padding: 0 }} />
            <TileHat who="luke" size={c ? 30 : 36} style={{ position: 'absolute', left: c ? 28 : 24, top: c ? 22 : 38 }} />
            <svg width="700" height="300" style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
              <path className="mt-line" d={`M ${px} ${py} L ${hx} ${hy}`} />
              <path className="mt-line" d={`M ${ix} ${iy} L ${hx} ${hy}`} />
              <path className="mt-line" d={`M ${hx} ${hy} L ${kx} ${ky}`} />
              {feeds.map((d, i) => <path key={i} className="mt-feed" pathLength={1} d={d} data-on={s.on || undefined} />)}
            </svg>
            {([['Patron', O.patron], ['Item', O.item], ['Hold', O.hold], ['Pickup window', O.pickup]] as const).map(([n, p]) => (
              <div key={n} className="mt-obj" data-hit={(s.on && (n === 'Hold' || n === 'Pickup window')) || undefined} style={{ left: p[0], top: p[1], width: O.w, height: O.h }}>
                <Text>{n}</Text>
                <span className="mt-attr">{ATTR[n]}</span>
              </div>
            ))}
            {FLOW.map((f, i) => (
              <div key={f} className="mt-step" data-hit={(s.on && i === 3) || undefined} style={{ left: fx + i * (sw + sg), top: fy, width: sw }}>{f}</div>
            ))}
            <div className="mt-ui" data-hit={s.on || undefined} style={{ left: ux, top: uy, width: uw, height: uh }}>
              <Text>Hold</Text>
              <Roll>{s.on ? 'Expired' : 'Ready for pickup'}</Roll>
            </div>
            <span className="mt-rule" data-on={s.on || undefined} style={{ left: c ? 28 : 440, top: c ? 262 : 226 }}>Hold expires after pickup window</span>
          </div>
        )
      }}
    </Stage>
  )
}
