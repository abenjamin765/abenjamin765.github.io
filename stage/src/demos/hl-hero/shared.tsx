export const ACCENT = '#f96302'

export const Avatar = ({ n }: { n: string }) => <span className="hl-av">{n[0]}</span>
export const Pill = ({ k, children }: { k: 'stuck' | 'ok'; children: React.ReactNode }) => (
  <span className="hl-pill" data-k={k}><i />{children}</span>
)
