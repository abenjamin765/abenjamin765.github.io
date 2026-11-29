import { Box, Hand, MousePointer2, StickyNote, Type, Square, Timer, Minus, Plus } from 'lucide-react'
import { Stage, type Act } from '../../../kit'
import { MacPointer } from '../../../kit/cursors'
import '../sh-recipe/recipe.css'
import './canvas.css'

// Shapes case, visual 10: the proposed Shapes canvas. CONCEPTUAL: nothing
// here is built (fact sheet §7). One open workspace: loose notes, the recipe
// object and its parts, two competing representations, a small serving-size
// study, and an inspector for the selected element (meaning, layout, style,
// motion). One beat: the agent drafts the integrated alternative beside the
// original, which stays; the designer's selection stays on the quantities.

type S = { alt: boolean }

async function script(a: Act<S>) {
  await a.wait(900)
  await a.set({ alt: true })
}

export default function ShCanvas() {
  return (
    <Stage<S> width={960} height={540} compact={{ below: 600, width: 358, height: 620 }} initial={{ alt: false }} poster={{ alt: true }} script={script} play="once" className="rc cv">
      {(s, _r, layout) => {
        const c = layout === 'compact'
        return (
          <div className="cv-app">
            <header className="cv-top">
              <b>Recipe app</b><span className="cv-tag">Concept · not built</span>
              <span className="cv-who"><i className="cv-av cv-av--d">A</i><i className="cv-av cv-av--a">AI</i></span>
            </header>
            {!c && (
              <nav className="cv-tools" aria-hidden>
                <MousePointer2 size={16} /><Hand size={16} /><StickyNote size={16} /><Box size={16} /><Square size={16} /><Type size={16} />
              </nav>
            )}
            <div className="cv-canvas"><div className="cv-stack">
              <p className="cv-note cv-note--a">Find genuinely good recipes and make cooking easier</p>
              <p className="cv-note cv-note--b">Too much scrolling at the stove?</p>

              <div className="cv-obj">
                <span className="cv-node cv-node--root"><Box size={13} />recipe</span>
                <span className="cv-node">ingredient line</span>
                <span className="cv-node">step</span>
                <span className="cv-node">source</span>
              </div>

              <div className="cv-rep cv-rep--a">
                <p className="cv-k">Original</p>
                <p className="cv-h">Ingredients</p>
                <p className="cv-l cv-sel"><b>250 g</b> red lentils</p>
                <p className="cv-l"><b>1 l</b> water</p>
                <p className="cv-h">Method</p>
                <p className="cv-l">2. Simmer the lentils with the water…</p>
              </div>

              <div className="cv-rep cv-rep--b" data-on={s.alt || undefined}>
                <p className="cv-k">Agent · integrated alternative</p>
                <p className="cv-l cv-step">2. Simmer the lentils with the water, turmeric and ginger.</p>
                <p className="cv-l cv-sel"><b>250 g</b> red lentils · <b>1 l</b> water</p>
                <span className="cv-timer"><Timer size={13} />25 min</span>
                <span className="cv-ptr"><MacPointer /><b>Agent</b></span>
              </div>

              </div>
              {!c && (
                <div className="cv-study">
                  <p className="cv-k">Study · serving size</p>
                  <span className="cv-stepper"><Minus size={13} /><b>4</b><Plus size={13} /></span>
                  <svg viewBox="0 0 120 40" className="cv-ease" aria-hidden><path d="M2 38 C 40 38, 50 2, 118 2" /></svg>
                </div>
              )}
            </div>
            {!c && (
              <aside className="cv-insp">
                <p className="cv-ih">ingredient.quantity</p>
                {[['Meaning', 'amount · unit · scales with recipe.yield'], ['Layout', 'leading, tabular figures'], ['Style', 'weight 600'], ['Motion', 'rolls when servings change']].map(([h, v]) => (
                  <div key={h} className="cv-isec"><p>{h}</p><span>{v}</span></div>
                ))}
              </aside>
            )}
          </div>
        )
      }}
    </Stage>
  )
}
