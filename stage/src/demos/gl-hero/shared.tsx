import type { ReactNode } from 'react'
import './shared.css'

export const ACCENT = '#2d55e8'

/** Status pill: two labels in one pill, the width eases between them. */
export function Pill({ a, b, bad, wa, wb }: { a: string; b: string; bad: boolean; wa: number; wb: number }) {
  return (
    <span className="gl-pill" data-bad={bad || undefined} style={{ width: bad ? wb : wa }}>
      <span className="gl-pill__a"><i className="gl-dot" />{a}</span>
      <span className="gl-pill__b"><i className="gl-dot" />{b}</span>
    </span>
  )
}

export const Btn = ({ children, ghost, target, hover }: { children: ReactNode; ghost?: boolean; target?: string; hover?: boolean }) => (
  <span className={`gl-btn${ghost ? ' gl-btn--ghost' : ''}`} data-target={target} data-cursor="pointer" data-hover={hover || undefined}>{children}</span>
)
