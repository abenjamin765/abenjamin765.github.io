import { Connector, Stage, type Act } from '../../../kit'
import '../gl-hero/shared.css'
import './listing.css'

// Green Loom case, chapter 02: the ambiguity we removed. One thing had three
// names (menu-item.yaml:7-23): Menu Item (legacy, kept as an alias), Store
// Offering (rejected), Listing (canonical). Resolved, a Listing is one
// Variant's offer at one Store, and stock lives apart from it (D-004, D-005).
// Consequence: a price edit at one store can't change another store's
// (manage-listing.ts). Store names and prices are sample data.

type S = { n: number }
async function script(a: Act<S>) {
  for (const n of [1, 2, 3, 4]) { await a.wait(n === 1 ? 900 : 650); await a.set({ n }) }
}

const NAMES = [
  { t: 'Menu Item', note: 'Legacy · kept as an alias', k: 'alias' },
  { t: 'Store Offering', note: 'Rejected · too broad', k: 'no' },
  { t: 'Listing', note: 'Canonical', k: 'yes' },
]

export default function GlListing() {
  return (
    <Stage<S> width={960} height={400} compact={{ below: 600, width: 358, height: 560 }} initial={{ n: 0 }} poster={{ n: 4 }} script={script} play="once" accent="#0f6b45" className="gl gli">
      {(s, rect, layout) => {
        const c = layout === 'compact'
        const v = rect('var'), a = rect('l1'), b = rect('l2'), st = rect('stock')
        return (
          <>
            <section className="gli-names">
              <p className="gli-k">One thing, three names</p>
              {NAMES.map((x, i) => (
                <div key={x.t} className="gli-name" data-k={x.k} data-on={s.n >= 1 || undefined} style={{ transitionDelay: `${i * 90}ms` }}>
                  <b>{x.t}</b><span>{x.note}</span>
                </div>
              ))}
            </section>

            <section className="gli-model">
              <div className="gli-row">
                <div className="gli-box"><span className="gli-ob">Product</span><b>Coastal Haze</b></div>
                <div className="gli-box" data-target="var"><span className="gli-ob">Variant</span><b>3.5 g</b></div>
              </div>
              <div className="gli-col" data-on={s.n >= 2 || undefined}>
                <div className="gli-box gli-box--listing" data-target="l1"><span className="gli-ob">Listing · Elm Street</span><b>$32 · Published</b></div>
                <div className="gli-box gli-box--listing" data-target="l2"><span className="gli-ob">Listing · Riverside</span><b>$30 · Draft</b></div>
              </div>
              <div className="gli-box gli-box--stock" data-target="stock" data-on={s.n >= 3 || undefined}><span className="gli-ob">Inventory record · Elm Street</span><b>24 on hand</b></div>
              <p className="gli-cons" data-on={s.n >= 4 || undefined}>A price edit at one store can’t change another store’s. Stock lives apart from the listing.</p>
            </section>

            {!c && v.width > 0 && [a, b].map((t, i) => t.width > 0 && (
              <Connector key={i} className="gli-link" show={s.n >= 2} route="step" from={{ x: v.x + v.width, y: v.y + v.height / 2 }} to={{ x: t.x, y: t.y + t.height / 2 }} />
            ))}
            {!c && v.width > 0 && st.width > 0 && <Connector className="gli-link" show={s.n >= 3} route="v" dashed from={{ x: v.x + v.width / 2, y: v.y + v.height }} to={{ x: st.x + 40, y: st.y }} />}
          </>
        )
      }}
    </Stage>
  )
}
