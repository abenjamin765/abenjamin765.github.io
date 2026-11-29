import { Stage, type Act } from '../../../kit'
import '../hl-hero/shared.css'
import './ask.css'

// Decision: mentors ask first. Editorial, not product UI: the old invitation,
// the burden it put on the intern (struck), then the question mentors were
// trained to ask. The slide captions it as a representative example; the
// original prompts weren't kept. Plays once in about 2.5s and holds.
type S = { strike: boolean; ask: boolean }

async function script(a: Act<S>) {
  await a.wait(700)
  await a.set({ strike: true })
  await a.wait(600)
  await a.set({ ask: true })
}

export default function HlPrompts() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 600, width: 342, height: 300 }} initial={{ strike: false, ask: false }} poster={{ strike: true, ask: true }} script={script} play="once" className="hl hla">
      {(s) => (
        <div className="hla-page">
          <p className="hla-k">Before</p>
          <p className="hla-old">“Let us know if you need help.”</p>
          <p className="hla-burden" data-strike={s.strike || undefined}>The intern has to ask.</p>
          <div className="hla-new" data-on={s.ask || undefined}>
            <p className="hla-k hla-k--or">Mentor asks first</p>
            <p className="hla-ask">“Where is the work stuck?”</p>
          </div>
        </div>
      )}
    </Stage>
  )
}
