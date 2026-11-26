import { FileText, ShieldAlert, ShieldCheck, Package, Check } from 'lucide-react'
import { Roll, Stage, type Act } from '../../../kit'
import { ACCENT, Btn, Pill } from './shared'
import './hero.css'

// One listing card. Its Lab Result expires on a date that passes, the
// publication check flags it, and the status flips to Blocked while the
// product's identity row never changes. Importing a new COA restores
// Published. Reset sample is the visible cause of the loop restarting.
//
// Loop (~11s): Published; the day rolls to Nov 1; the certificate reads
// Expired; the check flags it and the pill turns to Blocked; Import COA;
// a new certificate, Published; Reset sample.

type S = { day: string; bad: boolean; fresh: boolean; hl: boolean; hover: boolean }
const initial: S = { day: 'Oct 31', bad: false, fresh: false, hl: false, hover: false }
const poster: S = { day: 'Nov 1', bad: false, fresh: true, hl: false, hover: false }

async function script(a: Act<S>) {
  await a.wait(1400)
  a.mark('expire')
  await a.set({ day: 'Nov 1' })
  await a.wait(500)
  await a.set({ bad: true })
  await a.wait(1100)
  await a.set({ hl: true })
  await a.wait(1500)
  a.mark('import')
  await a.move('import', { duration: 700 })
  await a.set({ hover: true })
  await a.click()
  await a.set({ fresh: true, bad: false, hl: false, hover: false })
  await a.wait(2600)
  a.mark('reset')
  await a.click('reset')
  await a.set({ day: 'Oct 31', fresh: false })
  await a.move(a.layout === 'wide' ? { x: 840, y: 470 } : { x: 340, y: 462 }, { duration: 500 })
  await a.wait(500)
}

export default function GlHero() {
  return (
    <Stage<S>
      width={960}
      height={480}
      compact={{ below: 640, width: 358, height: 512 }}
      initial={initial}
      poster={poster}
      script={script}
      accent={ACCENT}
      cursor={{ at: { wide: { x: 840, y: 470 }, compact: { x: 340, y: 462 } } }}
      className="gl glh"
    >
      {(s, _r, layout) => {
        const compact = layout === 'compact'
        const pill = <Pill a="Published" b="Blocked: evidence expired" bad={s.bad} wa={111} wb={221} />
        return (
          <div className="gl-card glh-card">
            <div className="glh-head">
              <span className="gl-thumb" style={{ width: 64, height: 64 }}><Package size={30} strokeWidth={1.8} /></span>
              <div>
                <div className="glh-name"><b>Peach Orchard Chew</b></div>
                <div className="glh-sub">Chew · 10 count · Sample store</div>
              </div>
              {pill}
            </div>
            {compact && <div className="glh-pillrow">{pill}</div>}

            <div className="glh-sec">
              <div className="glh-lab">Lab Result <i><Roll variant="fade">{`Today ${s.day}`}</Roll></i></div>
              <div className="glh-cert" data-bad={s.bad || undefined}>
                <span className="glh-doc"><FileText size={20} strokeWidth={1.8} /></span>
                <div className="glh-cid" data-new={s.fresh || undefined}>
                  <div data-v="old"><b>COA-DEMO-88421</b><em data-bad={s.bad || undefined}>{s.bad ? 'Expired Oct 31' : 'Valid until Oct 31'}</em></div>
                  <div data-v="new"><b>COA-DEMO-90317</b><em>Valid until Oct 31, 2027</em></div>
                </div>
              </div>
              <div className="glh-check" data-bad={s.bad || undefined}>
                <span className="ic"><ShieldCheck className="a" size={20} /><ShieldAlert className="b" size={20} /></span>
                <span className="tx"><span className="a">{compact ? 'Publication check passed' : 'Publication check passed. Listing is live.'}</span><span className="b">{compact ? 'Evidence expired. Listing blocked.' : 'Evidence expired. Listing blocked until it is replaced.'}</span></span>
              </div>
            </div>

            <div className="glh-sec">
              <div className="glh-lab">Product identity</div>
              <div className="glh-id" data-hl={s.hl || undefined}>
                <span>Form<b>Chew</b></span><span>Flavor<b>Peach</b></span><span>Package<b>10 chews</b></span>
                <span className="keep"><Check size={16} strokeWidth={2.4} />Unchanged</span>
              </div>
            </div>

            <div className="glh-foot">
              <Btn ghost target="reset">Reset sample</Btn>
              <Btn target="import" hover={s.hover}>Import COA</Btn>
            </div>
          </div>
        )
      }}
    </Stage>
  )
}
