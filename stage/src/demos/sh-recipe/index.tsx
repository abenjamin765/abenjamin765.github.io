import { Box, Minus, Plus, Timer } from 'lucide-react'
import { Roll, Stage, type Act } from '../../../kit'
import './recipe.css'

// One object, many expressions (Shapes case, visual 08). Fennel's own recipe,
// red lentil dal, in Fennel's look: the same recipe object feeds three views,
// Discover, Prepare and Cook. The cursor scales servings from 4 to 6 on the
// Prepare view; every view that shows a yield or a quantity follows, and only
// those values move. Then the bindings light: the same ids (recipe.yield,
// ingredient.quantity) wherever they are shown. Reset: servings back to 4 by
// the same control. Content and ids come from the Fennel specimen
// (research/shapes-kit/specimens/recipes); quantities are Fennel's own rounded outputs.

type S = { y: number; bind: boolean }
const initial: S = { y: 4, bind: false }
const poster: S = { y: 6, bind: true }

async function script(a: Act<S>) {
  await a.wait(900)
  a.mark('scale')
  await a.click({ at: 'plus', x: 0.5, y: 0.5 })
  await a.set({ y: 5 })
  await a.wait(380)
  await a.click({ at: 'plus', x: 0.5, y: 0.5 })
  await a.set({ y: 6 })
  await a.wait(700)
  a.mark('bindings')
  await a.set({ bind: true })
  await a.wait(3000)
  a.mark('reset')
  await a.set({ bind: false })
  await a.click({ at: 'minus', x: 0.5, y: 0.5 })
  await a.set({ y: 5 })
  await a.wait(300)
  await a.click({ at: 'minus', x: 0.5, y: 0.5 })
  await a.set({ y: 4 })
  await a.wait(900)
}

// Fennel's own scaled outputs (its scaleIng rounding), for 4, 5 and 6 servings
const ING = [
  { q: { 4: '250', 5: '310', 6: '380' }, unit: 'g', name: 'red lentils' },
  { q: { 4: '1', 5: '1.25', 6: '1.5' }, unit: 'l', name: 'water' },
  { q: { 4: '1', 5: '1¼', 6: '1½' }, unit: 'tsp', name: 'ground turmeric' },
  { q: { 4: '1', 5: '1¼', 6: '1½' }, unit: 'tbsp', name: 'grated ginger' },
  { q: { 4: '2', 5: '2½', 6: '3' }, unit: 'tbsp', name: 'ghee' },
] as const
const num = (i: number, y: number) => ING[i]!.q[y as 4 | 5 | 6]

const Q = ({ i, y, b }: { i: number; y: number; b: boolean }) => <span className="rc-b" data-on={b || undefined}><Roll>{num(i, y)}</Roll>{' '}{ING[i]!.unit}</span>

export default function ShRecipe() {
  return (
    <Stage<S> width={960} height={480} compact={{ below: 600, width: 358, height: 600 }} initial={initial} poster={poster} script={script} cursor={{ at: { wide: { x: 560, y: 250 }, compact: { x: 300, y: 260 } } }} className="rc">
      {(s, _r, layout) => {
        const c = layout === 'compact'
        const b = s.bind
        return (
          <>
            <div className="rc-obj">
              <span className="rc-obj__k"><Box size={14} strokeWidth={1.7} />recipe</span>
              <b>Red lentil dal with crisp shallots</b>
              <span className="rc-id" data-on={b || undefined}>recipe.yield <em><Roll>{String(s.y)}</Roll></em></span>
              <span className="rc-id" data-on={b || undefined}>ingredient.quantity <em>×{c ? 9 : 9}</em></span>
              {!c && <span className="rc-id rc-id--quiet">collection.steps <em>5</em></span>}
            </div>

            <p className="rc-lab rc-lab--d">Discover</p>
            <p className="rc-lab rc-lab--p">Prepare</p>
            <p className="rc-lab rc-lab--c">Cook · step 2 of 5</p>
            <section className="rc-view rc-discover">
              <div className="rc-art"><i /></div>
              <div className="rc-dtxt">
                <h4>Red lentil dal with crisp shallots</h4>
                <p className="rc-meta">40 min · serves <span className="rc-b" data-on={b || undefined}><Roll>{String(s.y)}</Roll></span></p>
              </div>
            </section>

            <section className="rc-view rc-prepare">
              <div className="rc-serv">
                <span>Servings</span>
                <span className="rc-step rc-b" data-on={b || undefined}>
                  <button data-target="minus" data-cursor="pointer" aria-hidden tabIndex={-1}><Minus size={15} /></button>
                  <b><Roll>{String(s.y)}</Roll></b>
                  <button data-target="plus" data-cursor="pointer" aria-hidden tabIndex={-1}><Plus size={15} /></button>
                </span>
              </div>
              <ul className="rc-ings">
                {ING.slice(0, c ? 3 : 5).map((g, i) => <li key={g.name}><Q i={i} y={s.y} b={b} /><span>{g.name}</span></li>)}
              </ul>
            </section>

            <section className="rc-view rc-cook">
              <p className="rc-text">Simmer the lentils with the water, turmeric and ginger. Skim the foam.</p>
              <ul className="rc-uses">
                {[0, 1, 2, 3].slice(0, c ? 2 : 4).map((i) => <li key={i}><Q i={i} y={s.y} b={b} /> {ING[i]!.name}</li>)}
              </ul>
              {!c && <span className="rc-timer"><Timer size={15} />25 min</span>}
            </section>
          </>
        )
      }}
    </Stage>
  )
}
