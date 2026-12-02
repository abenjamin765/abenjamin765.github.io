import { EllipsisVertical, Minus, Plus, X } from 'lucide-react'
import { Count, Menu, Popover, Roll, Stage, type Act, type Layout } from '../../../kit'
import { ACCENT, Chev, PHOTO, Thumb, money } from '../hd-anchor/shared'
import './price-markdown.css'
import './hero.css'

// Order Up, the hero moment: one line of six bulbs becomes five at $50.00 and
// one at $40.00, and the associate never leaves the order.
//
// The order steps aside for the Apply markdown fly-out (it never goes away),
// the associate marks one unit of six, types 20 in "Percent off", and the
// other two ways of saying it resolve together: $10.00 off, $40.00 new price.
// On Apply the marked unit slides out from under its line as a line of its
// own; the quantity it left behind rolls 6 to 5, the new line takes its price,
// and the summary follows: Markdown −$10.00, Order total $290.00. The fly-out
// closes and the order comes back to the middle.
//
// $10.00 is under the $50 approval threshold, so no approval step appears.
//
// Loops (about 14s), starting once most of it is in view. The result holds,
// then the reset has a cause: the new line's own menu, Remove markdown. The
// unit goes back under its line and every number returns the way it came.

type S = {
  open: boolean
  press: '' | 'more' | 'apply'
  focus: '' | 'qty' | 'pct'
  /** Units the markdown applies to, of the six on the line. */
  qty: number
  pct: string
  /** The other two representations have resolved. */
  solved: boolean
  /** The marked unit is a line of its own. */
  split: boolean
  priced: boolean
  md: boolean
  total: boolean
  /** The marked-down line's menu, and its Remove markdown item picked. */
  menu: boolean
  pick: boolean
}

const initial: S = { open: false, press: '', focus: '', qty: 6, pct: '', solved: false, split: false, priced: false, md: false, total: false, menu: false, pick: false }
const poster: S = { ...initial, qty: 1, pct: '20', solved: true, split: true, priced: true, md: true, total: true }

async function script(a: Act<S>) {
  // The order as it stands: six at $50.00, $300.00
  await a.wait(1200)
  a.mark('open')
  await a.set({ press: 'more' })
  await a.wait(160)
  await a.set({ press: '', open: true })
  await a.wait(1000)
  // One unit of the six
  a.mark('qty')
  await a.set({ focus: 'qty' })
  await a.wait(260)
  await a.set({ qty: 1 })
  await a.wait(800)
  // "Twenty percent": typed as it was said, the other two follow at once
  a.mark('type')
  await a.set({ focus: 'pct' })
  await a.wait(380)
  await a.set({ pct: '2' })
  await a.wait(150)
  await a.set({ pct: '20', solved: true })
  await a.wait(1600)
  // Apply: the unit leaves its line, then each number that depends on it
  a.mark('apply')
  await a.set({ press: 'apply', focus: '' })
  await a.wait(170)
  await a.set({ press: '', split: true })
  await a.wait(700)
  await a.set({ priced: true })
  await a.wait(420)
  await a.set({ md: true })
  await a.wait(200)
  await a.set({ total: true })
  await a.wait(1500)
  a.mark('close')
  await a.set({ open: false })
  await a.wait(600)
  // The closed form empties out of sight, ready for the next time
  await a.snap({ qty: 6, pct: '', solved: false }, 'fly')
  // The result holds: five at $50.00, one at $40.00, $290.00
  await a.wait(2200)
  // Every markdown is reversible: the line's own menu takes it off, and the unit rejoins its line
  a.mark('remove')
  await a.set({ menu: true })
  await a.wait(520)
  await a.set({ pick: true })
  await a.wait(300)
  await a.set({ menu: false, pick: false })
  await a.wait(240)
  await a.set({ priced: false, md: false, total: false })
  await a.wait(380)
  await a.set({ split: false })
  await a.wait(900)
}

// Wide: where the fly-out's pointer sits on its left edge, in the fly-out's own
// pixels. It points at the line being marked down, then follows the unit that
// left it. From hero.css: stage 480, fly-out 300 tall (top 90); order 322 tall
// at first (top 79), 430 once split (top 25); header 56, line 88, new line 108.
const NOTCH = { line: 79 + 56 + 44 - 90, unit: 25 + 56 + 88 + 54 - 90 }

/** A cart line. `own` is the unit that left it: room for its discount, and the struck price. */
function Line({ qty, own, md, hl, open, lift, more }: { qty: number; own?: boolean; md?: boolean; hl?: boolean; open?: boolean; lift?: boolean; more?: string }) {
  return (
    <div className="ou-row" data-own={own || undefined} data-md={md || undefined} data-hl={hl || undefined} data-lift={lift || undefined}>
      <Thumb src={PHOTO.bulb} size={60} />
      <div className="ou-info">
        <div className="pm-sku">SKU 1006 217 524</div>
        <div className="ou-name"><b>Philips</b> Hue A19 <span className="ou-long">Smart </span>Bulb</div>
        <div className="px-price" data-md={md || undefined}>
          <span className="pm-was" data-struck={md || undefined}>$50.00</span>
          <span className="px-slot">
            <span className="px-each"><i>each</i></span>
            <span className="px-new"><b>$40.00</b> <i>each</i></span>
          </span>
        </div>
        {own && <div className="ou-disc" data-show={md || undefined}>$10.00 discount (Damaged)</div>}
      </div>
      <div className="ou-qty">
        <Minus size={16} strokeWidth={2.25} />
        <span><Count value={qty} duration={520} /></span>
        <Plus size={16} strokeWidth={2.25} />
      </div>
      <span className="ou-more" data-target={more} data-open={open || undefined}><EllipsisVertical size={20} strokeWidth={2} /></span>
    </div>
  )
}

