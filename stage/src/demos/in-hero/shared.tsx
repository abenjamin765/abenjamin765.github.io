import type { CSSProperties } from 'react'
import { EllipsisVertical } from 'lucide-react'
import { Roll } from '../../../kit'
import './jr.css'

// Shared Indeed employer-tool bits: the job row, its stats, and the bar trend.
export const ACCENT = '#2557a7'
export const STALE = [38, 34, 30, 26, 20, 16, 12]
export const FRESH = [38, 34, 30, 26, 20, 34, 52]

export function Bars({ fresh }: { fresh: boolean }) {
  return (
    <div className="jr-bars" data-fresh={fresh || undefined} aria-hidden>
      {(fresh ? FRESH : STALE).map((h, i) => <i key={i} style={{ ['--h' as string]: `${h}px`, ['--i' as string]: i } as CSSProperties} />)}
    </div>
  )
}

/** The focal job row: title, pay, age chip, views, trend, status, and a foot slot. */
export function JobRow({ fresh, compact, foot, style }: { fresh: boolean; compact?: boolean; foot?: React.ReactNode; style?: CSSProperties }) {
  const stat = (
    <div>
      <div className="jr-views"><Roll>{fresh ? "126" : "48"}</Roll></div>
      <div className="jr-statlabel">views, last 7 days</div>
      <div className="jr-delta" data-fresh={fresh || undefined}><Roll>{fresh ? '▲ 164% since refresh' : '▼ 41% vs last week'}</Roll></div>
    </div>
  )
  return (
    <div className="jr-row" data-compact={compact || undefined} style={style}>
      <div>
        <div className="jr-title">Customer Service Representative</div>
        <div className="jr-meta"><span>Remote ·</span><Roll>{fresh ? '$18–$20 an hour' : '$16–$18 an hour'}</Roll></div>
        <div className="jr-age" data-fresh={fresh || undefined}><Roll>{fresh ? 'Refreshed today' : 'Posted 30+ days ago'}</Roll></div>
      </div>
      {compact ? <span className="jr-more"><EllipsisVertical size={20} /></span> : null}
      {compact ? <div className="jr-side">{stat}<div style={{ width: 120 }}><Bars fresh={fresh} /></div></div> : <>{stat}<Bars fresh={fresh} /><span className="jr-status">Open</span></>}
      {foot}
    </div>
  )
}

export function MutedRow({ title, meta, age, views, compact }: { title: string; meta: string; age: string; views: number; compact?: boolean }) {
  return (
    <div className="jr-row jr-row--muted" data-compact={compact || undefined}>
      <div>
        <div className="jr-title">{title}</div>
        <div className="jr-meta">{meta}</div>
        <div className="jr-age">{age}</div>
      </div>
      {compact ? <span className="jr-more"><EllipsisVertical size={20} /></span> : <><div><div className="jr-views">{views}</div><div className="jr-statlabel">views, last 7 days</div></div><Bars fresh={false} /><span className="jr-status">Open</span></>}
    </div>
  )
}
