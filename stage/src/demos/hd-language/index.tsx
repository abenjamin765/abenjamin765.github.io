import { EllipsisVertical } from 'lucide-react'
import { Menu, Popover, Roll, Stage, type Act } from '../../../kit'
import { PHOTO, Thumb } from '../hd-anchor/shared'
import './language.css'

// "Use their word": a close-up of the real row's more menu. The first item
// reads "Apply adjustment" (the system's word); the old word is struck, then
// rolls to "markdown" (the associate's word) in place. Picking it closes the
// menu, which reopens with the old word as the reset. Open nearly all loop.

type S = { open: boolean; word: string; struck: boolean }
const initial: S = { open: true, word: 'adjustment', struck: false }

async function script(a: Act<S>) {
  await a.wait(900)
  await a.set({ struck: true })
  await a.wait(550)
  await a.set({ word: 'markdown', struck: false })
  await a.move('item-0', { duration: 500 })
  await a.wait(1900)
  await a.click()
  await a.set({ open: false })
  await a.wait(500)
  await a.snap({ word: 'adjustment' })
  await a.click('more')
  await a.set({ open: true })
  await a.wait(500)
}

export default function HdLanguage() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 480, width: 342, height: 300 }} initial={initial} poster={{ open: true, word: 'markdown', struck: false }} script={script} accent="#e96b2d" cursor={{ at: { x: 250, y: 200 } }} className="pm hd-tile">
      {(s) => (
        <>
          <div className="hl-row">
            <Thumb src={PHOTO.bulb} size={56} />
            <div className="hl-name">Philips Hue White and Color Ambiance A19 LED</div>
            <span className="pm-more hl-more" data-target="more" data-cursor="pointer" data-open={s.open || undefined}>
              <EllipsisVertical size={22} strokeWidth={2} />
            </span>
          </div>
          <Popover show={s.open} origin="top right" className="pm-menu hl-menu" style={{ right: 16, top: 98, width: 292 }}>
            <Menu
              items={[
                <span key="a" className="hl-label">
                  Apply
                  <span className="hl-word" data-struck={s.struck || undefined}>
                    <Roll>{s.word}</Roll>
                  </span>
                </span>,
                'Edit quantity',
                'Remove item',
              ]}
              targets={['item-0', 'item-1', 'item-2']}
            />
          </Popover>
        </>
      )}
    </Stage>
  )
}
