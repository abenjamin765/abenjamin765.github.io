import { useMemo } from 'react'
import { Stage, type Act } from '../../../kit'
import './mess.css'

// Shapes case, visual 03: design is a messy activity. One continuous line
// draws left to right; it loops, doubles back and crosses itself before it
// leaves calmer, with a small return at the end (design continues). Labels
// are examples of activities, not numbered phases. Plays once and holds.

type S = { drawn: boolean }

async function script(a: Act<S>) {
  await a.wait(400)
  await a.set({ drawn: true })
}

const WIDE = {
  d: 'M24 345 C 120 345, 150 180, 230 225 S 300 435, 250 375 S 200 300, 330 165 S 470 390, 420 405 S 360 255, 470 240 S 560 90, 620 210 S 560 375, 640 345 S 740 225, 800 285 C 850 330, 890 300, 936 294',
  dots: [[0.07, 'Question'], [0.21, 'Model'], [0.35, 'Explore'], [0.5, 'Prototype'], [0.66, 'Reconsider'], [0.87, 'Synthesize']] as const,
}
const COMPACT = {
  d: 'M20 40 C 120 40, 300 30, 300 100 S 80 110, 90 170 S 300 150, 270 220 S 60 200, 120 280 S 330 260, 300 330 C 280 380, 200 390, 338 396',
  dots: [[0.06, 'Question'], [0.22, 'Model'], [0.38, 'Explore'], [0.54, 'Prototype'], [0.72, 'Reconsider'], [0.9, 'Synthesize']] as const,
}

// The labelled points sit on the line itself, at fractions of its length
function useDots(d: string, dots: readonly (readonly [number, string])[]) {
  return useMemo(() => {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    p.setAttribute('d', d)
    const L = p.getTotalLength()
    return dots.map(([f, t]) => { const q = p.getPointAtLength(L * f); return [q.x, q.y, t] as const })
  }, [d, dots])
}

function Line({ g, w, h, drawn }: { g: typeof WIDE | typeof COMPACT; w: number; h: number; drawn: boolean }) {
  const pts = useDots(g.d, g.dots)
  return (
    <svg className="ms-svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h} data-drawn={drawn || undefined} aria-hidden>
      <path className="ms-line" d={g.d} pathLength={1} />
      {pts.map(([x, y, t], i) => (
        <g key={t} className="ms-dot" style={{ transitionDelay: `${0.35 + i * 0.28}s` }}>
          <circle cx={x} cy={y} r={5} />
          <text x={x} y={y - 14} textAnchor="middle">{t}</text>
        </g>
      ))}
    </svg>
  )
}

export default function ShMess() {
  return (
    <Stage<S> width={960} height={480} compact={{ below: 600, width: 358, height: 480 }} initial={{ drawn: false }} poster={{ drawn: true }} script={script} play="once" className="ms">
      {(s, _r, layout) => {
        const g = layout === 'compact' ? COMPACT : WIDE
        const [w, h] = layout === 'compact' ? [358, 480] : [960, 480]
        return (
          <Line g={g} w={w} h={h} drawn={s.drawn} />
        )
      }}
    </Stage>
  )
}
