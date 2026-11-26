import { Check } from 'lucide-react'
import './az.css'

export const ACCENT = '#2c5d7c'
export { Check }

/** Two-option segmented switch with a sliding thumb. `on` is the index; targets are data-target names. */
export function Seg({ labels, on, targets, widths }: { labels: string[]; on: number; targets: string[]; widths: number[] }) {
  const x = widths.slice(0, on).reduce((a, b) => a + b, 0)
  return (
    <div className="az-seg">
      <i style={{ width: widths[on], transform: `translateX(${x}px)` }} />
      {labels.map((l, i) => (
        <span key={l} data-on={i === on || undefined} data-target={targets[i]} data-cursor="pointer" style={{ width: widths[i], boxSizing: 'border-box', textAlign: 'center' }}>{l}</span>
      ))}
    </div>
  )
}

export const WALL = [
  'Dear Seller, we are writing to inform you that a customer has submitted an A-to-z Guarantee claim regarding order 114-2096341, and that a refund of $32.40 has been issued to the customer because we did not receive a response from you in the time allowed. Claims of this kind are recorded against your selling account and are included in the calculation of your Order Defect Rate, which is one of the measures we use to evaluate your performance as a seller.',
  'Please review the claim details in your account. Depending on the circumstances, this claim may be eligible for reimbursement. Eligibility is determined by the program terms, which include limitations that vary by circumstance. To reduce the likelihood of future claims, we recommend responding to customer messages promptly, cancelling orders for items that are out of stock, and making sure that your product detail pages are accurate and complete. Thank you for selling with us.',
  'If you believe this claim was filed in error, you may submit an appeal through your account within the period stated in the program terms. Appeals are reviewed in the order received.',
]

/** Two lines in one box: the old one fades out fully, then the new one fades in. Wraps, never clips. */
export function FadeSwap({ texts, on, height }: { texts: [string, string]; on: 0 | 1; height: number }) {
  return (
    <span style={{ position: 'relative', display: 'block', height }}>
      {texts.map((t, i) => (
        <span key={t} style={{ position: 'absolute', inset: 0, opacity: on === i ? 1 : 0, transition: on === i ? 'opacity .25s ease .15s' : 'opacity .12s ease' }}>{t}</span>
      ))}
    </span>
  )
}
