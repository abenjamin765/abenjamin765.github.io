import { ChevronDown } from 'lucide-react'
import { Menu, Popover, Roll, Stage, type Act, type Layout } from '../../../kit'
import { ACCENT, BulbRow, FlyBody, MutedRow, PHOTO, adjFmt, money } from '../hd-anchor/shared'
import './price-markdown.css'

// Order Up (Home Depot store systems): marking a line down from its own menu.
// Beats: the bulb row's more menu opens, Apply markdown opens the form anchored
// under the row and over the lower rows (the row stays whole, with the orange
// active-row edge), a reason is picked and 5.00 typed. The Order summary never
// leaves: Adjustments rolls as the amount is typed. Apply closes the form and
// the row shows the struck price and the green discount line. The loop resets
// with a cause: the same menu, Remove markdown, and the summary rolls back.
//
// Real strings: the bulb row, the menu, the form and the summary. The other
// rows are real, muted products.

type S = {
  menu: boolean
  fly: boolean
  pick: boolean
  reason: string
  amount: string
  typing: boolean
  md: boolean
}

const initial: S = { menu: false, fly: false, pick: false, reason: '', amount: '', typing: false, md: false }
const poster: S = { ...initial, md: true, amount: '5.00', reason: '6 - Damaged' }

const REASONS = ['4 - Display model', '5 - Open box', '6 - Damaged']
const SUB = 807.99
const TAX = 0.075
const round = (n: number) => Math.round(n * 100) / 100

const GEO: Record<Layout, { frame: { x: number; y: number; w: number; h: number }; rest: { x: number; y: number }; fly: { left: number; top: number; width: number; caret: number } }> = {
  wide: { frame: { x: 24, y: 24, w: 912, h: 640 }, rest: { x: 500, y: 430 }, fly: { left: 220, top: 190, width: 400, caret: 377 } },
  compact: { frame: { x: 16, y: 16, w: 326, h: 740 }, rest: { x: 250, y: 420 }, fly: { left: 28, top: 192, width: 302, caret: 262 } },
}

const ITEMS = (md: boolean) => (md ? ['Edit markdown', 'Remove markdown', 'Edit quantity'] : ['Apply markdown', 'Edit quantity', 'Remove item'])

async function script(a: Act<S>) {
  const rest = a.layout === 'wide' ? GEO.wide.rest : GEO.compact.rest
  await a.wait(300)
  // 1. The more menu on the bulb row (0 to 1s)
  a.mark('menu')
  await a.click('more')
  await a.set({ menu: true })
  await a.wait(250)
  await a.move('item-0', { duration: 350 })
  // 2. Apply markdown: the form opens under the row (1.2s)
  a.mark('fly')
  await a.click()
  await a.set({ menu: false, fly: true })
  await a.wait(500)
  await a.click('reason')
  await a.set({ pick: true })
  await a.wait(250)
  await a.move('reason-2', { duration: 300 })
  await a.click()
  await a.set({ pick: false, reason: REASONS[2] })
  await a.wait(300)
  // 3. The amount: Adjustments rolls as it is typed (3.4s)
  a.mark('type')
  await a.click('amount')
  await a.set({ typing: true })
  await a.type('amount', '5.00', { interval: 120 })
  await a.set({ typing: false })
  await a.wait(500)
  // 4. Apply (4.6s): the form closes, the row carries the markdown
  a.mark('apply')
  await a.click({ at: 'apply', x: 0.9, y: 0.8 })
  await a.set({ fly: false, md: true })
  await a.move('adj', { duration: 600 })
  await a.wait(2400)
  // 5. Reset with a cause: the same menu, Remove markdown (8.5s)
  a.mark('remove')
  await a.click('more')
  await a.set({ menu: true })
  await a.wait(250)
  await a.move('item-1', { duration: 350 })
  await a.click()
  await a.set({ menu: false, md: false, amount: '', reason: '' })
  await a.move(rest, { duration: 600 })
  await a.wait(900)
}

