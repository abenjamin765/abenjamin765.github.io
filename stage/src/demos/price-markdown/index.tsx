import { ChevronDown, EllipsisVertical, Lightbulb, Minus, Plus, X } from 'lucide-react'
import { Bar, Collapse, Connector, Field, Menu, Popover, Roll, Stage, type Act, type Layout } from '../../../kit'
import './price-markdown.css'

// Order Up (Home Depot store systems): marking a line down from its own menu,
// styled from the designer's own slides: square 2px inputs, light panel
// titles, orange buttons, dotted rules in the summary, green discount text.
// Beats: the more menu on the bulb row opens, Apply markdown opens a fly-out
// BESIDE the row (the row stays whole, the point of the redesign), a reason
// is picked and 5.00 typed (the preview in the panel shows the new price),
// Apply closes it and the row carries the struck price and the green
// discount line; a beat later Adjustments and the totals roll. The loop
// resets with a cause: the same menu, Remove markdown.
//
// Real strings: the bulb row, the menu, the fly-out, the summary. The other
// rows are tiles and bars. The annotation belongs to the page (site blue).

type S = {
  menu: boolean
  fly: boolean
  pick: boolean
  reason: string
  amount: string
  typing: boolean
  md: boolean
  tot: boolean
  note: boolean
}

const initial: S = { menu: false, fly: false, pick: false, reason: '', amount: '', typing: false, md: false, tot: false, note: false }
const poster: S = { ...initial, md: true, tot: true, amount: '5.00', reason: '6 - Damaged' }

const REASONS = ['4 - Display model', '5 - Open box', '6 - Damaged']
const NAME = 'Philips Hue White and Color Ambiance A19 LED 60W Equivalent Dimmable…'
const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
const adjFmt = (n: number) => `(${money(Math.abs(n))})`
const SUB = 842
const TAX = 0.075

async function script(a: Act<S>) {
  await a.wait(700)

  // 1. The more menu on the bulb row
  a.mark('menu')
  await a.click('more')
  await a.set({ menu: true })
  await a.wait(450)
  await a.move('item-0')
  await a.wait(250)

  // 2. Apply markdown: the fly-out opens beside the row
  a.mark('fly')
  await a.click()
  await a.set({ menu: false, fly: true, note: a.layout === 'wide' })
  await a.wait(750)
  await a.click('reason')
  await a.set({ pick: true })
  await a.wait(350)
  await a.move('reason-2')
  await a.wait(200)
  await a.click()
  await a.set({ pick: false, reason: REASONS[2] })
  await a.wait(350)
  a.mark('type')
  await a.click('amount')
  await a.set({ typing: true })
  await a.type('amount', '5.00', { interval: 110 })
  await a.set({ typing: false })
  await a.wait(800)

  // 3. Apply: the fly-out closes, the row carries the markdown
  a.mark('apply')
  await a.click({ at: 'apply', x: 0.85, y: 0.8 })
  await a.set({ fly: false, note: false, md: true })
  await a.move(a.layout === 'wide' ? GEO.wide.rest : GEO.compact.rest, { duration: 700 })
  await a.wait(900)

  // 4. A beat later the summary follows
  a.mark('totals')
  await a.set({ tot: true })
  await a.wait(3000)

  // Reset with a cause: the same menu, Remove markdown
  a.mark('remove')
  await a.click('more')
  await a.set({ menu: true })
  await a.wait(450)
  await a.move('item-1')
  await a.wait(250)
  await a.click()
  await a.set({ menu: false, md: false })
  await a.wait(500)
  await a.set({ tot: false })
  await a.wait(800)
  await a.snap({ reason: '', amount: '' })
  await a.move(a.layout === 'wide' ? GEO.wide.rest : GEO.compact.rest, { duration: 600 })
  await a.wait(300)
}

const GEO: Record<Layout, { win: { x: number; y: number; w: number; h: number }; rest: { x: number; y: number } }> = {
  wide: { win: { x: 24, y: 24, w: 912, h: 560 }, rest: { x: 470, y: 330 } },
  compact: { win: { x: 16, y: 16, w: 326, h: 660 }, rest: { x: 240, y: 300 } },
}

