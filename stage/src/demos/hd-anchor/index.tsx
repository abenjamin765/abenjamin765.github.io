import { Popover, Stage, type Act, type Layout } from '../../../kit'
import { ACCENT, CartRow, FlyBody, QuietRow } from './shared'

// "Anchor the form to the item": the more menu opens the markdown form
// beside its row, a caret pointing back at the row, which takes a quiet
// highlight while it is the subject. Close dismisses it and the row relaxes.
// The poster is the open state.

type S = { fly: boolean }
const initial: S = { fly: false }

async function script(a: Act<S>) {
  await a.wait(900)
  await a.click('more')
  await a.set({ fly: true })
  await a.wait(3800)
  await a.click('close')
  await a.set({ fly: false })
  await a.move(a.layout === 'wide' ? { x: 360, y: 260 } : { x: 250, y: 90 }, { duration: 600 })
  await a.wait(1400)
}

const G: Record<Layout, { row: { l: number; t: number; w: number; h: number }; fly: { l: number; t: number; w: number }; quiet: number[] }> = {
  wide: { row: { l: 24, t: 36, w: 360, h: 112 }, fly: { l: 398, t: 24, w: 286 }, quiet: [160, 284] },
  compact: { row: { l: 18, t: 16, w: 306, h: 100 }, fly: { l: 18, t: 128, w: 306 }, quiet: [] },
}

export default function HdAnchor() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 560, width: 342, height: 392 }} initial={initial} poster={{ fly: true }} script={script} accent={ACCENT} cursor={{ at: { wide: { x: 360, y: 260 }, compact: { x: 250, y: 90 } } }} className="pm">
      {(s, _rect, layout) => {
        const g = G[layout]
        const compact = layout === 'compact'
        return (
          <>
            <CartRow compact={compact} open={s.fly} hl={s.fly} style={{ left: g.row.l, top: g.row.t, width: g.row.w, height: g.row.h }} />
            {g.quiet.map((t) => <QuietRow key={t} style={{ left: g.row.l, top: t, width: g.row.w, height: 100 }} />)}
            <Popover show={s.fly} origin={compact ? 'top' : 'left center'} className={compact ? 'pm-fly hd-up' : 'pm-fly'} style={{ left: g.fly.l, top: g.fly.t, width: g.fly.w }}>
              {!compact && <span className="pm-fly__caret" style={{ top: g.row.t + g.row.h / 2 - g.fly.t - 6 }} />}
              <FlyBody reason="6 - Damaged" amount="5.00" priced closeTarget="close" lite />
            </Popover>
          </>
        )
      }}
    </Stage>
  )
}
