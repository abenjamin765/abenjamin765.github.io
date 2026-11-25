import { Badge, Button, Collapse, Connector, Roll, Row, Segmented, Stage, Text, Window, type Act } from '../../../kit'
import './shapes.css'

// Shapes: change one rule on an object and see every interface it touches.
// Beats: the cursor sets Availability to Unavailable; a connector draws from
// that attribute to the Product Card satellite; the card changes (price dims,
// the Button becomes View similar, a notice slides in); the Connected
// references below light up. The cursor then sets it back, which is the reset.

type S = { un: boolean; link: boolean; card: boolean; refs: boolean }
const initial: S = { un: false, link: false, card: false, refs: false }
const poster: S = { un: true, link: true, card: true, refs: true }

async function script(a: Act<S>) {
  await a.wait(1100)
  a.mark('change')
  await a.click({ at: 'unavailable', x: 0.5, y: 0.5 })
  a.put({ un: true })
  await a.wait(500)
  a.mark('trace')
  a.put({ link: true })
  await a.wait(800)
  a.mark('card')
  a.put({ card: true })
  await a.wait(900)
  a.mark('refs')
  a.put({ refs: true })
  await a.move('rest')
  await a.wait(3400)
  // The rule is set back by the cursor; everything it caused unwinds in order
  a.mark('reset')
  await a.click({ at: 'available', x: 0.5, y: 0.5 })
  a.put({ un: false, refs: false, card: false })
  await a.wait(300)
  a.put({ link: false })
  await a.move('rest')
  await a.wait(900)
}

const TREE: [string, string[]][] = [
  ['Objects', ['Product', 'Cart Line']],
  ['Representations', ['Product Card', 'Catalog Row', 'Cart Summary']],
  ['Actions', ['Add to cart']],
]
const REFS = [
  ['Product Card', 'Representation'],
  ['Cart Summary', 'Representation'],
  ['Add to cart', 'Precondition'],
]

export default function ShapesTrace() {
  return (
    <Stage<S> width={960} height={480} compact={{ below: 600, width: 358, height: 660 }} initial={initial} poster={poster} script={script} cursor={{ at: 'rest' }} className="sh">
      {(s, rect, layout) => {
        const compact = layout === 'compact'
        const row = rect('avail')
        const card = rect('card')
        const seg = rect('seg')
        return (
          <>
            <Window
              className="sh-win"
              title="Product"
              chrome={compact ? 'hairline' : undefined}
              sidebar={compact ? undefined : (
                <nav className="sh-tree">
                  {TREE.map(([group, items]) => (
                    <div key={group} className="sh-group">
                      <Text className="sh-group__label">{group}</Text>
                      {items.map((n) => (
                        <div key={n} className="sh-item" data-on={n === 'Product' || undefined}>{n}</div>
                      ))}
                    </div>
                  ))}
                </nav>
              )}
              sidebarWidth={176}
              toolbar={<Badge tone="neutral">Object</Badge>}
            >
              <div className="sh-main">
                <div className="sh-attrs">
                  <div className="sh-attrs__head"><span>Attribute</span><span>Value</span></div>
                  <div className="sh-attr"><span>ID</span><span className="sh-mono">prod_8f2k1</span></div>
                  <div className="sh-attr"><span>Name</span><span>Stoneware Mug</span></div>
                  <div className="sh-attr"><span>Price</span><span>$28.00</span></div>
                  <div className="sh-attr sh-attr--rule" data-target="avail" data-hl={s.un || undefined}>
                    <span>Availability</span>
                    <Segmented className="sh-seg" items={['Available', 'Unavailable']} value={s.un ? 1 : 0} data-target="seg" targets={['available', 'unavailable']} cursor="pointer" />
                  </div>
                </div>

                {compact && <div className="sh-gap" />}

                <div className="sh-refs">
                  <div className="sh-refs__head">
                    <Text>Connected references</Text>
                    <Roll variant="fade" className="sh-refs__count">{s.refs ? '3 affected' : '3 total'}</Roll>
                  </div>
                  {REFS.map(([name, kind]) => (
                    <div key={name} className="sh-ref" data-on={s.refs || undefined}>
                      <span className="sh-ref__bar" />
                      <span className="sh-ref__name">{name}</span>
                      <span className="sh-ref__kind">{kind}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Window>

            <section className="sh-card" data-target="card" data-off={s.card || undefined}>
              <div className="sh-thumb"><span className="sh-mug" /><div className="sh-card__cap">Product Card</div></div>
              <div className="sh-card__body sh-pad">
                <div className="sh-card__info">
                  <Text className="sh-card__name">Stoneware Mug</Text>
                  <Text className="sh-card__price">$28.00</Text>
                </div>
                <Button size="medium" variant={s.card ? 'secondary' : 'primary'} className="sh-card__btn" data-target="btn">
                  {s.card ? 'View similar' : 'Add to cart'}
                </Button>
              </div>
              <Collapse open={s.card} className="sh-card__note sh-pad">
                <div className="sh-note"><i />Currently unavailable</div>
              </Collapse>
            </section>

            {row.width > 0 && card.width > 0 && seg.width > 0 && (
              <Connector
                show={s.link}
                from={compact ? { x: seg.x + seg.width / 2, y: row.y + row.height + 4 } : { x: seg.x + seg.width + 8, y: row.y + row.height / 2 }}
                to={compact ? { x: seg.x + seg.width / 2, y: card.y } : { x: card.x, y: card.y + 80 }}
                route={compact ? 'v' : 'curve'}
              />
            )}
            <span data-target="rest" style={{ position: 'absolute', left: compact ? 320 : 800, top: compact ? 640 : 430 }} />
          </>
        )
      }}
    </Stage>
  )
}
