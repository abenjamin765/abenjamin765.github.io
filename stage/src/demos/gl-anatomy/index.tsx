import { Leaf } from 'lucide-react'
import { Connector, Stage, type Act } from '../../../kit'
import '../gl-hero/shared.css'
import './anatomy.css'

// Green Loom case, chapter 02: what exactly is a product? The shopper's product
// tile stays anchored while the things behind it separate into their own
// objects, each with its own identity (object-library/objects/*.yaml,
// paraphrased from each file's definition). Lines show relationships to the
// tile, not generation. "Coastal Haze" is seed data; price is sample data.

type S = { open: boolean }
async function script(a: Act<S>) { await a.wait(900); await a.set({ open: true }) }

const LEFT = [
  { id: 'brand', name: 'Brand', d: 'A shared commercial identity.' },
  { id: 'product', name: 'Product', d: 'Shared catalog identity. Holds no price or stock.' },
  { id: 'variant', name: 'Variant', d: 'The package you buy: 3.5 g.' },
]
const RIGHT = [
  { id: 'listing', name: 'Listing', d: 'One variant’s offer at one store: price, published or not.' },
  { id: 'stock', name: 'Inventory record', d: 'Stock for one store, variant and location.' },
  { id: 'lot', name: 'Lot', d: 'The physical batch, a child of its lab result.' },
  { id: 'coa', name: 'Lab result', d: 'The certificate for one batch.' },
]

const Card = ({ x, on, i }: { x: { id: string; name: string; d: string }; on: boolean; i: number }) => (
  <div className="ga-card" data-target={x.id} data-on={on || undefined} style={{ transitionDelay: `${i * 80}ms` }}>
    <b>{x.name}</b><span>{x.d}</span>
  </div>
)

export default function GlAnatomy() {
  return (
    <Stage<S> width={960} height={480} compact={{ below: 600, width: 358, height: 620 }} initial={{ open: false }} poster={{ open: true }} script={script} play="once" accent="#0f6b45" className="gl ga">
      {(s, rect, layout) => {
        const c = layout === 'compact'
        const t = rect('tile')
        return (
          <>
            {c && <div className="ga-grid">{[...LEFT, ...RIGHT].map((x, i) => <Card key={x.id} x={x} on={s.open} i={i} />)}</div>}
            {!c && <div className="ga-col ga-col--l">{LEFT.map((x, i) => <Card key={x.id} x={x} on={s.open} i={i} />)}</div>}
            <div className="ga-tile" data-target="tile">
              <div className="ga-photo"><Leaf aria-hidden /></div>
              <div className="ga-ttext"><b>Coastal Haze</b><span>3.5 g · $32</span><span className="gl-btn">Add to cart</span></div>
            </div>
            {!c && <div className="ga-col ga-col--r">{RIGHT.map((x, i) => <Card key={x.id} x={x} on={s.open} i={i + 3} />)}</div>}
            {!c && t.width > 0 && [...LEFT, ...RIGHT].map((x, i) => {
              const r = rect(x.id)
              if (!r.width) return null
              const left = i < LEFT.length
              return <Connector key={x.id} className="ga-link" show={s.open} route="curve" dots="none" from={left ? { x: r.x + r.width, y: r.y + r.height / 2 } : { x: t.x + t.width, y: t.y + t.height / 2 }} to={left ? { x: t.x, y: t.y + t.height / 2 } : { x: r.x, y: r.y + r.height / 2 }} />
            })}
          </>
        )
      }}
    </Stage>
  )
}
