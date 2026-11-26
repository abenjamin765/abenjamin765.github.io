import { Check } from 'lucide-react'
import { Stage, type Act } from '../../../kit'
import { Pill } from '../hl-hero/shared'
import '../hl-hero/shared.css'
import '../hl-hero/tile.css'

// Decision: learning comes before the deadline. The team's gate to Explore
// opens only when each concept is understood, so the third check waits on a
// mentor conversation while the demo date stays put. Reset: the next team's
// gate fades in fresh.
type S = { n: number; moved: boolean; out: boolean }
const ITEMS = ['Problem in our own words', 'Who it is for', 'Why it matters']

async function script(a: Act<S>) {
  await a.wait(900)
  await a.set({ n: 1 })
  await a.wait(900)
  await a.set({ n: 2 })
  await a.wait(1500)
  await a.set({ n: 3 })
  await a.wait(700)
  await a.set({ moved: true })
  await a.wait(2300)
  await a.set({ out: true })
  await a.wait(160)
  await a.set({ n: 0, moved: false })
  await a.set({ out: false })
  await a.wait(500)
}

export default function HlLearning() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 600, width: 342, height: 300 }} initial={{ n: 0, moved: false, out: false }} poster={{ n: 3, moved: true, out: false }} script={script} play="loop" className="hl ht">
      {(s) => (
        <div className="hl-page ht-page">
          <div className="ht-fade" data-out={s.out || undefined}>
            <div className="hg-top">Team 4<em>Demo day Fri</em></div>
            <div className="hg-steps"><span data-on>Frame</span><u /><span data-on={s.moved || undefined}>Explore</span><u /><span>Prototype</span><u /><span>Share</span></div>
            {ITEMS.map((t, i) => (
              <div key={t} className="hg-item" data-ok={s.n > i || undefined} data-warn={(i === 2 && s.n === 2) || undefined}>
                <span className="hg-ck"><Check size={14} strokeWidth={3.2} /></span>{t}
                {i === 2 && <Pill k="stuck">Talk it through</Pill>}
              </div>
            ))}
            <div className="hg-foot"><div className="hl-btn" data-off={s.n < 3 || undefined} data-done={s.moved || undefined}>{s.moved ? 'In Explore ✓' : 'Move to Explore'}</div></div>
          </div>
        </div>
      )}
    </Stage>
  )
}
