import { ChevronDown } from 'lucide-react'
import { Menu, Popover, Roll, Stage, type Act, type Layout } from '../../../kit'
import { ACCENT, CartRow, QuietRow, adjFmt, money } from '../hd-anchor/shared'
import './reversible.css'

// "Make every markdown reversible": a marked-down row and the summary it
// feeds. Remove markdown from the row's own menu: the row returns to its full
// price and Adjustments rolls back to ($0.00). Applying again from the same
// menu is the cause that restarts the loop.

type S = { md: boolean; tot: boolean; menu: boolean }
const initial: S = { md: true, tot: true, menu: false }

async function script(a: Act<S>) {
  await a.wait(1000)
  await a.click('more')
  await a.set({ menu: true })
  await a.wait(450)
  await a.move('item-1')
  await a.wait(200)
  await a.click()
  await a.set({ menu: false, md: false })
  await a.wait(450)
  await a.set({ tot: false })
  await a.wait(1500)
  await a.click('more')
  await a.set({ menu: true })
  await a.wait(450)
  await a.move('item-0')
  await a.wait(200)
  await a.click()
  await a.set({ menu: false, md: true })
  await a.wait(450)
  await a.set({ tot: true })
  await a.move(a.layout === 'wide' ? { x: 320, y: 230 } : { x: 200, y: 280 }, { duration: 600 })
  await a.wait(2200)
}

const G: Record<Layout, { row: { l: number; t: number; w: number }; sum: { l: number; t: number; w: number }; menu: { right: number; top: number }; quiet: number[] }> = {
  wide: { row: { l: 24, t: 28, w: 380 }, sum: { l: 428, t: 28, w: 248 }, menu: { right: 700 - 388, top: 76 }, quiet: [152, 276] },
  compact: { row: { l: 18, t: 16, w: 306 }, sum: { l: 18, t: 156, w: 306 }, menu: { right: 342 - 308, top: 64 }, quiet: [] },
}

const ITEMS = (md: boolean) => (md ? ['Edit markdown', 'Remove markdown'] : ['Apply markdown', 'Edit quantity'])

export default function HdReversible() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 560, width: 342, height: 300 }} initial={initial} poster={initial} script={script} accent={ACCENT} cursor={{ at: { wide: { x: 320, y: 230 }, compact: { x: 200, y: 280 } } }} className="pm">
      {(s, _r, layout) => {
        const g = G[layout]
        const adj = s.tot ? -30 : 0
        const pre = 842 + adj
        return (
          <>
            <CartRow compact={layout === 'compact'} md={s.md} open={s.menu} style={{ left: g.row.l, top: g.row.t, width: g.row.w, height: layout === 'compact' ? 126 : 112 }} />
            {g.quiet.map((t) => <QuietRow key={t} style={{ left: g.row.l, top: t, width: g.row.w, height: 100 }} />)}
            <div className="hd-card hv-sum" style={{ left: g.sum.l, top: g.sum.t, width: g.sum.w }}>
              <div className="pm-line">
                <span className="pm-adjlabel">Adjustments<ChevronDown size={12} strokeWidth={2.5} /></span>
                <span><Roll>{adjFmt(adj)}</Roll></span>
              </div>
              <div className="pm-dots" />
              <div className="pm-line"><span>Pre-tax total</span><span><Roll delay={180}>{money(pre)}</Roll></span></div>
              <div className="pm-dots" />
              <div className="pm-line pm-line--total"><span>Order total</span><span><Roll delay={360}>{money(Math.round(pre * 107.5) / 100)}</Roll></span></div>
            </div>
            <Popover show={s.menu} origin="top right" className="pm-menu" style={{ right: g.menu.right, top: g.menu.top, width: 176 }}>
              <Menu items={ITEMS(s.md)} targets={['item-0', 'item-1']} />
            </Popover>
          </>
        )
      }}
    </Stage>
  )
}
