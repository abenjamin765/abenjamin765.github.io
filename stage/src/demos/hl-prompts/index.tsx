import { Stage, type Act } from '../../../kit'
import { Avatar } from '../hl-hero/shared'
import '../hl-hero/shared.css'
import '../hl-hero/tile.css'

// Decision: ask where the work is stuck, do not wait to be asked. The generic
// invitation is struck, then the three training prompts replace it in place.
type S = { i: number; strike: boolean; out: boolean }
const OLD = 'Let us know if you need help.'
const PROMPTS = ['Where did you get stuck?', 'How do you feel about the last module?', 'What are you working through now?']

async function script(a: Act<S>) {
  const swap = async (i: number) => { await a.set({ out: true }); await a.wait(150); await a.set({ i, out: false }) }
  await a.wait(1000)
  await a.set({ strike: true })
  await a.wait(700)
  await swap(0)
  await a.wait(1700)
  await swap(1)
  await a.wait(1700)
  await swap(2)
  await a.wait(1700)
  await a.set({ out: true })
  await a.wait(150)
  await a.set({ i: -1, strike: false, out: false })
  await a.wait(500)
}

export default function HlPrompts() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 600, width: 342, height: 300 }} initial={{ i: -1, strike: false, out: false }} poster={{ i: 0, strike: true, out: false }} script={script} play="loop" className="hl ht">
      {(s) => (
        <div className="hl-page ht-page ht-page--n">
          <div className="hp-card ht-fade" data-out={s.out || undefined} data-old={s.i < 0 || undefined} data-strike={s.strike || undefined}>
            <Avatar n="P" /><p>{s.i < 0 ? OLD : PROMPTS[s.i]}</p>
          </div>
          <div className="hp-dots">{PROMPTS.map((_, k) => <i key={k} data-on={s.i === k || undefined} />)}</div>
        </div>
      )}
    </Stage>
  )
}
