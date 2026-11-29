import { Timer } from 'lucide-react'
import { Stage, type Act } from '../../../kit'
import './chat.css'

// Shapes case, visual 01: designing with someone in another room.
// A chat thread shows two rounds of text-based corrections; after the
// second the agent's output still has 4 craft problems no rule caught.
// The closing visual (sh-together) shows the resolution: shared materials.

type S = { msg: number }
const initial: S = { msg: 0 }
const poster: S = { msg: 5 }

async function script(a: Act<S>) {
  await a.wait(800)
  await a.set({ msg: 1 }); await a.wait(900)
  await a.set({ msg: 2 }); await a.wait(1000)
  await a.set({ msg: 3 }); await a.wait(900)
  await a.set({ msg: 4 }); await a.wait(1200)
  await a.set({ msg: 5 })
  await a.wait(2400)
}

export default function ShRooms() {
  return (
    <Stage<S> width={960} height={420} compact={{ below: 600, width: 358, height: 540 }} initial={initial} poster={poster} script={script} play="once" accent="#b07a1a" className="ch">
      {(s) => (
        <>
          {/* left: designer's intent */}
          <div className="ch-notes">
            <p className="ch-note">Too much scrolling while cooking?</p>
            <p className="ch-note">Put the amounts in each step</p>
            <p className="ch-note">Make the timer easy to see from the stove</p>
          </div>
          <div className="ch-sketch" aria-hidden><i /><i /><i /><b /><span>step + timer?</span></div>
          <div className="ch-wall" />

          {/* right: chat thread */}
          <div className="ch-thread">
            <p className="ch-label">Designer → Agent</p>

            <p className="ch-you" data-on={s.msg >= 1 || undefined}>
              Put the quantities in each step. Make the timer easy to see from across the room.
            </p>

            <div className="ch-card" data-on={s.msg >= 2 || undefined}>
              <p className="ch-card__k">Step 2 of 5</p>
              <p className="ch-card__t">Simmer the lentils with the water, turmeric and ginger.</p>
              <p className="ch-card__q">250 g red lentils · 1 l water</p>
              <span className="ch-timer"><Timer size={12} />25 min</span>
            </div>

            <p className="ch-you" data-on={s.msg >= 3 || undefined}>
              The timer still needs to be much bigger — it should be readable from two metres away.
            </p>

            <div className="ch-card" data-on={s.msg >= 4 || undefined} style={{ position: 'relative' }}>
              {s.msg >= 5 && (
                <>
                  <span className="ch-dot" data-on style={{ top: 8, right: 8 }}>①</span>
                  <span className="ch-dot" data-on style={{ top: 8, right: 32 }}>②</span>
                  <span className="ch-dot" data-on style={{ bottom: 8, right: 8 }}>③</span>
                  <span className="ch-dot" data-on style={{ bottom: 8, right: 32 }}>④</span>
                </>
              )}
              <p className="ch-card__k">Step 2 of 5</p>
              <p className="ch-card__t">Simmer the lentils with the water, turmeric and ginger.</p>
              <p className="ch-card__q">250 g red lentils · 1 l water</p>
              <span className="ch-timer" data-big><Timer size={16} />25 min</span>
            </div>

            <div className="ch-annots" data-on={s.msg >= 5 || undefined}>
              <b>4 spacing and alignment problems</b> — no rule caught these
            </div>
          </div>
        </>
      )}
    </Stage>
  )
}
