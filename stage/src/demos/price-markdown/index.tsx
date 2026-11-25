import { ChevronDown, EllipsisVertical, Lightbulb } from 'lucide-react'
import { Bar, Button, Collapse, Connector, Field, Menu, Popover, Roll, Segmented, Stage, Text, Window, type Act, type Layout } from '../../../kit'
import './price-markdown.css'

// Order Up, an in-store associate app: marking a line down from its own menu.
// Beats: the more menu on the bulb row opens, Apply markdown opens a fly-out
// BESIDE the row (the row stays whole, the point of the redesign), a reason
// is picked and 5.00 typed, Apply closes it and the row shows the struck
// price and the markdown line; a beat later Adjustments and the totals roll.
// The loop resets with a cause: the same menu, Remove markdown.
//
// Real strings: the bulb row, the menu, the fly-out, the summary. The other
// rows are tiles and bars. The annotation belongs to the page (site blue);
// the orange is the product's own, on its one primary button.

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
const poster: S = { ...initial, md: true, tot: true, amount: '5.00', reason: 'Competitor match' }

const REASONS = ['Damaged packaging', 'Competitor match', 'Manager approval']
const money = (n: number) => (n < 0 ? `(${money(-n)})` : `$${n.toLocaleString('en-US', { minimumFractionDigits: 2 })}`)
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
  await a.move('reason-1')
  await a.wait(200)
  await a.click()
  await a.set({ pick: false, reason: REASONS[1] })
  await a.wait(350)
  a.mark('type')
  await a.click('amount')
  await a.set({ typing: true })
  await a.type('amount', '5.00', { interval: 110 })
  await a.set({ typing: false })
  await a.wait(450)

  // 3. Apply: the fly-out closes, the row carries the markdown
  a.mark('apply')
  await a.click({ at: 'apply', x: 0.88, y: 0.82 })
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
  compact: { win: { x: 16, y: 16, w: 326, h: 560 }, rest: { x: 240, y: 300 } },
}

const SHOWN = (md: boolean) => (md ? ['Edit markdown', 'Remove markdown', 'Substitute item'] : ['Apply markdown', 'Substitute item', 'Remove item'])

