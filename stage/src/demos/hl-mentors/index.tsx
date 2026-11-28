import { FileText } from 'lucide-react'
import { Stage, type Act } from '../../../kit'
import '../hl-hero/shared.css'
import '../hl-hero/tile.css'

// Decision: returning mentors train the next ones. Priya's updated guide
// travels to each new mentor, who becomes Trained; it returns to her for the
// next round and the chips roll back.
type S = { at: number; t1: boolean; t2: boolean }
const ROWS = [['Priya', 'ret'], ['Sam', 'new'], ['Lee', 'new']] as const
const Y = [26, 106, 186]

async function script(a: Act<S>) {
  await a.wait(900)
  await a.set({ at: 1 })
  await a.wait(500)
  await a.set({ t1: true })
  await a.wait(1100)
  await a.set({ at: 2 })
  await a.wait(500)
  await a.set({ t2: true })
  await a.wait(2300)
  await a.set({ at: 0 })
  await a.wait(500)
  await a.set({ t1: false })
  await a.wait(100)
  await a.set({ t2: false })
  await a.wait(400)
}

export default function HlMentors() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 600, width: 342, height: 300 }} initial={{ at: 0, t1: false, t2: false }} poster={{ at: 2, t1: true, t2: true }} script={script} play="loop" className="hl ht">
      {(s) => (
        <div className="hl-page ht-page ht-page--n" style={{ padding: 0 }}>
          {ROWS.map(([n, k], i) => {
            const ok = (i === 1 && s.t1) || (i === 2 && s.t2)
            return (
              <div key={n}>
                {i > 0 && <div className="hm-sep" style={{ top: Y[i] - 12 }} />}
                <div className="hm-row" style={{ top: Y[i] }}>
                  <span className="hl-av">{n[0]}</span>
                  <span className="nm">{n}<span className="hm-chip" data-k={ok ? 'ok' : k}>{ok ? 'Trained' : k === 'ret' ? 'Returning' : 'New mentor'}</span></span>
                  <span className="hm-slot" />
                </div>
              </div>
            )
          })}
          <div className="hm-doc" style={{ top: Y[0] + 12, transform: `translateY(${Y[s.at] - Y[0]}px)` }}><FileText size={16} />Guide</div>
        </div>
      )}
    </Stage>
  )
}