const ITEMS = (md: boolean) => (md ? ['Edit markdown', 'Remove markdown', 'Edit quantity'] : ['Apply markdown', 'Edit quantity', 'Remove item'])

const Stepper = ({ qty }: { qty?: string }) => (
  <span className="pm-step">
    <span><Minus size={12} strokeWidth={2.25} /></span>
    <span>{qty ?? <Bar w={8} h={6} tone={3} />}</span>
    <span><Plus size={12} strokeWidth={2.25} /></span>
  </span>
)

export default function PriceMarkdown() {
  return (
    <Stage<S>
      width={960}
      height={480}
      compact={{ below: 640, width: 358, height: 590 }}
      initial={initial}
      poster={poster}
      script={script}
      accent="#e96b2d"
      cursor={{ at: { wide: GEO.wide.rest, compact: GEO.compact.rest } }}
      className="pm"
    >
      {(s, rect, layout) => {
        const g = GEO[layout]
        const compact = layout === 'compact'
        const row = rect('row')
        const list = rect('list')
        const more = rect('more')
        const rowH = compact ? 82 : 100
        const fx = compact ? list.x : row.x + row.width + 14
        const fw = compact ? list.width : 290
        const fy = compact ? row.y + rowH + 8 : row.y - 18
        const fly = { left: fx, top: fy, width: fw }
        const menu = { left: more.x + more.width - 176, top: more.y + more.height + 4, width: 176 }
        const reasonBox = rect('reason')
        const dd = { left: reasonBox.x - fx + 6, top: reasonBox.y - fy + reasonBox.height + 4, width: reasonBox.width - 12 }
        const adj = s.tot ? -30 : 0
        const pre = SUB + adj
        const tax = Math.round(pre * TAX * 100) / 100
        const noteW = 132
        const noteX = row.x + 250
        const noteY = row.y + rowH + 16
        const priced = s.amount === '5.00'
        return (
          <>
            <div className="pm-app" data-layout={layout} style={{ left: g.win.x, top: g.win.y, width: g.win.w, height: g.win.h }}>
              <div className="pm-head">Shopping Cart</div>
              <div className="pm-grid">
                <section className="pm-list" data-target="list">
                  <div className="pm-row pm-row--hero" data-target="row">
                    <span className="pm-tile pm-tile--bulb"><Lightbulb size={26} strokeWidth={1.5} /></span>
                    <div className="pm-info">
                      <div className="pm-sku">SKU 1006 217 524</div>
                      <div className="pm-name">{compact ? 'Philips Hue White and Color A19 LED…' : NAME}</div>
                      <Collapse open={s.md}>
                        <div className="pm-disc">$5.00 discount (Damaged)</div>
                      </Collapse>
                      {compact && <div className="pm-sku pm-sku--qty">Qty 6 · $50.00 each</div>}
                    </div>
                    {!compact && (
                      <>
                        <div className="pm-price">
                          <span className="pm-was" data-struck={s.md || undefined}>$50.00</span>
                          <span className="pm-now" data-show={s.md || undefined}>$45.00</span>
                          <span className="pm-each" data-md={s.md || undefined}>each</span>
                        </div>
                        <Stepper qty="6" />
                      </>
                    )}
                    <span className="pm-more" data-target="more" data-cursor="pointer" data-open={s.menu || undefined}>
                      <EllipsisVertical size={18} strokeWidth={2} />
                    </span>
                  </div>

                  {[
                    [150, 90, 60],
                    [130, 100, 52],
                    [160, 84, 56],
                  ].slice(0, compact ? 1 : 3).map(([t, u, p], i) => (
                    <div key={i} className="pm-row">
                      <Bar className="pm-tile" w={compact ? 48 : 64} h={compact ? 48 : 64} r={3} tone={2} />
                      <div className="pm-info">
                        <Bar w={u} h={5} tone={2} />
                        <Bar w={t} h={8} tone={3} style={{ marginTop: 9 }} />
                        <Bar w={t - 40} h={8} tone={2} style={{ marginTop: 7 }} />
                      </div>
                      {!compact && (
                        <>
                          <div className="pm-price"><Bar w={p} h={8} tone={3} /></div>
                          <Stepper />
                        </>
                      )}
                      <span className="pm-more pm-more--quiet"><EllipsisVertical size={18} strokeWidth={2} /></span>
                    </div>
                  ))}
                </section>

                <aside className="pm-summary">
                  {!compact && <div className="pm-btn pm-btn--solid pm-place">Place order</div>}
                  <div className="pm-summary__title">Order summary</div>
                  <div className="pm-line"><span>4 items</span><span><Roll>{money(SUB)}</Roll></span></div>
                  <div className="pm-line">
                    <span className="pm-adjlabel">Adjustments<ChevronDown size={12} strokeWidth={2.5} /></span>
                    <span><Roll>{adjFmt(adj)}</Roll></span>
                  </div>
                  <div className="pm-dots" />
                  <div className="pm-line"><span>Pre-tax total</span><span><Roll delay={180}>{money(pre)}</Roll></span></div>
                  <div className="pm-line"><span>Estimated tax</span><span><Roll delay={360}>{money(tax)}</Roll></span></div>
                  <div className="pm-dots" />
                  <div className="pm-line pm-line--total"><span>Order total</span><span><Roll delay={540}>{money(pre + tax)}</Roll></span></div>
                  {!compact && (
                    <div className="pm-quiet" data-hide={s.fly || undefined}>
                      <div className="pm-btn pm-btn--ghost">Save as a quote</div>
                      <div className="pm-btn pm-btn--ghost">Cancel order</div>
                    </div>
                  )}
                </aside>
              </div>
            </div>

            <Popover show={s.menu} origin="top right" className="pm-menu" style={menu}>
              <Menu items={ITEMS(s.md)} targets={[0, 1, 2].map((i) => `item-${i}`)} />
            </Popover>

            <Popover show={s.fly} origin={compact ? 'top' : 'left center'} className="pm-fly" data-layout={layout} style={fly}>
              {!compact && <span className="pm-fly__caret" style={{ top: row.y + 40 - fy - 6 }} />}
              <div className="pm-fly__body">
                <div className="pm-fly__title">Apply markdown<X size={18} strokeWidth={2} className="pm-fly__x" /></div>
                <Field
                  label="Reason for Markdown"
                  value={s.reason}
                  placeholder="Select a reason"
                  box={{ 'data-target': 'reason', 'data-cursor': 'pointer' }}
                  trailing={<ChevronDown size={15} strokeWidth={2.5} className="pm-chev" />}
                />
                <Field label="Markdown type" value="Dollar amount" trailing={<ChevronDown size={15} strokeWidth={2.5} className="pm-chev" />} />
                <div className="pm-fly__pair">
                  <Field label="Amount" value={s.amount} focused={s.typing} placeholder="0.00" leading={<span className="pm-dollar">$</span>} box={{ 'data-target': 'amount' }} />
                  <Field label="Qty (of 6)" value="6" />
                </div>
              </div>
              <div className="pm-fly__preview">
                <span className="pm-tile pm-tile--bulb pm-tile--sm"><Lightbulb size={36} strokeWidth={1.25} /></span>
                <div>
                  <div className="pm-pname">{NAME}</div>
                  <div className="pm-pprice">
                    <span className="pm-was" data-struck={priced || undefined}>$50.00</span>
                    <span className="pm-now" data-show={priced || undefined}>$45.00</span>
                    <span>each</span>
                  </div>
                  <div className="pm-pdisc" data-show={priced || undefined}>$5.00 discount (Damaged)</div>
                </div>
              </div>
              <div className="pm-fly__foot">
                <div className="pm-btn pm-btn--outline">Cancel</div>
                <div className="pm-btn pm-btn--solid" data-target="apply">Apply</div>
              </div>
              <Popover show={s.pick} origin="top" className="pm-dd" style={dd}>
                <Menu items={REASONS} targets={REASONS.map((_, i) => `reason-${i}`)} />
              </Popover>
            </Popover>

            {!compact && (
              <>
                <div className="pm-note" data-show={s.note || undefined} style={{ left: noteX, top: noteY, width: noteW }}>Item stays in view</div>
                <Connector from={{ x: noteX + noteW / 2, y: noteY }} to={{ x: noteX + noteW / 2, y: row.y + rowH - 14 }} route="straight" show={s.note} className="pm-lead" />
              </>
            )}
          </>
        )
      }}
    </Stage>
  )
}
