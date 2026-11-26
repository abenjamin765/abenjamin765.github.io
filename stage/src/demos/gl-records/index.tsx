import { Box, FileCheck2, Layers, Store, Warehouse } from 'lucide-react'
import { Roll, Stage, type Act } from '../../../kit'
import { ACCENT } from '../gl-hero/shared'
import '../gl-hero/tiles.css'
import './tile.css'

// Decision: one change, one record. Five records in a stack. A stock count
// changes (8 to 10, a cycle count; then 2 sold, back to 8): only the
// Inventory row lights up and the other four hold still and dim.
type S = { qty: number; hl: boolean; why: string }

const ROWS = [
  { n: 'Product', s: 'Chew · Peach', I: Box },
  { n: 'Variant', s: '10-pack', I: Layers },
  { n: 'Listing', s: 'Sample store · $28.00', I: Store },
  { n: 'Inventory', s: '', I: Warehouse },
  { n: 'Lab Result', s: 'COA-DEMO-88421', I: FileCheck2 },
]

async function script(a: Act<S>) {
  await a.wait(1400)
  await a.set({ hl: true })
  await a.wait(300)
  await a.set({ qty: 10, why: 'cycle count' })
  await a.wait(1900)
  await a.set({ hl: false })
  await a.wait(1000)
  await a.set({ hl: true })
  await a.wait(300)
  await a.set({ qty: 8, why: '2 sold' })
  await a.wait(1600)
  await a.set({ hl: false })
  await a.wait(600)
}

export default function GlRecords() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 300, width: 342, height: 300 }} initial={{ qty: 8, hl: false, why: '' }} poster={{ qty: 10, hl: true, why: 'cycle count' }} script={script} accent={ACCENT} className="gl gt gr">
      {(s) => (
        <div className="gr-list">
          {ROWS.map(({ n, s: sub, I }) => {
            const inv = n === 'Inventory'
            return (
              <div key={n} className="gr-row" data-inv={inv || undefined} data-hl={(inv && s.hl) || undefined} data-dim={(!inv && s.hl) || undefined}>
                <span className="gt-tile"><I size={18} strokeWidth={1.9} /></span>
                <div className="gr-name"><b>{n}</b><em>{inv ? <Roll variant="fade">{s.why ? `Back room · ${s.why}` : 'Back room'}</Roll> : sub}</em></div>
                {inv && <b className="gr-qty"><Roll>{String(s.qty)}</Roll></b>}
              </div>
            )
          })}
        </div>
      )}
    </Stage>
  )
}
