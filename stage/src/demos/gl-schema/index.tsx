import { Stage, type Act } from '../../../kit'
import { ACCENT } from '../gl-hero/shared'
import '../gl-hero/tiles.css'
import './tile.css'

// Decision: the exchange schema stays apart from the operator's records. Our
// Variant maps to the schema's Package (related, not the same); Listing and
// Inventory have no counterpart, Label and Party have no screen. The Georgia
// hemp profile switch adds its fields on top of the neutral core.
type S = { on: boolean }
const LEFT = ['Variant', 'Listing', 'Inventory']
const RIGHT = ['Package', 'Label', 'Party']

async function script(a: Act<S>) {
  await a.wait(1700)
  a.mark('on')
  await a.click('sw')
  await a.set({ on: true })
  await a.wait(3300)
  a.mark('off')
  await a.click('sw')
  await a.set({ on: false })
  await a.wait(1200)
}

export default function GlSchema() {
  return (
    <Stage<S>
      width={700}
      height={300}
      compact={{ below: 600, width: 342, height: 300 }}
      initial={{ on: false }}
      poster={{ on: true }}
      script={script}
      accent={ACCENT}
      cursor={{ at: { wide: { x: 600, y: 270 }, compact: { x: 300, y: 270 } } }}
      className="gl gt gs"
    >
      {(s, _r, layout) => (
        <>
          <div className="gt-cap gs-cl">{layout === 'wide' ? 'Operator records' : 'Records'}</div>
          <div className="gt-cap gs-cr">{layout === 'wide' ? 'Cannabis Product Schema' : 'Product Schema'}</div>
          {LEFT.map((n, i) => <div key={n} className="gs-box gs-box--l" style={{ top: 50 + i * 60 }}>{n}</div>)}
          {RIGHT.map((n, i) => (
            <div key={n} className="gs-box gs-box--r" style={{ top: 50 + i * 60 }}>
              <span>{n}</span>
              <em data-on={(s.on && i < 2) || undefined}>{layout === 'wide' ? '+ Georgia hemp' : '+ hemp'}</em>
            </div>
          ))}
          <i className="gs-line" />
          <div className="gs-sw" data-target="sw" data-cursor="pointer" data-on={s.on || undefined}>
            <span className="gs-knob" />
            <b>Georgia hemp profile</b>
          </div>
        </>
      )}
    </Stage>
  )
}
