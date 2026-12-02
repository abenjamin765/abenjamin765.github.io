import { Timer } from 'lucide-react'
import { Code, Connector, Stage, type Act } from '../../../kit'
import { MacPointer } from '../../../kit/cursors'
import './rooms.css'

// Shapes case, visual 13 (together mode). See sh-rooms/index.tsx for the
// opening handoff illustration. This file holds the shared workspace visual
// used by sh-together: the same materials in one room, wall dissolved,
// both pointers on the same step.

type S = { leg: number; rev: number; v: number; wall: boolean; meet: boolean; link?: boolean }
const togetherInit: S = { leg: 0, rev: 2, v: 2, wall: true, meet: false }
const togetherPoster: S = { leg: 0, rev: 2, v: 2, wall: false, meet: true, link: true }

async function together(a: Act<S>) {
  await a.wait(700)
  a.mark('dissolve')
  await a.set({ wall: false })
  await a.wait(500)
  await a.set({ meet: true })
  await a.wait(900)
  await a.set({ link: true })
}

const CODE = [
  '<Step n={2} of={5}>',
  '  <Text>{step.text}</Text>',
  '  <Timer minutes={step.timer} />',
  '</Step>',
]

export function Rooms({ mode }: { mode: 'together' }) {
  return (
    <Stage<S> width={960} height={420} compact={{ below: 600, width: 358, height: 520 }} initial={togetherInit} poster={togetherPoster} script={together} play="once" className="rm" data-mode={mode}>
      {(s, rect, layout) => (
        <>
          <div className="rm-wall" data-off={!s.wall || undefined} />
          <p className="rm-lab rm-lab--d" data-off={!s.wall || undefined}>Designer</p>
          <p className="rm-lab rm-lab--a" data-off={!s.wall || undefined}>Agent</p>
          <p className="rm-lab rm-lab--t" data-on={!s.wall || undefined}>One shared workspace</p>

          <div className="rm-notes" data-meet={s.meet || undefined}>
            <p className="rm-note">Too much scrolling while cooking?</p>
            <p className="rm-note rm-note--q" data-target="n-qty" data-on={s.rev >= 1 || undefined}>Put the amounts in each step</p>
            <p className="rm-note rm-note--q" data-target="n-timer" data-on={s.rev >= 2 || undefined}>Make the timer easy to see from the stove</p>
          </div>

          <div className="rm-sketch" aria-hidden><i /><i /><i /><b /><span>step + timer?</span></div>

          <div className="rm-code" data-meet={s.meet || undefined}><Code numbers={false} lines={CODE} /></div>

          <div className="rm-out" data-meet={s.meet || undefined}>
            <p className="rm-out__k">Step 2 of 5</p>
            <p className="rm-out__t">Simmer the lentils with the water, turmeric and ginger.</p>
            <p className="rm-out__q" data-target="o-qty" data-on={s.v >= 1 || undefined}>250 g red lentils · 1 l water</p>
            <span className="rm-timer" data-target="o-timer" data-big={s.v >= 2 || undefined}><Timer size={s.v >= 2 ? 18 : 14} />25 min</span>
          </div>

          {(() => {
            const q = rect('o-qty'), tm = rect('o-timer')
            if (!q.width || !tm.width) return null
            return (
              <>
                <span className="rm-ptr rm-ptr--d" data-on={!!s.link || undefined} style={{ left: q.x + q.width - 10, top: q.y + q.height / 2 - 4 }}><MacPointer /><b>Aaron</b></span>
                <span className="rm-ptr rm-ptr--a" data-on={!!s.link || undefined} style={{ left: tm.x + tm.width - 12, top: tm.y + tm.height / 2 - 4 }}><MacPointer /><b>Agent</b></span>
              </>
            )
          })()}
          {layout === 'wide' && (() => {
            const pairs = [[rect('n-qty'), rect('o-qty')], [rect('n-timer'), rect('o-timer')]] as const
            return pairs.map(([a, b], i) => a.width > 0 && b.width > 0 && (
              <Connector key={i} className="rm-link" show={!!s.link} route="curve" from={{ x: a.x + a.width + 2, y: a.y + a.height / 2 }} to={{ x: b.x - 6, y: b.y + b.height / 2 }} />
            ))
          })()}
        </>
      )}
    </Stage>
  )
}
