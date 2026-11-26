import { EllipsisVertical } from 'lucide-react'
import { Field, Menu, Popover, Roll, Stage, type Act, type Layout } from '../../../kit'
import { ACCENT, Chev, PHOTO, Thumb } from '../hd-anchor/shared'
import './price-markdown.css'
import './hero.css'

// Order Up: one object. The bulb's cart row opens downward into the Apply
// markdown form and folds back. The row content stays put as the form's header
// (the form is anchored to the item because it IS the item), and the price
// strikes to $45.00 with the green discount line while the amount is typed, so
// the calculation is visible in the item itself.
//
// Loop (~9s): row at rest; the menu opens, "Apply markdown"; the card opens;
// 5.00 typed; Apply morphs to "Applied"; the card folds back to a marked-down
// row; reset: the same menu, "Remove markdown", rolls the price back.

type S = { open: boolean; menu: boolean; amount: string; typing: boolean; focus: boolean; applied: boolean }

const initial: S = { open: false, menu: false, amount: '', typing: false, focus: false, applied: false }
const poster: S = { open: true, menu: false, amount: '5.00', typing: false, focus: true, applied: false }

const GEO: Record<Layout, { l: number; t: number; w: number; hRow: number; hOpen: number; stageH: number; rest: { x: number; y: number } }> = {
  wide: { l: 200, t: 20, w: 560, hRow: 184, hOpen: 440, stageH: 480, rest: { x: 850, y: 330 } },
  compact: { l: 16, t: 28, w: 326, hRow: 168, hOpen: 414, stageH: 470, rest: { x: 330, y: 470 } },
}

const ITEMS = (md: boolean) => (md ? ['Edit markdown', 'Remove markdown'] : ['Apply markdown', 'Edit quantity'])

async function script(a: Act<S>) {
  const rest = a.layout === 'wide' ? GEO.wide.rest : GEO.compact.rest
  await a.wait(150)
  // 0.7: the row's menu, then Apply markdown (1.3)
  a.mark('menu')
  await a.click('more')
  await a.set({ menu: true })
  await a.wait(300)
  await a.move('item-0', { duration: 350 })
  await a.click()
  await a.set({ menu: false })
  await a.wait(220)
  await a.set({ open: true })
  // 1.6: the card opens; 2.6: the amount
  await a.wait(800)
  a.mark('type')
  await a.click({ at: 'amount', x: 0.85, y: 0.5 })
  await a.set({ focus: true, typing: true })
  await a.type('amount', '5.00', { interval: 90 })
  await a.set({ typing: false })
  await a.wait(1200)
  // 4.0: Apply, the same button confirms on itself; 4.4: the card folds back
  a.mark('apply')
  await a.click({ at: 'apply', x: 0.9, y: 0.8 })
  await a.set({ applied: true, focus: false })
  await a.wait(400)
  await a.set({ open: false })
  await a.move(rest, { duration: 500 })
  await a.wait(2300)
  // 7.0: caused reset, the same menu
  a.mark('remove')
  await a.click('more')
  await a.set({ menu: true })
  await a.wait(300)
  await a.move('item-1', { duration: 350 })
  await a.click()
  await a.set({ menu: false, amount: '' })
  await a.wait(1000)
  await a.snap({ applied: false })
  await a.move(rest, { duration: 450 })
  await a.wait(150)
}

/** Old price, then the new one in the same line; "each" is swapped for "$45.00 each" with no overlap. */
function Price({ md }: { md: boolean }) {
  return (
    <div className="px-price" data-md={md || undefined}>
      <span className="pm-was" data-struck={md || undefined}>$50.00</span>
      <span className="px-slot">
        <span className="px-each"><i>each</i></span>
        <span className="px-new"><b>$45.00</b> <i>each</i></span>
      </span>
    </div>
  )
}

export default function PriceMarkdown() {
  return (
    <Stage<S>
      width={960}
      height={480}
      compact={{ below: 640, width: 358, height: 470 }}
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
        const priced = s.amount === '5.00'
        const openTop = (g.stageH - g.hOpen) / 2
        const closedShift = (g.hOpen - g.hRow) / 2
        const more = rect('more')
        const menu = { left: more.x + more.width - 230, top: more.y + more.height + 4, width: 230 }
        return (
          <>
            <div className="oc" data-layout={layout} style={{ left: g.l, top: openTop, width: g.w, height: s.open ? g.hOpen : g.hRow, transform: s.open ? 'none' : `translateY(${closedShift}px)` }}>
              <div className="oc-head" style={{ height: g.hRow }}>
                <Thumb src={PHOTO.bulb} size={compact ? 64 : 84} alt="Philips Hue bulb" />
                <div className="oc-info">
                  <div className="pm-sku">SKU 1006 217 524</div>
                  <div className="oc-name">{compact ? 'Philips Hue White and Color Ambiance A19' : 'Philips Hue White and Color Ambiance A19 LED'}</div>
                  <Price md={priced} />
                  <div className="oc-disc" data-show={priced || undefined}>$5.00 discount (Damaged)</div>
                </div>
                <span className="oc-more" data-target="more" data-cursor="pointer" data-open={s.menu || undefined}>
                  <EllipsisVertical size={22} strokeWidth={2} />
                </span>
              </div>
              <div className="oc-form" data-open={s.open || undefined}>
                <Field label="Reason for Markdown" value="6 - Damaged" trailing={<Chev />} />
                <div className="oc-pair">
                  <div className="ss-field" data-focused={s.focus || undefined}>
                    <span className="ss-field__label">Amount</span>
                    <div className="ss-field__box" data-target="amount" data-cursor="ibeam">
                      <span className="pm-dollar">$</span>
                      <span className="oc-amt" data-typing={s.typing || undefined}>
                        <span className="oc-amt__ph" data-hide={s.amount ? true : undefined}>0.00</span>
                        <span className="oc-amt__v">{s.amount}</span>
                        <span className="oc-amt__caret" data-on={s.focus || undefined} />
                      </span>
                    </div>
                  </div>
                  <Field label="Qty (of 6)" value="6" />
                </div>
                <div className="oc-foot">
                  <div className="pm-btn pm-btn--outline">Cancel</div>
                  <div className="pm-btn pm-btn--solid" data-target="apply"><Roll variant="fade">{s.applied ? 'Applied ✓' : 'Apply'}</Roll></div>
                </div>
              </div>
            </div>

            <Popover show={s.menu} origin="top right" className="pm-menu oc-menu" style={menu}>
              <Menu items={ITEMS(priced)} targets={['item-0', 'item-1']} />
            </Popover>
          </>
        )
      }}
    </Stage>
  )
}
