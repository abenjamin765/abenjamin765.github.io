import { ChevronDown, EllipsisVertical } from 'lucide-react'
import { Collapse, Menu, Popover, Roll, Stage, type Act, type Layout } from '../../../kit'
import { ACCENT, FlyBody, Thumb, PHOTO, adjFmt, money } from '../hd-anchor/shared'
import './price-markdown.css'
import './hero.css'

// Order Up, a close-up of the markdown feature (not the whole cart): the
// Apply markdown form large at center-right, anchored by its caret to the bulb
// row bleeding off the left edge, with a small order-summary chip hanging off
// the form's lower-right corner, the calculation beside the conversation.
// Beats: 5.00 is typed and the preview strikes to $45.00 with the green
// discount line while the chip's Adjustments and Order total roll; Apply
// confirms on itself; the form eases away and the row carries the struck
// price and green line (row + chip are the payoff). Reset has a cause: the
// row's own menu removes the markdown, then Apply markdown reopens the form.

type S = { fly: boolean; menu: boolean; amount: string; typing: boolean; md: boolean; applied: boolean }

const initial: S = { fly: true, menu: false, amount: '', typing: false, md: false, applied: false }
const poster: S = { ...initial, amount: '5.00' }

const SUB = 807.99
const TAX = 0.075
const round = (n: number) => Math.round(n * 100) / 100

type Pos = { l: number; t: number; pad: number; w: number }
type Geo = {
  row: { open: Pos; rest: Pos; h: number }
  form: { l: number; t: number; w: number }
  sat: { open: { l: number; t: number }; rest: { l: number; t: number }; w: number }
  caret: number
  rest: { x: number; y: number }
}
// Open: the row bleeds off the left edge and the chip hangs off the form's corner.
// At rest (the payoff) the form is gone, so the row and chip settle together, centered.
const GEO: Record<Layout, Geo> = {
  wide: {
    row: { open: { l: -70, t: 110, pad: 80, w: 410 }, rest: { l: 142, t: 110, pad: 24, w: 410 }, h: 196 },
    form: { l: 360, t: 18, w: 460 },
    sat: { open: { l: 700, t: 378 }, rest: { l: 582, t: 168 }, w: 236 },
    caret: 110 + 98 - 18 - 7,
    rest: { x: 560, y: 380 },
  },
  compact: {
    row: { open: { l: -30, t: 14, pad: 50, w: 388 }, rest: { l: 16, t: 214, pad: 20, w: 326 }, h: 186 },
    form: { l: 16, t: 216, w: 326 },
    sat: { open: { l: 94, t: 572 }, rest: { l: 94, t: 428 }, w: 248 },
    caret: 300,
    rest: { x: 250, y: 560 },
  },
}

const ITEMS = (md: boolean) => (md ? ['Edit markdown', 'Remove markdown'] : ['Apply markdown', 'Edit quantity'])

async function script(a: Act<S>) {
  const rest = a.layout === 'wide' ? GEO.wide.rest : GEO.compact.rest
  await a.wait(500)
  // 1. The amount: preview and the chip's totals react as it is typed
  a.mark('type')
  await a.click('amount')
  await a.set({ typing: true })
  await a.type('amount', '5.00', { interval: 120 })
  await a.set({ typing: false })
  await a.wait(1400)
  // 2. Apply confirms on itself, then the form eases away
  a.mark('apply')
  await a.click({ at: 'apply', x: 0.9, y: 0.8 })
  await a.set({ applied: true })
  await a.wait(500)
  await a.set({ fly: false, md: true })
  await a.move(rest, { duration: 600 })
  await a.wait(1700)
  // 3. Reset with a cause: the row's menu removes it, then reopens the form
  a.mark('remove')
  await a.click('more')
  await a.set({ menu: true })
  await a.wait(250)
  await a.move('item-1', { duration: 350 })
  await a.click()
  await a.set({ menu: false, md: false, amount: '' })
  await a.wait(900)
  await a.click('more')
  await a.set({ menu: true })
  await a.wait(250)
  await a.move('item-0', { duration: 350 })
  await a.click()
  await a.set({ menu: false, fly: true })
  await a.snap({ applied: false })
  await a.move(rest, { duration: 450 })
  await a.wait(200)
}

export default function PriceMarkdown() {
  return (
    <Stage<S>
      width={960}
      height={480}
      compact={{ below: 640, width: 358, height: 700 }}
      initial={initial}
      poster={poster}
      script={script}
      accent={ACCENT}
      cursor={{ at: { wide: GEO.wide.rest, compact: GEO.compact.rest } }}
      className="pm pmx"
    >
      {(s, rect, layout) => {
        const g = GEO[layout]
        const compact = layout === 'compact'
        const more = rect('more')
        const menu = { left: more.x + more.width - 210, top: more.y + more.height + 4, width: 210 }
        const adj = -round((parseFloat(s.amount) || 0) * 6)
        const pre = round(SUB + adj)
        const tax = round(pre * TAX)
        const priced = s.amount === '5.00'
        const rowPos = s.fly ? g.row.open : g.row.rest
        const satPos = s.fly ? g.sat.open : g.sat.rest
        return (
          <>
            <div className="hx-row" data-target="row" data-hl={s.fly || s.menu || undefined} style={{ left: rowPos.l, top: rowPos.t, paddingLeft: rowPos.pad, width: rowPos.w, height: g.row.h }}>
              <Thumb src={PHOTO.bulb} size={76} alt="Philips Hue bulb" />
              <div className="hx-info">
                <div className="pm-sku">SKU 1006 217 524</div>
                <div className="hx-name">Philips Hue White and Color Ambiance A19</div>
                <div className="pm-price hx-price">
                  <span className="pm-was" data-struck={s.md || undefined}>$50.00</span>
                  <span className="pm-now" data-show={s.md || undefined}>$45.00</span>
                  <span className="pm-each">each</span>
                </div>
                <Collapse open={s.md}>
                  <div className="pm-disc">$5.00 discount (Damaged)</div>
                </Collapse>
              </div>
              <span className="pm-more" data-target="more" data-cursor="pointer" data-open={s.menu || undefined}>
                <EllipsisVertical size={22} strokeWidth={2} />
              </span>
            </div>

            <Popover show={s.fly} origin={compact ? 'top right' : 'left center'} className={compact ? 'pm-fly pm-up' : 'pm-fly'} style={{ left: g.form.l, top: g.form.t, width: g.form.w, ['--caret-x' as string]: `${g.caret}px` }}>
              {!compact && <span className="hd-caret" style={{ top: g.caret }} />}
              <FlyBody compact reason="6 - Damaged" amount={s.amount} priced={priced} typing={s.typing} applied={s.applied} amountTarget="amount" applyTarget="apply" />
            </Popover>

            <div className="hx-sat" style={{ left: satPos.l, top: satPos.t, width: g.sat.w }}>
              <div className="pm-line">
                <span className="pm-adjlabel">Adjustments<ChevronDown size={14} strokeWidth={2.5} /></span>
                <span><Roll>{adjFmt(adj)}</Roll></span>
              </div>
              <div className="pm-line pm-line--total">
                <span>Order total</span>
                <span><Roll delay={420}>{money(round(pre + tax))}</Roll></span>
              </div>
            </div>

            <Popover show={s.menu} origin="top right" className="pm-menu" style={menu}>
              <Menu items={ITEMS(s.md)} targets={['item-0', 'item-1']} />
            </Popover>
          </>
        )
      }}
    </Stage>
  )
}
