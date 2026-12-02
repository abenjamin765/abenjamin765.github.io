import type { CSSProperties } from 'react'
import { Boxes, Compass, Layers2, Lightbulb, PanelsTopLeft, RotateCcw } from 'lucide-react'
import { Stage, type Act, type Layout } from '../../../kit'
import './mess.css'

const milestones = {
  question: { label: 'Question', Icon: Lightbulb },
  prototype: { label: 'Prototype', Icon: PanelsTopLeft },
  explore: { label: 'Explore', Icon: Compass },
  model: { label: 'Model', Icon: Boxes },
  reconsider: { label: 'Reconsider', Icon: RotateCcw },
  synthesize: { label: 'Synthesize', Icon: Layers2 },
} as const

type Milestone = keyof typeof milestones
type Point = readonly [x: number, y: number]
type Leg = readonly [from: Milestone, to: Milestone]

const matrix = [
  ['question', 'prototype', 'explore'],
  ['model', 'reconsider', 'synthesize'],
] as const

const wide = {
  width: 960, height: 480,
  columns: [174, 480, 786], rows: [143, 323],
}
const compact = {
  width: 358, height: 480,
  columns: [103, 255], rows: [96, 231, 366],
}

// A repeatable route that starts in the middle of the work and revisits earlier ideas.
const walk = [
  'prototype', 'model', 'reconsider', 'explore', 'synthesize',
  'reconsider', 'question', 'prototype', 'explore', 'reconsider',
  'model', 'question', 'prototype',
] as const satisfies readonly Milestone[]

const legs: Leg[] = walk.slice(1).map((to, index) => [walk[index], to])
const trackKey = ([a, b]: Leg) => [a, b].sort().join('-')
const tracks = Array.from(new Map(legs.map(leg => [trackKey(leg), leg])).values())

function place(layout: Layout): Record<Milestone, Point> {
  const points = matrix.flatMap((row, r) => row.map((id, c) => [
    id,
    layout === 'compact' ? [compact.columns[r], compact.rows[c]] : [wide.columns[c], wide.rows[r]],
  ]))
  return Object.fromEntries(points) as Record<Milestone, Point>
}

const positions = { wide: place('wide'), compact: place('compact') }
const distance = ([x1, y1]: Point, [x2, y2]: Point) => Math.hypot(x2 - x1, y2 - y1)
const segment = ([x1, y1]: Point, [x2, y2]: Point) => `M${x1} ${y1} L${x2} ${y2}`

function travelTime([from, to]: Leg, layout: Layout) {
  const points = positions[layout]
  const pace = layout === 'compact' ? 2.15 : 1.25
  return Math.round(410 + distance(points[from], points[to]) * pace)
}

type Scene = { current: Milestone; leg: number | null; still: boolean }
const initial: Scene = { current: walk[0], leg: null, still: false }
const poster: Scene = { current: 'reconsider', leg: null, still: true }

async function script(act: Act<Scene>) {
  await act.wait(340)
  for (const [index, leg] of legs.entries()) {
    await act.set({ leg: index })
    await act.wait(travelTime(leg, act.layout))
    await act.set({ leg: null, current: leg[1] })
    await act.wait(index % 3 === 1 ? 290 : 120)
  }
}

function Trace({ leg, layout }: { leg: Leg; layout: Layout }) {
  const [from, to] = leg
  const points = positions[layout]
  const tail = Math.min(52, (100 * (layout === 'compact' ? 46 : 74)) / distance(points[from], points[to]))
  const style = { '--ms-tail': tail, '--ms-duration': `${travelTime(leg, layout)}ms` } as CSSProperties
  const path = segment(points[from], points[to])
  return (
    <g className="ms-trace" style={style} strokeDasharray={`${tail} 170`}>
      <path className="ms-trace-glow" d={path} pathLength={100} />
      <path className="ms-trace-line" d={path} pathLength={100} />
    </g>
  )
}

function Matrix({ scene, layout }: { scene: Scene; layout: Layout }) {
  const geometry = layout === 'compact' ? compact : wide
  const points = positions[layout]
  const stillTrail = (['prototype', 'model', 'reconsider', 'explore'] as const).map((id, i) => `${i === 0 ? 'M' : 'L'}${points[id].join(' ')}`).join(' ')

  return (
    <svg className="ms-svg" viewBox={`0 0 ${geometry.width} ${geometry.height}`} width={geometry.width} height={geometry.height}
      role="img" aria-label="Design milestones arranged in a matrix. The work moves between questioning, modeling, exploring, prototyping, reconsidering, and synthesizing, returning to earlier ideas along the way.">
      {tracks.map(leg => <path key={trackKey(leg)} className="ms-track" d={segment(points[leg[0]], points[leg[1]])} />)}
      {scene.still && <path className="ms-trace-line ms-still" d={stillTrail} />}
      {scene.leg !== null && <Trace key={scene.leg} leg={legs[scene.leg]} layout={layout} />}
      {matrix.flat().map(id => {
        const { label, Icon } = milestones[id]
        const [x, y] = points[id]
        return (
          <g key={id} className="ms-node" data-milestone={id} data-active={id === scene.current || undefined} transform={`translate(${x} ${y})`}>
            <rect className="ms-tile" x={-29} y={-29} width={58} height={58} rx={13} />
            <Icon className="ms-icon" x={-13} y={-13} size={26} strokeWidth={1.85} />
            <text y={51} textAnchor="middle">{label}</text>
          </g>
        )
      })}
    </svg>
  )
}

export default function ShMess() {
  return (
    <Stage<Scene> width={wide.width} height={wide.height} compact={{ below: 640, width: compact.width, height: compact.height }}
      initial={initial} poster={poster} script={script} seen={0.5} className="ms">
      {(scene, _rect, layout) => <Matrix scene={scene} layout={layout} />}
    </Stage>
  )
}
