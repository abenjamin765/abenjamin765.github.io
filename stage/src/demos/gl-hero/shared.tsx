import type { ReactNode } from 'react'
import './shared.css'

export const ACCENT = '#29a383'

/** Two or more values stacked in one slot; `at` picks the visible one, earlier ones leave upward. */
export function Swap({ at, children, className }: { at: number; children: ReactNode[]; className?: string }) {
  return (
    <span className={`gl-swap ${className ?? ''}`}>
      {children.map((c, i) => (
        <span key={i} data-hide={i > at || undefined} data-gone={i < at || undefined}>{c}</span>
      ))}
    </span>
  )
}

export const Btn = ({ children, kind, target, hover }: { children: ReactNode; kind?: 'soft' | 'off' | 'line' | 'ghost'; target?: string; hover?: boolean }) => (
  <span className={`gl-btn${kind ? ` gl-btn--${kind}` : ''}`} data-target={target} data-cursor="pointer" data-hover={hover || undefined}>{children}</span>
)
