import { Stage, type Act } from '../../../kit'
import { ACCENT, Chips } from '../cp-hero/shared'
import '../cp-hero/tiles.css'

// "Ask for arrival time by email": picking a time in the email is what tells
// the store when to bring the order out. The note under the button holds its
// space from the first frame; it fills in as the customer answers.
type S = { eta: string; note: string }
const initial: S = { eta: '', note: '' }
const poster: S = { eta: '15 min', note: 'Store is getting your order ready' }

async function script(a: Act<S>) {
  await a.wait(900)
  await a.click('eta-15')
  await a.set({ eta: '15 min', note: 'Store is getting your order ready' })
  await a.wait(2600)
  await a.click('here')
  await a.set({ note: 'An associate is bringing it out' })
  await a.wait(2400)
  await a.set({ note: '' })
  await a.wait(350)
  await a.set({ eta: '' })
  await a.wait(300)
  await a.wait(500)
}

export default function CpEmail() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 480, width: 342, height: 300 }} initial={initial} poster={poster} script={script} accent={ACCENT} cursor={{ at: { wide: { x: 600, y: 260 }, compact: { x: 280, y: 250 } }, style: 'touch' }} className="pm cp">
      {(s, _r, layout) => (
        <div className="cpt-card cpe-card" data-layout={layout}>
          <h5>I’ll be there in…</h5>
          <Chips sel={s.eta} target />
          <div className="cp-here" data-target="here">I’m here</div>
          <div className="cpt-note" data-on={s.note ? true : undefined}><span className="cpt-dot" />{s.note || 'Store is getting your order ready'}</div>
        </div>
      )}
    </Stage>
  )
}
