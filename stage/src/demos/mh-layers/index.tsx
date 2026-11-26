import { Icon, Stage, Text, type Act } from '../../../kit'
import { TileHat } from '../many-hats/tile'

// Decision: separate the role from the project. A correction lands in the
// Project layer only; a practice change stops at a gate before Skills.
type S = { c1: number; c2: number; out: boolean }
const initial: S = { c1: 1, c2: 0, out: false }
const poster: S = { c1: 2, c2: 2, out: false }

async function script(a: Act<S>) {
  await a.wait(1100)
  a.put({ c1: 2 })
  await a.wait(1300)
  a.put({ c2: 1 })
  await a.wait(800)
  a.put({ c2: 2 })
  a.mark('payoff')
  await a.wait(2200)
  a.put({ out: true })
  await a.wait(180)
  a.snap({ c1: 0, c2: 0 })
  await a.wait(60)
  a.put({ out: false })
  await a.wait(300)
}

const CHIPS: Record<number, string[]> = { 1: ['map-product-flows', 'critique-product-decision'], 2: ['Hold', 'Patron'] }
const LAYERS = ['Roles', 'Skills', 'Knowledge', 'Project']

export default function Layers() {
  return (
    <Stage width={700} height={300} compact={{ below: 560, width: 342, height: 300 }} initial={initial} poster={poster} script={script} play="loop" accent="#2747d6" className="mt">
      {(s, _r, layout) => {
        const c = layout === 'compact'
        const bx = c ? 12 : 214, bw = c ? 190 : 520, y0 = c ? 34 : 24, step = c ? 60 : 66, bh = c ? 52 : 58
        const by = (i: number) => y0 + i * step
        const cx = c ? 204 : 24, cw = c ? 126 : 168
        const enter = c ? 200 : -240, land = c ? -114 : 380
        const c1y = by(3) + bh / 2 - (c ? 36 : 28), c2y = by(1) + bh / 2 - (c ? 38 : 32)
        const t1 = s.c1 === 0 ? enter : s.c1 === 1 ? 0 : land
        const t2 = s.c2 === 0 ? enter : 0
        const gx = c ? 198 : 200
        return (
          <>
            {LAYERS.map((l, i) => (
              <div key={l} className="mt-band" style={{ left: bx, top: by(i), width: bw, height: bh, justifyContent: c && i > 0 ? 'space-between' : 'flex-start', gap: c ? 8 : undefined }}>
                <Text className="mt-band__t" style={{ width: c ? 72 : 82 }}>{l}</Text>
                {i === 0 ? (
                  <span className="mt-pile">{(c ? ['liza', 'luke'] as const : ['liza', 'luke', 'charlie', 'echo'] as const).map((w) => <TileHat key={w} who={w} size={c ? 24 : 30} />)}</span>
                ) : i === 3 ? null : (
                  <span className="mt-band__bars">{(CHIPS[i] ?? []).slice(0, c ? 1 : 2).map((t) => <span key={t} className="mt-tag" style={{ maxWidth: c ? 80 : undefined }}>{t}</span>)}</span>
                )}
              </div>
            ))}
            <div className="mt-fade" data-out={s.out || undefined}>
            <span className="mt-chip mt-mono" data-on={s.c1 === 2 || undefined} style={{ left: c ? 84 : 410, top: by(3) + bh / 2 - 11 }}>pickup window</span>
              <div className="mt-card mt-ease" style={{ left: cx, top: c1y, width: cw, opacity: s.c1 === 1 ? 1 : 0, transform: `translateX(${t1}px)` }}>Use ‘pickup window’, not ‘slot’</div>
              <div className="mt-card mt-ease" style={{ left: cx, top: c2y, width: cw, opacity: s.c2 ? 1 : 0, transform: `translateX(${t2}px)` }}>
                Practice change
                <span className="mt-pill" data-on={s.c2 === 2 || undefined}>needs eval + your approval</span>
              </div>
            <span className="mt-gate" data-on={s.c2 === 2 || undefined} style={{ left: gx, top: by(1) - 4, height: bh + 8 }} />
            <span className="mt-lock" data-on={s.c2 === 2 || undefined} style={{ left: gx - 11, top: by(1) + bh / 2 - 11 }}><Icon name="lock" size={12} /></span>
            </div>
          </>
        )
      }}
    </Stage>
  )
}
