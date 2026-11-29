import { Stage, type Act } from '../../../kit'
import { ACCENT } from '../az-hero/shared'
import './tone.css'

// "Inform, don't discipline": the same event, framed two ways, as excerpts
// rather than an app. The warning on the left, the guidance on the right; two
// annotations underline what changed: the consequence language, then the next
// step it was missing. No cursor: the copy is the behavior. Plays once, holds.

type S = { n: number }
async function script(a: Act<S>) {
  await a.wait(600)
  await a.set({ n: 1 })
  await a.wait(700)
  await a.set({ n: 2 })
}

export default function AzTone() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 480, width: 342, height: 300 }} initial={{ n: 0 }} poster={{ n: 2 }} script={script} play="once" accent={ACCENT} className="az azx">
      {(s) => (
        <div className="azx-pair" data-n={s.n}>
          <figure className="azx-ex azx-ex--warn">
            <figcaption>Before · warning</figcaption>
            <p className="azx-subj">Claim filed on your account</p>
            <p className="azx-line">A customer was refunded. <mark className="azx-hit" data-on={s.n >= 1 || undefined}>This affects your account.</mark></p>
            <span className="azx-gap" data-on={s.n >= 2 || undefined}>No next step</span>
          </figure>
          <figure className="azx-ex azx-ex--ok">
            <figcaption>After · guidance</figcaption>
            <p className="azx-subj">Your first A-to-z claim: what to know</p>
            <p className="azx-line">A customer was refunded. <mark className="azx-hit" data-on={s.n >= 1 || undefined}>Here is what it means</mark> <mark className="azx-hit azx-hit--2" data-on={s.n >= 2 || undefined}>and what to do next.</mark></p>
          </figure>
        </div>
      )}
    </Stage>
  )
}
