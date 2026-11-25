import { EllipsisVertical } from 'lucide-react'
import { Bar, Menu, Popover, Roll, Stage, type Act } from '../../../kit'
import '../hd-anchor/shared'
import './language.css'

// "Use their word": a close-up of the more menu. The associate's own word is
// "markdown", so the first item's label changes from the engineering word
// ("adjustment") to theirs, the changing word rolling in place. The menu
// closes and reopens with the old word as the reset.

type S = { open: boolean; word: string }
const initial: S = { open: false, word: 'adjustment' }

async function script(a: Act<S>) {
  await a.wait(900)
  await a.click('more')
  await a.set({ open: true })
  await a.wait(1500)
  await a.set({ word: 'markdown' })
  await a.wait(3200)
  await a.click('more')
  await a.set({ open: false })
  await a.wait(500)
  await a.snap({ word: 'adjustment' })
  await a.move({ x: 90, y: 250 }, { duration: 500 })
  await a.wait(900)
}

export default function HdLanguage() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 480, width: 342, height: 300 }} initial={initial} poster={{ open: true, word: 'markdown' }} script={script} accent="#e96b2d" cursor={{ at: { x: 90, y: 250 } }} className="pm">
      {(s) => (
        <>
          <div className="hl-rowfrag">
            <Bar className="hl-tile" w={44} h={44} r={3} tone={2} />
            <div className="hl-bars">
              <Bar w={150} h={9} tone={3} />
              <Bar w={96} h={7} tone={2} style={{ marginTop: 9 }} />
            </div>
            <span className="hl-more pm-more" data-target="more" data-cursor="pointer" data-open={s.open || undefined}>
              <EllipsisVertical size={22} strokeWidth={2} />
            </span>
          </div>
          <Popover show={s.open} origin="top right" className="pm-menu hl-menu" style={{ right: 20, top: 80, width: 268 }}>
            <Menu
              items={[
                <span key="a" className="hl-label">
                  Apply <Roll>{s.word}</Roll>
                </span>,
                'Edit quantity',
                'Substitute item',
                'Remove item',
              ]}
              value={0}
            />
          </Popover>
        </>
      )}
    </Stage>
  )
}
