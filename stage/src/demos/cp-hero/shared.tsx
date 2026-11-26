import hd from './img/hd.svg'
import car from './img/car.webp'
import '../price-markdown/price-markdown.css'
import './cp.css'

// Shared bits for the Curbside pickup demos: the Home Depot ready-for-pickup
// email (logo, car icon, ETA chips, "I'm here"), and the app notification.
// Orange stays on the one action; everything else is ink and paper.
export const ACCENT = '#e96b2d'
export const HD = hd
export const CAR = car
export const ETAS = ['10 min', '15 min', '20 min', '30 min']

export function Chips({ sel, target }: { sel: string; target?: boolean }) {
  return (
    <div className="cp-chips">
      {ETAS.map((e) => (
        <span key={e} className="cp-chip" data-on={sel === e || undefined} data-target={target ? `eta-${e.split(' ')[0]}` : undefined} data-cursor="pointer">
          {e}
        </span>
      ))}
    </div>
  )
}

export function Check({ size = 28 }: { size?: number }) {
  return (
    <svg className="cp-check" width={size} height={size} viewBox="0 0 28 28" aria-hidden>
      <circle cx="14" cy="14" r="14" fill="#2e8540" />
      <path d="M8 14.5l4 4 8-9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
