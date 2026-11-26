import { Popover, Stage, type Act, type Layout } from '../../../kit'
import { ACCENT, BulbRow, FlyBody, MutedRow, PHOTO } from './shared'

// "Anchor the form to the item": the more menu opens the markdown form beside
// its row, a caret pointing back at the row, which takes the orange active
// edge while it is the subject. The form stays open most of the loop; the
// preview line shows the new price and the green discount. Close, then the
// next click opens it again. The poster is the open state.

type S = { fly: boolean; priced: boolean }
const initial: S = { fly: false, priced: false }

async function script(a: Act<S>) {
  await a.wait(500)
  await a.click('more')
  await a.set({ fly: true })
  await a.wait(700)
  await a.set({ priced: true })
  await a.wait(3700)
  await a.click('close')
  await a.set({ fly: false })
  await a.wait(400)
  await a.snap({ priced: false })
  await a.move(a.layout === 'wide' ? { x: 300, y: 130 } : { x: 250, y: 60 }, { duration: 500 })
  await a.wait(300)
}

type Geo = { row: { l: number; t: number; w: number; h: number }; row2: { t: number } | null; fly: { l: number; t: number; w: number }; caret: number }
const G: Record<Layout, Geo> = {
  wide: { row: { l: -40, t: 26, w: 440, h: 112 }, row2: { t: 150 }, fly: { l: 420, t: 16, w: 264 }, caret: 26 + 56 - 16 - 6 },
  compact: { row: { l: -40, t: 14, w: 382, h: 112 }, row2: null, fly: { l: 18, t: 136, w: 306 }, caret: 290 },
}

export default function HdAnchor() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 560, width: 342, height: 450 }} initial={initial} poster={{ fly: true, priced: true }} script={script} accent={ACCENT} cursor={{ at: { wide: { x: 300, y: 130 }, compact: { x: 250, y: 60 } } }} className="pm hd-tile">
      {(s, _rect, layout) => {
        const g = G[layout]
        const compact = layout === 'compact'
        return (
          <>
            <BulbRow compact={compact} name={compact ? 'Philips Hue White and Color A19 LED' : undefined} open={s.fly} hl={s.fly} style={{ left: g.row.l, top: g.row.t, width: g.row.w, height: g.row.h, paddingLeft: 68 }} />
            {g.row2 && <MutedRow img={PHOTO.thermostat} sku="Qty 1 · SKU 1004 331 702" name="Google Nest Learning Thermostat" price="$199.00" qty="1" style={{ left: g.row.l, top: g.row2.t, width: g.row.w, height: g.row.h, paddingLeft: 68 }} />}
            <Popover show={s.fly} origin={compact ? 'top right' : 'left center'} className={compact ? 'pm-fly pm-up' : 'pm-fly'} style={{ left: g.fly.l, top: g.fly.t, width: g.fly.w, ['--caret-x' as string]: `${g.caret}px` }}>
              {!compact && <span className="hd-caret" style={{ top: g.caret }} />}
              <FlyBody tile reason="6 - Damaged" amount="5.00" priced={s.priced} closeTarget="close" />
            </Popover>
          </>
        )
      }}
    </Stage>
  )
}
