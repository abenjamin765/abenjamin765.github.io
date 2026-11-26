import { Stage, type Act } from '../../../kit'
import { ACCENT, Seg, WALL } from './shared'
import { Email } from './email'

// Seller notification, one email window. It opens as the old wall of text;
// the reader switches to Redesigned and the same body restructures in place
// into the shipped design, then scrolls slowly to the claim card, the
// Important callout and the prevention list. Switching back is the reset.

type S = { view: 0 | 1; n: number; page: number; show: boolean }
const initial: S = { view: 0, n: 0, page: 0, show: true }

// The email is paged, not scrolled: each page is a whole set of sections that
// fits the window, so no real text is ever cut by the crop.
async function flip(a: Act<S>, page: number) {
  await a.set({ show: false })
  await a.wait(150)
  await a.snap({ page })
  await a.wait(40)
  await a.set({ show: true })
}

async function script(a: Act<S>) {
  const wide = a.layout === 'wide'
  await a.wait(1700)
  await a.click({ at: 'tgl-new', x: 0.9, y: 0.85 })
  await a.set({ view: 1, n: 1 })
  await a.wait(500)
  await a.set({ n: 2 })
  await a.move(wide ? { x: 880, y: 300 } : { x: 330, y: 300 }, { duration: 500 })
  await a.wait(wide ? 1800 : 1400)
  await flip(a, 1)
  await a.wait(3200)
  await flip(a, 2)
  await a.wait(wide ? 2800 : 2400)
  if (!wide) { await flip(a, 3); await a.wait(2800) }
  await a.click({ at: 'tgl-old', x: 0.9, y: 0.85 })
  await a.set({ view: 0, n: 0 })
  await a.snap({ page: 0 })
  await a.move(wide ? { x: 700, y: 300 } : { x: 280, y: 300 }, { duration: 500 })
  await a.wait(400)
}

export default function AzHero() {
  return (
    <Stage<S> width={960} height={480} compact={{ below: 640, width: 358, height: 470 }} initial={initial} poster={{ view: 1, n: 2, page: typeof window !== 'undefined' && window.innerWidth < 640 ? 2 : 1, show: true }} script={script} accent={ACCENT} cursor={{ at: { wide: { x: 700, y: 300 }, compact: { x: 280, y: 300 } } }} className="az">
      {(s, _r, layout) => {
        const c = layout === 'compact'
        const geo = c ? { left: 0, top: 0, width: 358, height: 520 } : { left: 130, top: 0, width: 700, height: 540 }
        return (
          <div className="az-win" data-layout={layout} style={{ ...geo, borderRadius: 0 }}>
            <div className="az-bar" style={{ height: 44 }}>
              {!c && <span>Inbox · Seller notifications</span>}
              <Seg labels={['Original', 'Redesigned']} on={s.view} targets={['tgl-old', 'tgl-new']} widths={c ? [96, 118] : [90, 116]} />
            </div>
            <div className="az-body" style={{ height: c ? 426 : 436, overflow: 'hidden' }}>
              <div className="az-wall" data-off={s.view === 1 || undefined}>
                <div className="az-wall-in">{WALL.join('\n\n')}</div>
              </div>
              <div className="az-grid" data-off={s.view === 0 || undefined} style={{ display: 'block' }}>
                <Email page={s.page} n={s.n} show={s.view === 1 && s.show} compact={c} />
              </div>
            </div>
          </div>
        )
      }}
    </Stage>
  )
}
