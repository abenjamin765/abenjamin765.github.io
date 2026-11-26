import { ChevronDown, EllipsisVertical } from 'lucide-react'
import { Field, Popover, Roll, Stage, type Act, type Layout } from '../../../kit'
import { ACCENT, Chev, PHOTO, Thumb, adjFmt, money } from '../hd-anchor/shared'
import './price-markdown.css'
import './hero.css'

// Order Up, a close-up of the markdown feature, in ONE fixed composition:
// the bulb row bleeding off the left edge with the orange active edge, the
// Apply markdown form anchored to it by its caret, and a small summary chip
// on the form's lower-right corner. Nothing moves, resizes or unmounts for the
// whole loop; only content changes in place, and every changing line has its
// space reserved from the first frame.
//
// Loop (~8.5s): 5.00 is typed; the preview strikes $50.00, slides in $45.00 and
// the green discount while the chip's Adjustments, then Order total, roll;
// Apply morphs to "Applied"; the row updates in place (the poster state);
// reset, in place: Amount is selected and deleted and everything rolls back.

type S = { amount: string; typing: boolean; sel: boolean; applied: boolean }

const initial: S = { amount: '', typing: false, sel: false, applied: false }
const poster: S = { amount: '5.00', typing: false, sel: false, applied: true }

const SUB = 807.99
const TAX = 0.075
const round = (n: number) => Math.round(n * 100) / 100

const GEO: Record<Layout, { row: { l: number; t: number; w: number; h: number; pad: number }; form: { l: number; t: number; w: number }; sat: { l: number; t: number; w: number }; caret: number; rest: { x: number; y: number } }> = {
  wide: {
    row: { l: -70, t: 110, w: 410, h: 196, pad: 80 },
    form: { l: 360, t: 18, w: 460 },
    sat: { l: 700, t: 378, w: 236 },
    caret: 110 + 98 - 18 - 7,
    rest: { x: 560, y: 440 },
  },
  compact: {
    row: { l: -30, t: 14, w: 388, h: 186, pad: 50 },
    form: { l: 16, t: 216, w: 326 },
    sat: { l: 94, t: 588, w: 248 },
    caret: 300,
    rest: { x: 50, y: 660 },
  },
}

async function script(a: Act<S>) {
  const rest = a.layout === 'wide' ? GEO.wide.rest : GEO.compact.rest
  await a.wait(100)
  // 0.6: click Amount and type
  a.mark('type')
  await a.click('amount')
  await a.set({ typing: true })
  await a.type('amount', '5.00', { interval: 140 })
  await a.set({ typing: false })
  await a.wait(1500)
  // 3.0: Apply, the same button confirms on itself
  a.mark('apply')
  await a.click({ at: 'apply', x: 0.9, y: 0.8 })
  await a.set({ applied: true })
  await a.move(rest, { duration: 500 })
  await a.wait(2000)
  // 6.3: caused reset, in place: select all, delete
  a.mark('reset')
  await a.click({ at: 'amount', x: 0.7, y: 0.5 })
  await a.key('cmd+a')
  await a.set({ sel: true })
  await a.wait(350)
  await a.key('delete')
  await a.set({ amount: '', sel: false, applied: false })
  await a.wait(900)
  await a.move(rest, { duration: 450 })
  await a.wait(150)
}

/** Old price, then the new one in the same line; "each" is swapped for "$45.00 each" with no overlap. */
function Price({ md }: { md: boolean }) {
  return (
    <div className="px-price" data-md={md || undefined}>
      <span className="pm-was" data-struck={md || undefined}>$50.00</span>
      <span className="px-slot">
        <span className="px-each">each</span>
        <span className="px-new"><b>$45.00</b> <i>each</i></span>
      </span>
    </div>
  )
}

export default function PriceMarkdown() {
  return (
    <Stage<S>
      width={960}
      height={480}
      compact={{ below: 640, width: 358, height: 716 }}
      initial={initial}
      poster={poster}
      script={script}
      accent={ACCENT}
      keys="bottom-left"
      cursor={{ at: { wide: GEO.wide.rest, compact: GEO.compact.rest } }}
      className="pm pmx"
    >
      {(s, _rect, layout) => {
        const g = GEO[layout]
        const compact = layout === 'compact'
        const priced = s.amount === '5.00'
        const adj = -round((parseFloat(s.amount) || 0) * 6)
        const pre = round(SUB + adj)
        const tax = round(pre * TAX)
        return (
          <>
            <div className="hx-row" style={{ left: g.row.l, top: g.row.t, width: g.row.w, height: g.row.h, paddingLeft: g.row.pad }}>
              <Thumb src={PHOTO.bulb} size={76} alt="Philips Hue bulb" />
              <div className="hx-info">
                <div className="pm-sku">SKU 1006 217 524</div>
                <div className="hx-name">Philips Hue White and Color Ambiance A19</div>
                <Price md={s.applied} />
                <div className="hx-disc" data-show={s.applied || undefined}>$5.00 discount (Damaged)</div>
              </div>
              <span className="pm-more"><EllipsisVertical size={22} strokeWidth={2} /></span>
            </div>

            <Popover show origin={compact ? 'top right' : 'left center'} className={compact ? 'pm-fly pm-up' : 'pm-fly'} style={{ left: g.form.l, top: g.form.t, width: g.form.w, ['--caret-x' as string]: `${g.caret}px` }}>
              {!compact && <span className="hd-caret" style={{ top: g.caret }} />}
              <div className="pm-fly__body">
                <div className="pm-fly__title">Apply markdown<span className="hd-x"><span className="hx-x" /></span></div>
                <Field label="Reason for Markdown" value="6 - Damaged" trailing={<Chev />} />
                <div className="pm-fly__pair">
                  <div className="px-amt" data-sel={s.sel || undefined}>
                    <Field label="Amount" value={s.amount} focused={s.typing || s.sel} placeholder="0.00" leading={<span className="pm-dollar">$</span>} box={{ 'data-target': 'amount' }} />
                  </div>
                  <Field label="Qty (of 6)" value="6" />
                </div>
              </div>
              <div className="pm-fly__preview">
                <Thumb src={PHOTO.bulb} size={52} />
                <div className="pm-fly__ptext">
                  <div className="pm-pname">Philips Hue White and Color Ambiance A19 LED…</div>
                  <Price md={priced} />
                  <div className="px-disc" data-show={priced || undefined}>$5.00 discount (Damaged)</div>
                </div>
              </div>
              <div className="pm-fly__foot">
                <div className="pm-btn pm-btn--outline">Cancel</div>
                <div className="pm-btn pm-btn--solid" data-target="apply"><Roll variant="fade">{s.applied ? 'Applied ✓' : 'Apply'}</Roll></div>
              </div>
            </Popover>

            <div className="hx-sat" style={{ left: g.sat.l, top: g.sat.t, width: g.sat.w }}>
              <div className="pm-line">
                <span className="pm-adjlabel">Adjustments<ChevronDown size={14} strokeWidth={2.5} /></span>
                <span><Roll>{adjFmt(adj)}</Roll></span>
              </div>
              <div className="pm-line pm-line--total">
                <span>Order total</span>
                <span><Roll delay={250}>{money(round(pre + tax))}</Roll></span>
              </div>
            </div>
          </>
        )
      }}
    </Stage>
  )
}
