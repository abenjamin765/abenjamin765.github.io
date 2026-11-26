import { Check } from 'lucide-react'
import { Button, Stage, type Act } from '../../../kit'
import '../shapes-trace/tiles.css'
import './standards.css'

// Implementation, pattern, standard. An item only moves up a level after the
// cursor presses Adopt; the last press is Demote, which resets it.

type S = { level: number }
const initial: S = { level: 0 }
const poster: S = { level: 1 }
const LEVELS = ['Implementation', 'Pattern', 'Standard']

async function script(a: Act<S>) {
  await a.wait(1000)
  a.mark('adopt')
  await a.click({ at: 'act', x: 0.5, y: 0.9 })
  a.put({ level: 1 })
  await a.move('rest')
  await a.wait(2200)
  a.mark('reset')
  await a.click({ at: 'act', x: 0.5, y: 0.9 })
  a.put({ level: 0 })
  await a.move('rest')
  await a.wait(800)
}

export default function ShapesStandards() {
  return (
    <Stage<S> width={340} height={300} initial={initial} poster={poster} script={script} cursor={{ at: 'rest' }} className="tl sd">
      {(s) => (
        <>
          <div className="sd-ladder">
          {[2, 1, 0].map((lv, row) => (
            <div key={lv} className="sd-level" data-on={s.level === lv || undefined} style={{ top: row * 84 }}>
              <span className="sd-pill">{LEVELS[lv]}</span>
              {lv === 2 && <div className="sd-existing"><span className="sd-btn">Button</span><span className="tl-meta">in use · 14 products</span></div>}
            </div>
          ))}
          <div className="sd-item tl-surface" style={{ transform: `translateY(${(2 - s.level) * 84 + 30}px)` }}>
            <span className="tl-art sd-art" />
            <b>Song Card</b>
            <Button size="small" variant={s.level ? 'secondary' : 'primary'} icon={s.level ? <Check size={12} /> : undefined} data-target="act">{s.level ? 'Adopted' : 'Adopt'}</Button>
          </div>
          </div>
          <span data-target="rest" style={{ position: 'absolute', left: 300, top: 270 }} />
        </>
      )}
    </Stage>
  )
}
