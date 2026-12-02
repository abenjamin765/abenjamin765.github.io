import { ArrowRight, ArrowDown, Timer } from 'lucide-react'
import { Stage, type Act } from '../../../kit'
import './chat.css'

// The cooking step also appears in the closing illustration, where the two
// collaborators can point at the same material.
type Beat = 'sketch' | 'request' | 'return' | 'review'
const initial: { beat: Beat } = { beat: 'sketch' }
const poster: typeof initial = { beat: 'review' }

async function script(act: Act<typeof initial>) {
  await act.wait(1450)
  await act.set({ beat: 'request' })
  act.mark('request')
  await act.wait(2200)
  await act.set({ beat: 'return' })
  act.mark('return')
  await act.wait(1200)
  await act.set({ beat: 'review' })
  act.mark('review')
}

function CookingStep({ sketch, reviewed }: { sketch?: boolean; reviewed?: boolean }) {
  return (
    <div className="handoff__step" data-sketch={sketch || undefined}>
      <p className="handoff__step-label">Step 2 of 5</p>
      <h3>Simmer the lentils</h3>
      <p className="handoff__quantities">250 g red lentils<span> · </span>1 L water</p>
      <div className="handoff__timer" data-reviewed={reviewed || undefined}>
        <Timer size={sketch ? 21 : 14} strokeWidth={1.8} /><span>{sketch ? '25:00' : '25 min'}</span>
      </div>
    </div>
  )
}

const description = 'Illustrative handoff. A designer sketches a cooking step with a large 25-minute timer for someone standing at the stove. The agent receives a text request to make the timer easy to read from the stove. The returned screen puts the same time in a small chip, so the designer has to explain the request again.'

export default function ShRooms() {
  return (
    <div role="img" aria-label={description}>
      <Stage<typeof initial> width={960} height={420} compact={{ below: 640, width: 358, height: 544 }}
        initial={initial} poster={poster} script={script} play="once" seen={0.58} className="handoff">
        {({ beat }, _rect, layout) => {
          const sent = beat !== 'sketch'
          const returned = beat === 'return' || beat === 'review'
          const reviewed = beat === 'review'
          const Arrow = layout === 'compact' ? ArrowDown : ArrowRight
          return (
            <div className="handoff__scene">
              <section className="handoff__room handoff__room--designer">
                <p className="handoff__room-label">Designer’s sketch</p>
                <CookingStep sketch />
                <p className="handoff__goal">Readable from the stove</p>
              </section>
              <div className="handoff__transfer" data-on={sent || undefined}>
                <div className="handoff__request">
                  <p className="handoff__room-label">Text request</p>
                  <p>Make the timer easy to read from the stove.</p>
                </div>
                <span className="handoff__arrow"><Arrow size={18} strokeWidth={1.7} /></span>
              </div>
              <section className="handoff__room handoff__room--agent">
                <p className="handoff__room-label">Agent’s version</p>
                <div className="handoff__return" data-on={returned || undefined}>
                  <CookingStep reviewed={reviewed} />
                  <p className="handoff__review" data-on={reviewed || undefined}>Still too small to read from the stove.</p>
                </div>
              </section>
            </div>
          )
        }}
      </Stage>
    </div>
  )
}
