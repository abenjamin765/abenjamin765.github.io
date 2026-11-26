import { Lock } from 'lucide-react'
import { Roll, Stage, type Act } from '../../../kit'
import '../shapes-trace/tiles.css'
import './boundaries.css'

// Boundaries around shared identity. The catalog price changes on Product
// and Cart Line keeps the price it recorded. The cursor sets the price and
// later sets it back.

type S = { price: number; pulse: boolean }
const initial: S = { price: 28, pulse: false }
const poster: S = { price: 32, pulse: true }

async function script(a: Act<S>) {
  await a.wait(900)
  a.mark('change')
  await a.click({ at: 'price', x: 0.5, y: 0.9 })
  a.put({ price: 32 })
  await a.wait(700)
  a.put({ pulse: true })
  await a.move('rest')
  await a.wait(2400)
  a.mark('reset')
  await a.click({ at: 'price', x: 0.5, y: 0.9 })
  a.put({ price: 28, pulse: false })
  await a.move('rest')
  await a.wait(700)
}

const usd = (n: number) => `$${n.toFixed(2)}`

export default function ShapesBoundaries() {
  return (
    <Stage<S> width={340} height={300} initial={initial} poster={poster} script={script} cursor={{ at: 'rest' }} className="tl bd">
      {(s) => (
        <>
          <div className="bd-wrap" />
          <section className="bd-card bd-product">
            <span className="bd-chip">Product</span>
            <div className="bd-row"><span className="tl-pre">Price</span><b className="bd-price" data-target="price" data-cursor="pointer" data-changed={s.price !== 28 || undefined} data-flash={s.pulse || undefined}><Roll>{usd(s.price)}</Roll></b></div>
          </section>
          <section className="bd-card bd-line" data-pulse={s.pulse || undefined}>
            <span className="bd-chip bd-chip--line">Cart Line</span>
            <div className="bd-row"><span className="tl-pre">Qty</span><b>2</b></div>
            <div className="bd-row"><span className="tl-pre">Line price</span><b>$28.00</b><span className="bd-rec"><Lock size={12} strokeWidth={2} />recorded</span></div>
          </section>
          <div className="bd-break" data-on={s.pulse || undefined}><span>not linked</span></div>
          <span data-target="rest" style={{ position: 'absolute', left: 300, top: 262 }} />
        </>
      )}
    </Stage>
  )
}
