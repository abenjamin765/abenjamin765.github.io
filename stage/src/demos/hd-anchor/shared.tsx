import type { CSSProperties } from 'react'
import { ChevronDown, EllipsisVertical, X } from 'lucide-react'
import { Collapse, Field, Roll } from '../../../kit'
import bulb from './img/bulb.webp'
import thermostat from './img/thermostat.webp'
import speaker from './img/speaker.webp'
import bridge from './img/bridge.webp'
import doorbell from './img/doorbell.webp'
import '../price-markdown/price-markdown.css'
import './tiles.css'

// Shared bits for the Order Up demos: the product photos and names from the
// case study, the cart row, and the slide-20 Apply markdown panel.
export const ACCENT = '#e96b2d'
export const PHOTO = { bulb, thermostat, speaker, bridge, doorbell }
export const NAME = 'Philips Hue White and Color Ambiance A19 LED 60W Equivalent Dimmable'
export const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
export const adjFmt = (n: number) => `(${money(Math.abs(n))})`

export function Thumb({ src, size = 64, alt = '' }: { src: string; size?: number; alt?: string }) {
  return (
    <span className="pm-photo" style={{ width: size, height: size }}>
      <img src={src} alt={alt} draggable={false} />
    </span>
  )
}

type DataProps = Record<`data-${string}`, unknown>

/** The cart row for the bulb. `md` adds the green discount line and the struck price; `hl` the active-row highlight. */
export function BulbRow({ md, open, hl, compact, name = NAME, style, ...rest }: { md?: boolean; open?: boolean; hl?: boolean; compact?: boolean; name?: string; style?: CSSProperties } & DataProps) {
  return (
    <div className="hd-row" data-hl={hl || undefined} data-compact={compact || undefined} style={style} {...rest}>
      <Thumb src={bulb} size={compact ? 52 : 64} alt="Philips Hue bulb" />
      <div className="pm-info">
        <div className="pm-sku">SKU 1006 217 524</div>
        <div className="pm-name">{name}</div>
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
        <EllipsisVertical size={20} strokeWidth={2} />
      </span>
    </div>
  )
}

/** A muted real row (photo, name, price). */
export function MutedRow({ img, name, sku, price, qty, compact, style }: { img: string; name: string; sku: string; price: string; qty: string; compact?: boolean; style?: CSSProperties }) {
  return (
    <div className="hd-row hd-row--muted" data-compact={compact || undefined} style={style}>
      <Thumb src={img} size={compact ? 52 : 64} />
      <div className="pm-info">
        <div className="pm-sku">{sku}</div>
        <div className="pm-name">{name}</div>
      </div>
      <div className="pm-price">
        <span>{price}</span>
        <span className="pm-each">each</span>
      </div>
      <span className="pm-more pm-more--quiet"><EllipsisVertical size={20} strokeWidth={2} /></span>
      <span className="hd-qty">{qty}</span>
    </div>
  )
}

export const Chev = () => <ChevronDown size={16} strokeWidth={2.5} className="pm-chev" />

/** The slide-20 Apply markdown panel, with the item preview. */
export function FlyBody({
  reason,
  amount,
  priced,
  typing,
  compact,
  tile,
  reasonTarget,
  amountTarget,
  closeTarget,
  applyTarget,
  applied,
}: {
  reason: string
  amount: string
  priced: boolean
  typing?: boolean
  compact?: boolean
  /** Tile crop: title, reason, amount, preview, buttons. */
  tile?: boolean
  reasonTarget?: string
  amountTarget?: string
  closeTarget?: string
  applyTarget?: string
  /** When given, the Apply button confirms on itself (Apply to Applied). */
  applied?: boolean
}) {
  const amountField = (
    <Field
      label={compact ? 'Amount' : 'Amount'}
      value={amount}
      focused={typing}
      placeholder="0.00"
      leading={<span className="pm-dollar">$</span>}
      box={amountTarget ? { 'data-target': amountTarget } : undefined}
    />
  )
  return (
    <>
      <div className="pm-fly__body">
        <div className="pm-fly__title" data-tile={tile || undefined}>
          {!tile && 'Apply markdown'}
          <span className="hd-x" data-target={closeTarget} data-cursor="pointer"><X size={20} strokeWidth={2} /></span>
        </div>
        <Field label="Reason for Markdown" value={reason} placeholder="Select a reason" trailing={<Chev />} box={reasonTarget ? { 'data-target': reasonTarget, 'data-cursor': 'pointer' } : undefined} />
        {tile ? (
          amountField
        ) : compact ? (
          <div className="pm-fly__pair">
            {amountField}
            <Field label="Qty (of 6)" value="6" />
          </div>
        ) : (
          <div className="pm-fly__trio">
            <Field label="Markdown type" value="Dollar amount" trailing={<Chev />} />
            {amountField}
            <Field label="Qty (of 6)" value="6" />
          </div>
        )}
      </div>
      <div className="pm-fly__preview">
        <Thumb src={bulb} size={48} />
        <div className="pm-fly__ptext">
          <div className="pm-pname">Philips Hue White and Color Ambiance A19 LED 60W Equivalent</div>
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
        <div className="pm-btn pm-btn--solid" data-target={applyTarget}>{applied === undefined ? 'Apply' : <Roll variant="fade">{applied ? 'Applied' : 'Apply'}</Roll>}</div>
      </div>
    </>
  )
}
