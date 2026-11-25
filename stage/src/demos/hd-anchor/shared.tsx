import type { CSSProperties } from 'react'
import { ChevronDown, EllipsisVertical, Lightbulb, X } from 'lucide-react'
import { Bar, Collapse, Field } from '../../../kit'
import '../price-markdown/price-markdown.css'
import './tiles.css'

// Shared bits for the Order Up decision tiles (look from the price-markdown hero).
export const NAME = 'Philips Hue White and Color Ambiance A19 LED 60W Equivalent Dimmable…'
export const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
export const adjFmt = (n: number) => `(${money(Math.abs(n))})`
export const ACCENT = '#e96b2d'

/** A cart row card: thumb, name, price, more. `md` shows the markdown, `hl` the anchored highlight. */
export function CartRow({ md, open, hl, compact, style, ...rest }: { md?: boolean; open?: boolean; hl?: boolean; compact?: boolean; style?: CSSProperties } & Record<`data-${string}`, unknown>) {
  return (
    <div className="hd-row" data-hl={hl || undefined} data-compact={compact || undefined} style={style} {...rest}>
      <span className="pm-tile pm-tile--bulb hd-thumb"><Lightbulb size={46} strokeWidth={1.1} /></span>
      <div className="pm-info">
        <div className="pm-sku">SKU 1006 217 524</div>
        <div className="pm-name">{compact ? 'Philips Hue A19 LED bulb' : NAME}</div>
        <Collapse open={!!md}>
          <div className="pm-disc">$5.00 discount (Damaged)</div>
        </Collapse>
      </div>
      <div className="pm-price">
        <span className="pm-was" data-struck={md || undefined}>$50.00</span>
        <span className="pm-now" data-show={md || undefined}>$45.00</span>
        <span className="pm-each">each</span>
      </div>
      <span className="pm-more" data-target="more" data-cursor="pointer" data-open={open || undefined}>
        <EllipsisVertical size={18} strokeWidth={2} />
      </span>
    </div>
  )
}

export function QuietRow({ style }: { style?: CSSProperties }) {
  return (
    <div className="hd-row hd-row--quiet" style={style}>
      <Bar className="pm-tile hd-thumb" w={56} h={56} r={3} tone={2} />
      <div className="pm-info">
        <Bar w={70} h={5} tone={2} />
        <Bar w={150} h={8} tone={3} style={{ marginTop: 9 }} />
        <Bar w={110} h={8} tone={2} style={{ marginTop: 7 }} />
      </div>
      <div className="pm-price"><Bar w={54} h={8} tone={3} /></div>
      <span className="pm-more pm-more--quiet"><EllipsisVertical size={18} strokeWidth={2} /></span>
    </div>
  )
}

/** The slide-20 Apply markdown panel body. */
export function FlyBody({ reason, amount, priced, closeTarget, lite }: { reason: string; amount: string; priced: boolean; closeTarget?: string; lite?: boolean }) {
  return (
    <>
      <div className="pm-fly__body">
        <div className="pm-fly__title">
          Apply markdown
          <span className="hd-x" data-target={closeTarget} data-cursor="pointer"><X size={18} strokeWidth={2} /></span>
        </div>
        <Field label="Reason for Markdown" value={reason} trailing={<ChevronDown size={15} strokeWidth={2.5} className="pm-chev" />} />
        {!lite && <Field label="Markdown type" value="Dollar amount" trailing={<ChevronDown size={15} strokeWidth={2.5} className="pm-chev" />} />}
        <div className="pm-fly__pair">
          <Field label="Amount" value={amount} placeholder="0.00" leading={<span className="pm-dollar">$</span>} />
          <Field label="Qty (of 6)" value="6" />
        </div>
      </div>
      {!lite && (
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
      )}
      <div className="pm-fly__foot">
        <div className="pm-btn pm-btn--outline">Cancel</div>
        <div className="pm-btn pm-btn--solid">Apply</div>
      </div>
    </>
  )
}
