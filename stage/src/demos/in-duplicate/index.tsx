import { Roll, Stage, type Act, type Layout } from '../../../kit'
import { ACCENT } from '../in-hero/shared'
import '../in-hero/jr.css'

// "Refresh beats duplicate": the copy of a post is folded back into the
// original. Clicking Refresh job collapses the duplicate and the count falls
// from 2 to 1; Duplicate post (the old workaround) brings it back.

type S = { dup: boolean }
const REST: Record<Layout, { x: number; y: number }> = { wide: { x: 420, y: 96 }, compact: { x: 300, y: 120 } }

async function script(a: Act<S>) {
  await a.wait(1500)
  await a.click('refresh')
  await a.set({ dup: false })
  await a.wait(2600)
  await a.click('dupe')
  await a.set({ dup: true })
  await a.move(REST[a.layout], { duration: 500 })
  await a.wait(700)
}

export default function InDuplicate() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 560, width: 342, height: 300 }} initial={{ dup: true }} poster={{ dup: false }} script={script} accent={ACCENT} cursor={{ at: { wide: REST.wide, compact: REST.compact } }} className="jr jr-tile">
      {(s, _r, layout) => {
        const c = layout === 'compact'
        const L = c ? 16 : 28, W = c ? 310 : 510, top = c ? 58 : 34
        return (
          <>
            <div className="jr-pill" data-bad={s.dup || undefined} style={c ? { left: 16, top: 14 } : { left: 556, top: 40 }}>
              <b><Roll>{s.dup ? '2' : '1'}</Roll></b>{c ? 'active posts, one opening' : 'active posts'}
            </div>
            {!c && <div style={{ position: 'absolute', left: 556, top: 84, width: 90, fontSize: 14, color: '#595959', lineHeight: 1.35 }}>for one opening</div>}
            <div className="jr-t-row" style={{ left: L, top, width: W, height: c ? 160 : 118 }}>
              <div className="jr-title">Line Cook</div>
              <div className="jr-meta">Austin, TX · Posted Oct 28</div>
              <div className="jr-age" data-fresh={!s.dup || undefined} style={{ marginLeft: -10, paddingLeft: 10 }}><Roll>{s.dup ? 'Original post' : 'Refreshed today'}</Roll></div>
              <div className="jr-btns" style={c ? { left: 20, right: 20, top: 'auto', bottom: 14, flexDirection: 'row' } : undefined}>
                <span className="jr-btn" data-target="refresh" data-cursor="pointer" style={c ? { flex: 1 } : undefined}>Refresh job</span>
                <span className="jr-btn jr-btn--ghost" data-target="dupe" data-cursor="pointer" style={c ? { flex: 1 } : undefined}>Duplicate post</span>
              </div>
            </div>
            <div className="jr-t-row" style={{ left: L, top: top + (c ? 172 : 130), width: W, height: s.dup ? 170 : 0, opacity: s.dup ? 1 : 0 }}>
              <div className="jr-title">Line Cook</div>
              <div className="jr-meta">Austin, TX · Posted today</div>
              <div className="jr-age">Newly posted</div>
            </div>
          </>
        )
      }}
    </Stage>
  )
}
