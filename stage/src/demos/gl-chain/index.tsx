import { Connector, Stage, type Act } from '../../../kit'
import '../gl-hero/shared.css'
import './chain.css'

// Green Loom case, chapter 05: from object definition to interface. The real
// chain in greenLoomv2: object-library/objects/inventory-record.yaml:59 →
// src/envy/representations/registry.data.ts:157-184 (inventory-record.row) →
// NvInventoryRow on /admin/inventory. One field is traced at a time (on-hand
// quantity, then the lot's hold status). A test fails the build when an entry
// reads an attribute that doesn't exist. Row values are sample data.

type S = { f: 'none' | 'qty' | 'lot' }
async function script(a: Act<S>) {
  await a.wait(900); await a.set({ f: 'qty' }); await a.wait(2600); await a.set({ f: 'lot' }); await a.wait(2600); await a.set({ f: 'none' }); await a.wait(700)
}

const L = ({ on, t, k }: { on?: boolean; t: string; k?: string }) => <span className="gch-l" data-on={on || undefined} data-target={k}>{t}</span>

export default function GlChain() {
  return (
    <Stage<S> width={960} height={440} compact={{ below: 600, width: 358, height: 620 }} initial={{ f: 'none' }} poster={{ f: 'qty' }} script={script} accent="#0f6b45" className="gl gch">
      {(s, rect, layout) => {
        const c = layout === 'compact'
        const q = s.f === 'qty', l = s.f === 'lot'
        return (
          <>
            <section className="gch-p">
              <p className="gch-k">Object · inventory-record.yaml</p>
              <code className="gch-code">
                <L t="attributes:" />
                <L t="  - name: on-hand quantity" on={q} k="y-qty" />
                <L t="    type: Number" />
                <L t="  - name: reserved quantity" />
                <L t="relationships:" />
                <L t="  - inventory-lot-batch" on={l} k="y-lot" />
              </code>
            </section>
            <section className="gch-p">
              <p className="gch-k">Registry · inventory-record.row</p>
              <code className="gch-code">
                <L t='context: "Operator list"' />
                <L t="attributes:" />
                <L t='  "inventory-record.on-hand-quantity"' on={q} k="r-qty" />
                <L t='  "inventory-lot-batch.hold-status"' on={l} k="r-lot" />
                <L t='component: "nv-inventory-row"' />
              </code>
            </section>
            <section className="gch-p gch-p--ui">
              <p className="gch-k">Staff · Inventory</p>
              <div className="gch-row">
                <div className="gch-id"><b>Coastal Haze · 3.5 g</b><span>Elm Street</span></div>
                <div className="gch-nums">
                  <span data-on={q || undefined} data-target="c-qty"><em>On hand</em>24</span>
                  <span><em>Reserved</em>2</span>
                  <span><em>Available</em>22</span>
                </div>
                <span className="gch-lot" data-on={l || undefined} data-target="c-lot">Lab record linked</span>
              </div>
            </section>
            <p className="gch-test">A test fails the build if an entry reads an attribute the object doesn’t have.</p>
            {!c && (['qty', 'lot'] as const).map((f) => {
              const y = rect(`y-${f}`), r = rect(`r-${f}`), u = rect(`c-${f}`)
              if (!y.width || !r.width || !u.width) return null
              return (
                <span key={f}>
                  <Connector className="gch-link" show={s.f === f} route="curve" from={{ x: y.x + y.width + 4, y: y.y + y.height / 2 }} to={{ x: r.x - 6, y: r.y + r.height / 2 }} />
                  <Connector className="gch-link" show={s.f === f} route="curve" from={{ x: r.x + r.width + 4, y: r.y + r.height / 2 }} to={{ x: u.x - 6, y: u.y + u.height / 2 }} />
                </span>
              )
            })}
          </>
        )
      }}
    </Stage>
  )
}