export default function PriceMarkdown() {
  return (
    <Stage<S>
      width={960}
      height={512}
      compact={{ below: 640, width: 358, height: 640 }}
      initial={initial}
      poster={poster}
      script={script}
      accent={ACCENT}
      cursor={{ at: { wide: GEO.wide.rest, compact: GEO.compact.rest } }}
      className="pm"
    >
      {(s, rect, layout) => {
        const g = GEO[layout]
        const compact = layout === 'compact'
        const more = rect('more')
        const menu = { left: more.x + more.width - 196, top: more.y + more.height + 4, width: 196 }
        const fly = { left: g.fly.left, top: g.fly.top, width: g.fly.width, ['--caret-x' as string]: `${g.fly.caret}px` }
        const reasonBox = rect('reason')
        const dd = { left: reasonBox.x - g.fly.left + 8, top: reasonBox.y - g.fly.top + reasonBox.height + 4, width: reasonBox.width - 16 }
        const adj = -round((parseFloat(s.amount) || 0) * 6)
        const pre = round(SUB + adj)
        const tax = round(pre * TAX)
        const priced = s.amount === '5.00'
        const lines = (
          <>
            <div className="pm-line">
              <span className="pm-adjlabel">Adjustments<ChevronDown size={14} strokeWidth={2.5} /></span>
              <span data-target="adj"><Roll>{adjFmt(adj)}</Roll></span>
            </div>
            <div className="pm-dots" />
            <div className="pm-line"><span>Pre-tax total</span><span><Roll delay={120}>{money(pre)}</Roll></span></div>
            {!compact && <div className="pm-line"><span>Estimated tax</span><span><Roll delay={240}>{money(tax)}</Roll></span></div>}
            <div className="pm-dots" />
            <div className="pm-line pm-line--total"><span>Order total</span><span><Roll delay={360}>{money(round(pre + tax))}</Roll></span></div>
          </>
        )
        return (
          <>
            <div className="pm-app" data-layout={layout} style={{ left: g.frame.x, top: g.frame.y, width: g.frame.w, height: g.frame.h }}>
              <div className="pm-head">Shopping Cart</div>
              <div className="pm-grid">
                <section className="pm-list">
                  <BulbRow compact={compact} md={s.md} open={s.menu} hl={s.menu || s.fly} data-target="row" name={compact ? 'Philips Hue White and Color A19 LED' : undefined} />
                  <MutedRow compact={compact} img={PHOTO.thermostat} sku="Qty 1 · SKU 1004 331 702" name={compact ? 'Google Nest Learning Thermostat' : 'Google Nest Learning Thermostat, 3rd Generation'} price="$199.00" qty="1" />
                  <MutedRow compact={compact} img={PHOTO.speaker} sku="Qty 1 · SKU 1007 482 159" name="Sonos Era 100 Smart Speaker" price="$249.00" qty="1" />
                  {!compact && <MutedRow img={PHOTO.bridge} sku="Qty 1 · SKU 1002 845 360" name="Philips Hue Bridge Smart Hub" price="$59.99" qty="1" />}
                </section>
                {!compact && (
                  <aside className="pm-summary">
                    <div className="pm-btn pm-btn--solid pm-place">Place order</div>
                    <div className="pm-summary__title">Order summary</div>
                    <div className="pm-line"><span>4 items</span><span>{money(SUB)}</span></div>
                    {lines}
                    <div className="pm-quiet">
                      <div className="pm-btn pm-btn--ghost">Save as a quote</div>
                      <div className="pm-btn pm-btn--ghost">Cancel order</div>
                    </div>
                  </aside>
                )}
              </div>
              {compact && <div className="pm-bar">{lines}</div>}
            </div>

            <Popover show={s.menu} origin="top right" className="pm-menu" style={menu}>
              <Menu items={ITEMS(s.md)} targets={[0, 1, 2].map((i) => `item-${i}`)} />
            </Popover>

            <Popover show={s.fly} origin="top right" className="pm-fly pm-up" style={fly}>
              <FlyBody reason={s.reason} amount={s.amount} priced={priced} typing={s.typing} compact={compact} reasonTarget="reason" amountTarget="amount" applyTarget="apply" />
              <Popover show={s.pick} origin="top" className="pm-dd" style={dd}>
                <Menu items={REASONS} targets={REASONS.map((_, i) => `reason-${i}`)} />
              </Popover>
            </Popover>
          </>
        )
      }}
    </Stage>
  )
}