export default function PriceMarkdown() {
  return (
    <Stage<S>
      width={960}
      height={480}
      compact={{ below: 640, width: 358, height: 530 }}
      initial={initial}
      poster={poster}
      script={script}
      accent="#f96302"
      cursor={{ at: { wide: GEO.wide.rest, compact: GEO.compact.rest } }}
      className="pm"
    >
      {(s, rect, layout) => {
        const g = GEO[layout]
        const compact = layout === 'compact'
        const row = rect('row')
        const list = rect('list')
        const more = rect('more')
        const fx = compact ? list.x : row.x + row.width + 14
        const fw = compact ? list.width : 306
        const fy = compact ? row.y + 76 + 10 : row.y - 10
        const fly = { left: fx, top: fy, width: fw }
        const menu = { left: more.x + more.width - 168, top: more.y + more.height + 4, width: 168 }
        const reasonBox = rect('reason')
        const dd = { left: reasonBox.x - fx + 10, top: reasonBox.y - fy + reasonBox.height + 6, width: reasonBox.width - 20 }
        const sub = SUB
        const adj = s.tot ? -30 : 0
        const pre = sub + adj
        const tax = Math.round(pre * TAX * 100) / 100
        const noteW = 132
        const noteX = row.x + row.width - noteW - 190
        const noteY = row.y + 76 + 20
        return (
          <>
            <Window title="Order Up" className="pm-win" style={{ left: g.win.x, top: g.win.y, width: g.win.w, height: g.win.h }} body={{ className: 'pm-body' }}>
              <div className="pm-grid" data-layout={layout}>
                <section className="pm-list" data-target="list">
                  <div className="pm-listhead">
                    <Bar w={86} h={8} tone={3} />
                    <Bar w={44} h={6} tone={2} />
                  </div>

                  <div className="pm-row pm-row--hero" data-target="row" data-md={s.md || undefined}>
                    <span className="pm-tile pm-tile--bulb"><Lightbulb size={20} strokeWidth={1.75} /></span>
                    <div className="pm-info">
                      <Text className="pm-name">Philips Hue A19 smart bulb</Text>
                      <div className="pm-sub">
                        <span>Qty 6 ·</span>
                        <span className="pm-was" data-struck={s.md || undefined}>$50.00</span>
                        <span className="pm-now" data-show={s.md || undefined}>$45.00</span>
                        <span>each</span>
                      </div>
                      <Collapse open={s.md}>
                        <div className="pm-mdline"><span className="pm-mdline__dot" />Markdown · Competitor match</div>
                      </Collapse>
                    </div>
                    {!compact && (
                      <span className="pm-total"><Roll variant="fade" align="end">{money(s.md ? 270 : 300)}</Roll></span>
                    )}
                    <span className="pm-more" data-target="more" data-cursor="pointer" data-open={s.menu || undefined}>
                      <EllipsisVertical size={16} strokeWidth={2} />
                    </span>
                  </div>

                  {[
                    [112, 70, 52],
                    [96, 56, 44],
                    [124, 62, 48],
                    [88, 50, 56],
                    [104, 66, 44],
                  ].slice(0, compact ? 1 : 5).map(([t, u, p], i) => (
                    <div key={i} className="pm-row">
                      <Bar className="pm-tile" w={44} h={44} r={10} tone={2} />
                      <div className="pm-info">
                        <Bar w={t} h={8} tone={3} />
                        <Bar w={u} h={6} tone={2} style={{ marginTop: 9 }} />
                      </div>
                      {!compact && <Bar w={p} h={8} tone={3} />}
                      <span className="pm-more pm-more--quiet"><EllipsisVertical size={16} strokeWidth={2} /></span>
                    </div>
                  ))}
                </section>

                <aside className="pm-summary">
                  <div className="pm-summary__title">Order summary</div>
                  <div className="pm-line"><span>Subtotal</span><span><Roll>{money(sub)}</Roll></span></div>
                  <div className="pm-line"><span>Adjustments</span><span data-adj={s.tot || undefined}><Roll>{money(adj)}</Roll></span></div>
                  <div className="pm-line"><span>Pre-tax total</span><span><Roll delay={180}>{money(pre)}</Roll></span></div>
                  <div className="pm-line"><span>Tax</span><span><Roll delay={360}>{money(tax)}</Roll></span></div>
                  <div className="pm-line pm-line--total"><span>Order total</span><span><Roll delay={540}>{money(pre + tax)}</Roll></span></div>
                  {!compact && <Button className="pm-review" data-hide={s.fly || undefined} size="large">Review order</Button>}
                </aside>
              </div>
            </Window>

            <Popover show={s.menu} origin="top right" className="pm-menu" style={menu}>
              <Menu items={SHOWN(s.md)} targets={[0, 1, 2].map((i) => `item-${i}`)} />
            </Popover>

            <Popover show={s.fly} origin={compact ? 'top' : 'left center'} className="pm-fly" data-layout={layout} style={fly}>
              {!compact && <span className="pm-fly__caret" style={{ top: row.y + 38 - fy - 6 }} />}
              <div className="pm-fly__title">Apply markdown</div>
              <div className="pm-fly__field">
                <Field
                  label="Reason"
                  value={s.reason}
                  placeholder="Select a reason"
                  box={{ 'data-target': 'reason', 'data-cursor': 'pointer' }}
                  trailing={<ChevronDown size={14} strokeWidth={2.25} className="pm-chev" />}
                />
              </div>
              <div className="pm-fly__field">
                <div className="pm-label">Type</div>
                <Segmented items={['Dollar amount', 'Percent']} value={0} />
              </div>
              <div className="pm-fly__pair">
                <Field
                  label="Amount off each"
                  value={s.amount}
                  focused={s.typing}
                  placeholder="0.00"
                  leading={<span className="pm-dollar">$</span>}
                  box={{ 'data-target': 'amount' }}
                />
                <Field label="Qty" value="6" />
              </div>
              <div className="pm-fly__foot">
                <Button>Cancel</Button>
                <Button variant="primary" data-target="apply">Apply</Button>
              </div>
              <Popover show={s.pick} origin="top" className="pm-dd" style={dd}>
                <Menu items={REASONS} targets={REASONS.map((_, i) => `reason-${i}`)} />
              </Popover>
            </Popover>

            {!compact && (
              <>
                <div className="pm-note" data-show={s.note || undefined} style={{ left: noteX, top: noteY, width: noteW }}>Item stays in view</div>
                <Connector from={{ x: noteX + noteW / 2, y: noteY }} to={{ x: noteX + noteW / 2, y: row.y + 60 }} route="straight" show={s.note} className="pm-lead" />
              </>
            )}
          </>
        )
      }}
    </Stage>
  )
}