function Flyout({ s, notch }: { s: S; notch?: number }) {
  return (
    <div className="ou-fly" data-target="fly" data-show={s.open || undefined} style={notch === undefined ? undefined : { ['--notch' as string]: `${notch}px` }}>
      <div className="ou-fly__body">
        <div className="ou-fly__title">Apply markdown<X size={20} strokeWidth={2} className="ou-x" /></div>
        <div className="ou-pair">
          <div className="ou-f">
            <span className="ou-f__label">Reason for Markdown</span>
            <div className="ou-f__box">6 - Damaged<Chev /></div>
          </div>
          <div className="ou-f" data-focus={s.focus === 'qty' || undefined}>
            <span className="ou-f__label">Qty (of 6)</span>
            <div className="ou-f__box"><Count value={s.qty} duration={480} /></div>
          </div>
        </div>
        {/* Three ways to say one markdown: type any, the other two follow */}
        <div className="ou-trio">
          <div className="ou-f" data-focus={s.focus === 'pct' || undefined}>
            <span className="ou-f__label">Percent off</span>
            <div className="ou-f__box">
              <span className="ou-f__val" data-on={s.pct ? true : undefined}>{s.pct || '0'}</span>
              <span className="ou-caret" data-on={s.focus === 'pct' || undefined} key={s.pct} />
              <span className="ou-f__unit">%</span>
            </div>
          </div>
          <div className="ou-f" data-solved={s.solved || undefined}>
            <span className="ou-f__label">Dollars off</span>
            <div className="ou-f__box"><span className="ou-f__val" data-on={s.solved || undefined}>$<Roll>{s.solved ? '10.00' : '0.00'}</Roll></span></div>
          </div>
          <div className="ou-f" data-solved={s.solved || undefined}>
            <span className="ou-f__label">New price</span>
            <div className="ou-f__box"><span className="ou-f__val" data-on={s.solved || undefined}>$<Roll>{s.solved ? '40.00' : '50.00'}</Roll></span></div>
          </div>
        </div>
      </div>
      <div className="ou-fly__foot">
        <div className="pm-btn pm-btn--outline">Cancel</div>
        <div className="pm-btn pm-btn--solid" data-press={s.press === 'apply' || undefined}>Apply</div>
      </div>
    </div>
  )
}

const LABEL =
  'Order Up, sample data. One of six $50.00 light bulbs is damaged. Without leaving the order, the associate opens Apply markdown beside the line, sets it to 1 of 6 and enters 20 percent off; the form shows that as $10.00 off and a new price of $40.00. The line splits into five at $50.00 and one at $40.00, and the order total goes from $300.00 to $290.00.'

export default function PriceMarkdown() {
  return (
    <div role="img" aria-label={LABEL}>
      <Stage<S> width={960} height={480} compact={{ below: 640, width: 358, height: 666 }} initial={initial} poster={poster} script={script} seen={0.6} accent={ACCENT} className="pm pmx">
        {(s, rect, layout: Layout) => {
          const compact = layout === 'compact'
          const more = rect('unit-more')
          return (
            <>
              <div className="ou" data-layout={layout} data-open={s.open || undefined}>
                <div className="ou-order">
                  <div className="ou-items">
                    <div className="ou-head">Shopping Cart</div>
                    <Line qty={s.split ? 5 : 6} hl={s.open && !s.split} open={s.press === 'more' || (s.open && !s.split)} lift={s.split && !s.priced} />
                    <div className="ou-twin" data-open={s.split || undefined}>
                      <Line own qty={1} md={s.priced} hl={s.open && s.split} open={(s.open && s.split) || s.menu} more="unit-more" />
                    </div>
                  </div>
                  {compact && <div className="ou-flyslot"><Flyout s={s} /></div>}
                  <div className="ou-sum">
                    <div className="pm-line"><span>6 items</span><span>$300.00</span></div>
                    <div className="pm-line ou-md" data-on={s.md || undefined}><span>Markdown</span><span><Roll>{s.md ? '−$10.00' : '$0.00'}</Roll></span></div>
                    <div className="pm-dots" />
                    <div className="pm-line pm-line--total"><span>Order total</span><Count value={s.total ? 290 : 300} format={money} /></div>
                    {!compact && <div className="pm-btn pm-btn--solid ou-place">Place order</div>}
                  </div>
                </div>
                {!compact && <Flyout s={s} notch={s.split ? NOTCH.unit : NOTCH.line} />}
              </div>
              <Popover show={s.menu} origin="top right" className="pm-menu ou-menu" style={{ left: more.x + more.width - 200, top: more.y + more.height + 4, width: 200 }}>
                <Menu items={['Edit markdown', 'Remove markdown']} value={s.pick ? 1 : undefined} />
              </Popover>
            </>
          )
        }}
      </Stage>
    </div>
  )
}
