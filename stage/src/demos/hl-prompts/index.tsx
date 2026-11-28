import { Stage, type Act } from '../../../kit'
import { Avatar } from '../hl-hero/shared'
import '../hl-hero/shared.css'
import '../hl-hero/tile.css'

// Decision: ask where the work is stuck, do not wait to be asked. The mentor's
// generic invitation is struck, then the prompts she was trained to ask appear
// under it one by one, so the card ends on all three asks. Reset: the asks fade
// and the invitation returns. The original prompts weren't kept; these are the
// examples written for the case page, which says so beside the tile.
type S = { strike: boolean; n: number; out: boolean }
const OLD = 'Let us know if you need help.'
const PROMPTS = ['Where did you get stuck?', 'How do you feel about the last module?', 'What are you working through now?']

async function script(a: Act<S>) {
  await a.wait(1000)
  await a.set({ strike: true })
  await a.wait(700)
  for (let n = 1; n <= PROMPTS.length; n++) { await a.set({ n }); await a.wait(1200) }
  await a.wait(1800)
  await a.set({ out: true })
  await a.wait(300)
  await a.set({ n: 0, strike: false, out: false })
  await a.wait(500)
}

export default function HlPrompts() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 600, width: 342, height: 300 }} initial={{ strike: false, n: 0, out: false }} poster={{ strike: true, n: 3, out: false }} script={script} play="loop" className="hl ht">
      {(s) => (
        <div className="hl-page ht-page ht-page--n hp-page">
          <div className="hp-who"><Avatar n="P" />Priya<em>Mentor</em></div>
          <p className="hp-old" data-strike={s.strike || undefined}>{OLD}</p>
          <ul className="hp-asks">
            {PROMPTS.map((t, k) => <li key={t} data-on={(s.n > k && !s.out) || undefined}>{t}</li>)}
          </ul>
        </div>
      )}
    </Stage>
  )
}
