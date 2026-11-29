import { Box, Frame, Image, LayoutGrid, MousePointerClick, Rows3, Type } from 'lucide-react'
import { Stage, type Act } from '../../../kit'
import '../sh-recipe/recipe.css'
import './layers.css'

// Shapes case, visual 04: from layers to meaning. One Fennel recipe card (red
// dal) between a layer tree and an object inspector. Selecting a text layer
// lights the whole "40 min · serves 4" line: to the layer tree it is one text
// box. Selecting recipe.time lights only "40 min" and says where it comes
// from; recipe.yield lights only "serves 4". Ids are Fennel's (fennel.svm.json).

type S = { sel: 'none' | 'layer' | 'time' | 'yield' }
const initial: S = { sel: 'none' }
const poster: S = { sel: 'time' }

async function script(a: Act<S>) {
  await a.wait(800)
  a.mark('layer')
  await a.set({ sel: 'layer' })
  await a.wait(1800)
  a.mark('time')
  await a.set({ sel: 'time' })
  await a.wait(1800)
  a.mark('yield')
  await a.set({ sel: 'yield' })
  await a.wait(1800)
  await a.set({ sel: 'none' })
  await a.wait(700)
}

const LAYERS: [typeof Frame, string, number, string?][] = [
  [Frame, 'Card', 0], [Image, 'Image', 1], [Type, 'Text', 1], [Type, 'Text', 1, 'meta'], [Rows3, 'Group', 1], [MousePointerClick, 'Button', 2],
]
const MEANING: [string, string, string?][] = [
  ['recipe.title', 'Red lentil dal…'], ['recipe.time', '40 min', 'time'], ['recipe.yield', '4', 'yield'], ['collection.ingredients', '9'], ['collection.steps', '5'], ['action.cook', 'Start cooking'],
]

export default function ShLayers() {
  return (
    <Stage<S> width={960} height={480} compact={{ below: 600, width: 358, height: 560 }} initial={initial} poster={poster} script={script} className="rc ly">
      {(s, _r, layout) => {
        const c = layout === 'compact'
        return (
          <>
            {!c && (
              <section className="ly-panel ly-layers">
                <p className="ly-h"><LayoutGrid size={14} />Layers</p>
                {LAYERS.map(([I, t, d, k], i) => (
                  <div key={i} className="ly-row" style={{ paddingLeft: 12 + d * 16 }} data-on={(k === 'meta' && s.sel === 'layer') || undefined}><I size={14} strokeWidth={1.7} />{t}</div>
                ))}
              </section>
            )}

            <div className="ly-card">
              <div className="rc-art ly-art"><i /></div>
              <div className="ly-body">
                <h4>Red lentil dal with crisp shallots</h4>
                <p className="ly-meta"><span className="ly-hit" data-on={s.sel === 'layer' || undefined} data-kind="layer"><span className="ly-hit" data-on={s.sel === 'time' || undefined}>40 min</span> · <span className="ly-hit" data-on={s.sel === 'yield' || undefined}>serves 4</span></span></p>
                <span className="ly-btn">Start cooking</span>
              </div>
            </div>

            <section className="ly-panel ly-meaning">
              <p className="ly-h ly-h--sem"><Box size={14} />recipe</p>
              {MEANING.map(([id, v, k]) => (
                <div key={id} className="ly-row ly-row--sem" data-on={(k && s.sel === k) || undefined}><span>{id}</span><em>{v}</em></div>
              ))}
              <p className="ly-note" data-on={s.sel === 'time' || undefined}>recipe.time: prep 10 + cook 30</p>
            </section>

            <p className="ly-cap ly-cap--l" data-on={s.sel === 'layer' || undefined}>{c ? 'Layer: one text box' : 'To the layer tree, this line is one text box.'}</p>
            <p className="ly-cap ly-cap--r" data-on={s.sel === 'time' || s.sel === 'yield' || undefined}>{c ? 'Object: two facts' : 'To the object, it is two facts: a time and a yield.'}</p>
          </>
        )
      }}
    </Stage>
  )
}
