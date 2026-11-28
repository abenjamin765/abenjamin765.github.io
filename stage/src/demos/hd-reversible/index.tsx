import { ChevronDown } from 'lucide-react'
import { Menu, Popover, Roll, Stage, type Act, type Layout } from '../../../kit'
import { ACCENT, BulbRow, adjFmt, money } from '../hd-anchor/shared'
import './reversible.css'

// "Make every markdown reversible": a marked-down row and the summary it
// feeds. Remove markdown from the row's own menu: the row returns to its full
// price and Adjustments rolls back to ($0.00). Applying again from the same
// menu is the cause that restarts the loop.

type S = { md: boolean; tot: boolean; menu: boolean }
const initial: S = { md: true, tot: true, menu: false }

async function script(a: Act<S>) {
  await a.wait(600)
  await a.click('more')
  await a.set({ menu: true })
  await a.wait(300)
  await a.move('item-1', { duration: 350 })
  await a.wait(150)
  await a.click()
  await a.set({ menu: false, md: false, tot: false })
  await a.wait(1500)
  await a.click('more')
  await a.set({ menu: true })
  await a.wait(300)
  await a.move('item-0', { duration: 350 })
  await a.wait(150)
  await a.click()
  await a.set({ menu: false, md: true, tot: true })
  await a.wait(1600)
}

type Geo = { row: { l: number; t: number; w: number; h: number }; sum: { l: number; t: number; w: number }; menu: { left: number; top: number } }
const G: Record<Layout, Geo> = {
  // Row and summary share a top edge and sit centred in the 300px stage
  wide: { row: { l: -40, t: 84, w: 452, h: 132 }, sum: { l: 428, t: 84, w: 256 }, menu: { left: 214, top: 134 } },
  compact: { row: { l: -40, t: 14, w: 382, h: 136 }, sum: { l: 16, t: 164, w: 310 }, menu: { left: 134, top: 62 } },
}

const ITEMS = (md: boolean) => (md ? ['Edit markdown', 'Remove markdown'] : ['Apply markdown', 'Edit quantity'])

export default function HdReversible() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 560, width: 342, height: 330 }} initial={initial} poster={initial} script={script} accent={ACCENT} cursor={{ at: { wide: { x: 330, y: 250 }, compact: { x: 200, y: 300 } } }} className="pm hd-tile">
      {(s, _r, layout) => {
        const g = G[layout]
        const compact = layout === 'compact'
        const adj = s.tot ? -30 : 0
        const pre = 807.99 + adj
        return (
          <>
            <BulbRow compact={compact} name={compact ? 'Philips Hue White and Color A19 LED' : undefined} md={s.md} open={s.menu} style={{ left: g.row.l, top: g.row.t, width: g.row.w, height: g.row.h, paddingLeft: 68 }} />
            <div className="hd-card hv-sum" style={{ left: g.sum.l, top: g.sum.t, width: g.sum.w }}>
              <div className="pm-line">
                <span className="pm-adjlabel">Adjustments<ChevronDown size={14} strokeWidth={2.5} /></span>
                <span><Roll>{adjFmt(adj)}</Roll></span>
              </div>
              <div className="pm-dots" />
              <div className="pm-line"><span>Pre-tax total</span><span><Roll delay={120}>{money(pre)}</Roll></span></div>
              <div className="pm-dots" />
              <div className="pm-line pm-line--total"><span>Order total</span><span><Roll delay={240}>{money(Math.round(pre * 107.5) / 100)}</Roll></span></div>
            </div>
            <Popover show={s.menu} origin="top right" className="pm-menu" style={{ left: g.menu.left, top: g.menu.top, width: 190 }}>
              <Menu items={ITEMS(s.md)} targets={['item-0', 'item-1']} />
            </Popover>
          </>
        )
      }}
    </Stage>
  )
}
