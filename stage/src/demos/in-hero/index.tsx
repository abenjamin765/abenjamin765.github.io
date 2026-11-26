import { Stage, type Act, type Layout } from '../../../kit'
import { ACCENT, JobRow, MutedRow } from './shared'

// One stale job post on an employer's list. They press Refresh this job, change
// the one meaningful field (pay), and the same post gets a Refreshed chip with
// views climbing. The original is kept; no duplicate appears. Undo is the reset.

type S = { mode: 'eligible' | 'edit' | 'done'; draft: string; focus: boolean; fresh: boolean }
const OLD = '$16–$18 an hour'
const NEW = '$18–$20 an hour'
const initial: S = { mode: 'eligible', draft: OLD, focus: false, fresh: false }
const poster: S = { mode: 'done', draft: NEW, focus: false, fresh: true }

const REST: Record<Layout, { x: number; y: number }> = { wide: { x: 700, y: 120 }, compact: { x: 300, y: 80 } }

async function script(a: Act<S>) {
  const rest = REST[a.layout]
  await a.wait(900)
  await a.click('refresh')
  await a.set({ mode: 'edit' })
  await a.wait(500)
  await a.click({ at: 'pay', x: 0.5, y: 0.5 })
  await a.set({ draft: '', focus: true })
  await a.type('draft', NEW, { interval: 70 })
  await a.wait(500)
  await a.click('submit')
  await a.set({ mode: 'done', focus: false, fresh: true })
  await a.move(rest, { duration: 600 })
  await a.wait(3600)
  await a.click('undo')
  await a.set({ mode: 'eligible', fresh: false, draft: OLD })
  await a.move(rest, { duration: 500 })
  await a.wait(800)
}

export default function InHero() {
  return (
    <Stage<S> width={960} height={480} compact={{ below: 640, width: 358, height: 470 }} initial={initial} poster={poster} script={script} accent={ACCENT} cursor={{ at: { wide: REST.wide, compact: REST.compact } }} className="jr">
      {(s, _r, layout) => {
        const compact = layout === 'compact'
        const foot = (
          <div className="jr-foot">
            <div className="jr-layer" data-on={s.mode === 'eligible' || undefined}>
              {!compact && <i className="jr-info">i</i>}
              <p><b>This job is eligible for a refresh.</b> Update it to bring it back to the top of search.</p>
              <span className="jr-btn" data-target="refresh" data-cursor="pointer">Refresh this job</span>
            </div>
            <div className="jr-layer" data-on={s.mode === 'edit' || undefined}>
              <span className="jr-lab">Update pay</span>
              <span className="jr-input" data-target="pay" data-cursor="ibeam" data-focused={s.focus || undefined}>{s.draft}</span>
              <p />
              <div className="jr-btnrow" style={{ display: 'flex', gap: 10 }}>
                <span className="jr-btn jr-btn--ghost">Cancel</span>
                <span className="jr-btn" data-target="submit" data-cursor="pointer">Refresh job</span>
              </div>
            </div>
            <div className="jr-layer" data-on={s.mode === 'done' || undefined}>
              {!compact && <i className="jr-info" style={{ background: 'var(--jr-green)' }}>✓</i>}
              <p><b>Refreshed.</b> Your original post stays live. No duplicate needed.</p>
              <span className="jr-link" data-target="undo" data-cursor="pointer">Undo</span>
            </div>
          </div>
        )
        return (
          <div className="jr-list" style={compact ? { left: 16, top: 44, width: 326 } : { left: 40, top: 60, width: 880 }}>
            {!compact && <div className="jr-colhead"><span>Job</span><span>Views</span><span>Trend</span><span>Status</span></div>}
            <JobRow fresh={s.fresh} compact={compact} foot={foot} />
            <MutedRow compact={compact} title="Line Cook" meta="Austin, TX · $17–$19 an hour" age="Posted 12 days ago" views={92} />
          </div>
        )
      }}
    </Stage>
  )
}
