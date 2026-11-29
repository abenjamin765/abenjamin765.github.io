import { Timer } from 'lucide-react'
import { Connector, Stage, type Act } from '../../../kit'
import '../sh-recipe/recipe.css'
import './found.css'

// Shapes case, visual 07: three foundations, each led by its question.
// What exists? (object library: Fennel's objects). What matters here? (the
// view model for cooking: some ids essential, the rest available but not
// selected). How is it expressed? (the kit renders the step). One id at a
// time travels across: step.timer, then ingredient.quantity. No automatic
// compiler is implied: the lines show identity, not generation.

type S = { id: 'none' | 'timer' | 'qty' }
const poster: S = { id: 'timer' }

async function script(a: Act<S>) {
  await a.wait(900)
  a.mark('timer')
  await a.set({ id: 'timer' })
  await a.wait(2600)
  a.mark('qty')
  await a.set({ id: 'qty' })
  await a.wait(2600)
  await a.set({ id: 'none' })
  await a.wait(800)
}

// Fennel's objects as an outline: what belongs to what
const OBJECTS = [
  { id: 'recipe', d: 0 },
  { id: 'ingredient', d: 1 },
  { id: 'step', d: 1 },
  { id: 'timer', d: 2 },
  { id: 'shelf', d: 1 },
]
const VIEW: [string, boolean, S['id']?][] = [
  ['step.text', true], ['ingredient.quantity', true, 'qty'], ['step.timer', true, 'timer'], ['action.next-step', true], ['recipe.note', false], ['action.share', false],
]

export default function ShFoundations() {
  return (
    <Stage<S> width={960} height={480} compact={{ below: 600, width: 358, height: 620 }} initial={{ id: 'none' }} poster={poster} script={script} className="rc fd">
      {(s, rect, layout) => {
        const c = layout === 'compact'
        const lib = rect(`lib-${s.id}`), vm = rect(`vm-${s.id}`), kit = rect(`kit-${s.id}`)
        const on = s.id !== 'none' && lib.width > 0 && vm.width > 0 && kit.width > 0
        return (
          <>
            <section className="fd-col fd-lib">
              <p className="fd-q">What exists?</p>
              <p className="fd-name">Object library</p>
              <div className="fd-graph">
                {OBJECTS.map((o) => (
                  <span key={o.id} className="fd-node" style={{ marginLeft: o.d * 26 }} data-d={o.d} data-target={o.id === 'timer' ? 'lib-timer' : o.id === 'ingredient' ? 'lib-qty' : `n-${o.id}`} data-on={(o.id === 'timer' && s.id === 'timer') || (o.id === 'ingredient' && s.id === 'qty') || undefined}>{o.id}</span>
                ))}
              </div>
              {!c && <p className="fd-detail">step: text, timer, uses ingredients<br />action.start-timer</p>}
            </section>

            <section className="fd-col fd-vm">
              <p className="fd-q">What matters here?</p>
              <p className="fd-name">View model · cooking</p>
              <ul className="fd-list">
                {VIEW.map(([id, sel, k]) => (
                  <li key={id} data-sel={sel || undefined} data-on={(k && s.id === k) || undefined} data-target={k ? `vm-${k}` : undefined}>{id}</li>
                ))}
              </ul>
            </section>

            <section className="fd-col fd-kit">
              <p className="fd-q">How is it expressed?</p>
              <p className="fd-name">Shapes Kit</p>
              <div className="fd-step">
                <p className="fd-k">Step 2 of 5</p>
                <p className="fd-t">Simmer the lentils with the water, turmeric and ginger.</p>
                <p className="fd-uses"><span className="rc-b" data-on={s.id === 'qty' || undefined} data-target="kit-qty">250 g</span> red lentils</p>
                <div className="fd-actions">
                  <span className="fd-timer rc-b" data-on={s.id === 'timer' || undefined} data-target="kit-timer"><Timer size={15} />25 min</span>
                  <span className="fd-next">Next step</span>
                </div>
              </div>
            </section>

            {on && !c && (
              <>
                <Connector key={s.id + "-a"} className="fd-link" show route="curve" from={{ x: lib.x + lib.width + 4, y: lib.y + lib.height / 2 }} to={{ x: vm.x - 6, y: vm.y + vm.height / 2 }} />
                <Connector key={s.id + "-b"} className="fd-link" show route="curve" from={{ x: vm.x + vm.width + 4, y: vm.y + vm.height / 2 }} to={{ x: kit.x - 6, y: kit.y + kit.height / 2 }} />
              </>
            )}
          </>
        )
      }}
    </Stage>
  )
}
