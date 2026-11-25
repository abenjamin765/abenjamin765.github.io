import { Bar, Roll, Stage, Text, type Act } from '../../../kit'
import { TileHat } from '../many-hats/tile'

// Decision: define the objects before the behavior. The object model, the flow
// and the UI state all light up on the same rule.
type S = { on: boolean; out: boolean }
const initial: S = { on: false, out: false }
const poster: S = { on: true, out: false }

async function script(a: Act<S>) {
  await a.wait(1300)
  a.put({ on: true })
  a.mark('payoff')
  await a.wait(4200)
  a.put({ out: true })
  await a.wait(420)
  a.snap({ on: false })
  await a.wait(60)
  a.put({ out: false })
  await a.wait(300)
}

const FLOW = ['Place', 'Ready', 'Pickup', 'Expire']

export default function Objects() {
  return (
    <Stage width={700} height={300} compact={{ below: 560, width: 342, height: 300 }} initial={initial} poster={poster} script={script} play="loop" accent="#2747d6" className="mt">
      {(s, _r, layout) => {
        const c = layout === 'compact'
        // Objects: Patron, Item feed Hold; Hold pairs with Pickup window
        const O = c
          ? { w: 120, h: 40, patron: [28, 52], hold: [160, 52], item: [28, 104], pickup: [160, 104] }
          : { w: 116, h: 52, patron: [28, 108], hold: [152, 150], item: [28, 192], pickup: [276, 150] }
        const fx = c ? 28 : 424, fy = c ? 160 : 100, sw = c ? 62 : 54, sg = c ? 12 : 10
        const ux = c ? 28 : 424, uy = c ? 204 : 160, uw = c ? 286 : 252, uh = c ? 44 : 56
        const mid = (p: number[]) => [p[0]! + O.w / 2, p[1]! + O.h / 2]
        const [hx, hy] = mid(O.hold), [px, py] = mid(O.patron), [ix, iy] = mid(O.item), [kx, ky] = mid(O.pickup)
        const exp = [fx + 3 * (sw + sg), fy]
        const feeds = c
          ? [`M ${exp[0]! - 12} ${fy - 20} V ${fy}`, `M ${exp[0]! + sw / 2} ${fy + 28} V ${uy}`]
          : [`M ${O.pickup[0]! + O.w} ${ky} H 408 V ${fy + 14} H ${fx}`, `M 408 ${ky} V ${uy + uh / 2} H ${ux}`]
        return (
          <>
            <div className="mt-fade" data-out={s.out || undefined}>
              <div className="mt-card" style={{ left: c ? 16 : 20, top: c ? 16 : 28, right: -80, bottom: -40, borderRadius: 20, boxShadow: 'inset 0 0 0 1px var(--ss-line), 0 10px 30px rgba(25,24,19,.07)', padding: 0 }} />
              <TileHat who="luke" size={c ? 28 : 36} style={{ position: 'absolute', left: c ? 28 : 32, top: c ? 22 : 44 }} />
              <svg width="700" height="300" style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
                <path className="mt-line" d={`M ${px} ${py} L ${hx} ${hy}`} />
                <path className="mt-line" d={`M ${ix} ${iy} L ${hx} ${hy}`} />
                <path className="mt-line" d={`M ${hx} ${hy} L ${kx} ${ky}`} />
                {feeds.map((d, i) => <path key={i} className="mt-feed" pathLength={1} d={d} data-on={s.on || undefined} />)}
              </svg>
              {([['Patron', O.patron], ['Item', O.item], ['Hold', O.hold], ['Pickup window', O.pickup]] as const).map(([n, p]) => (
                <div key={n} className="mt-obj" data-hit={(s.on && (n === 'Hold' || n === 'Pickup window')) || undefined} style={{ left: p[0], top: p[1], width: O.w, height: O.h }}>
                  <Text>{n}</Text>
                  {!c && <Bar w={48} h={6} r={3} tone={2} />}
                </div>
              ))}
              {FLOW.map((f, i) => (
                <div key={f} className="mt-step" data-hit={(s.on && i === 3) || undefined} style={{ left: fx + i * (sw + sg), top: fy, width: sw }}>{f}</div>
              ))}
              <div className="mt-ui" data-hit={s.on || undefined} style={{ left: ux, top: uy, width: uw, height: uh }}>
                <Text>Hold</Text>
                <Roll>{s.on ? 'Expired' : 'Ready for pickup'}</Roll>
              </div>
              <span className="mt-rule" data-on={s.on || undefined} style={{ left: c ? 28 : 424, top: c ? 262 : 232 }}>Hold expires after pickup window</span>
            </div>
          </>
        )
      }}
    </Stage>
  )
}
