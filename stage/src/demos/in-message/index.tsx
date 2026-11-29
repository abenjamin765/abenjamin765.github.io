import { Roll, Stage, type Act } from '../../../kit'
import { ACCENT } from '../in-hero/shared'
import '../in-hero/jr.css'

// "Put the action on the post": the eligibility message sits under the job it
// is about. Pressing it adds a refresh date to the same row; Undo is the reset.

type S = { done: boolean }

async function script(a: Act<S>) {
  await a.wait(1400)
  await a.click('go')
  await a.set({ done: true })
  await a.wait(2800)
  await a.click('undo')
  await a.set({ done: false })
  await a.move({ x: 250, y: 60 }, { duration: 500 })
  await a.wait(500)
}

export default function InMessage() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 480, width: 342, height: 300 }} initial={{ done: false }} poster={{ done: true }} script={script} accent={ACCENT} cursor={{ at: { x: 250, y: 60 } }} className="jr jr-tile">
      {(s) => (
        <div className="jr-t-row" style={{ left: 16, top: 24, width: 308, height: 340, padding: 0 }}>
          <div style={{ padding: '16px 16px 14px' }}>
            <div className="jr-title">Customer Service Representative</div>
            <div className="jr-meta">Remote</div>
            <div className="jr-meta" style={{ marginTop: 6, fontWeight: 600 }}><Roll>{s.done ? 'Refreshed: today' : 'Posted: April 1, 2024'}</Roll></div>
          </div>
          <div style={{ background: '#eef1fb', borderTop: '1px solid #d7dcf0', height: 150, padding: '14px 16px', position: 'relative', fontSize: 14, lineHeight: 1.4 }}>
            <div className="jr-layer" data-on={!s.done || undefined} style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '14px 16px', gap: 10, justifyContent: 'flex-start', fontSize: 14 }}>
              <span><b>This job is eligible for a refresh.</b> Select Refresh this job to add a refresh date to your job post.</span>
              <span className="jr-btn" data-target="go" data-cursor="pointer">Refresh this job</span>
            </div>
            <div className="jr-layer" data-on={s.done || undefined} style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '14px 16px', gap: 10, justifyContent: 'flex-start', fontSize: 14 }}>
              <span><b>Refresh date added.</b> Same post, newly relevant. No copy to clean up.</span>
              <span className="jr-link" data-target="undo" data-cursor="pointer">Undo</span>
            </div>
          </div>
        </div>
      )}
    </Stage>
  )
}
