import { AlertCircle, Check } from 'lucide-react'
import { Roll, Stage, type Act } from '../../../kit'
import { ACCENT, Btn } from '../gl-hero/shared'
import jar from './jar.jpg'
import './tile.css'

// Decision: lab evidence gates publishing. The listing's lab result has
// expired, so Publish is off. The cursor links a new lab result, the check
// re-runs, and Publish switches on and publishes. Reset sample is the cause
// of the restart.
type S = { lab: 'old' | 'checking' | 'ok'; pub: boolean }
const initial: S = { lab: 'old', pub: false }

async function script(a: Act<S>) {
  const rest = a.layout === 'wide' ? { x: 640, y: 250 } : { x: 300, y: 270 }
  await a.wait(1500)
  a.mark('link')
  await a.click('link')
  await a.set({ lab: 'checking' })
  await a.wait(900)
  await a.set({ lab: 'ok' })
  await a.wait(800)
  a.mark('publish')
  await a.click('publish')
  await a.set({ pub: true })
  await a.wait(2000)
  a.mark('reset')
  await a.click('reset')
  await a.set(initial)
  await a.move(rest, { duration: 450 })
  await a.wait(300)
}

const ROWS = [['Price', '$42.00'], ['Photo', 'Added'], ['Label text', 'Complete'], ['Category rules', 'Met']]

export default function GlGate() {
  return (
    <Stage<S>
      width={700}
      height={300}
      compact={{ below: 600, width: 342, height: 300 }}
      initial={initial}
      poster={{ lab: 'ok', pub: true }}
      script={script}
      accent={ACCENT}
      cursor={{ at: { wide: { x: 640, y: 250 }, compact: { x: 300, y: 270 } } }}
      className="gl gg"
    >
      {(s, _r, layout) => {
        const ok = s.lab === 'ok'
        return (
          <div className="gl-panel gg-panel">
            <div className="gg-head">
              <span className="gg-thumb"><img src={jar} alt="" draggable={false} /></span>
              <div><div className="gg-name">Coastal Haze Flower</div><div className="gg-sub">Flower · 3.5 g · Listing</div></div>
              <div className="gg-ctl">
                <span className="gg-badge" data-pub={s.pub || undefined}><span className="gl-badge gl-badge--red b">Blocked</span><span className="gl-badge p">Published</span></span>
                <span className="gg-ctl-r">
                  <Btn kind="ghost" target="reset">Reset</Btn>
                  <span className="gg-pub"><Btn kind={ok ? undefined : 'off'} target="publish">Publish</Btn></span>
                </span>
              </div>
            </div>
            <div className="gg-rows">
              <div className="gg-row gg-row--lab" data-st={s.lab === 'old' ? undefined : s.lab} {...(s.lab === 'old' ? { 'data-st': 'old' } : {})}>
                <span className="gg-ic"><AlertCircle className="bad" size={20} /><span className="sp"><span className="gl-spin" /></span><Check className="ok" size={20} strokeWidth={2.4} /></span>
                <span className="gg-lbl">Lab result</span>
                <span className="gg-det"><span className="o">{layout === 'wide' ? 'Expired Oct 31 · full panel required' : 'Expired Oct 31'}</span><span className="n">Current · full panel</span></span>
                <span className="gg-link"><Btn kind="line" target="link"><Roll variant="fade">{ok ? 'Linked' : layout === 'wide' ? 'Link lab result' : 'Link'}</Roll></Btn></span>
              </div>
              {ROWS.map(([l, d]) => (
                <div key={l} className="gg-row">
                  <span className="gg-ic"><Check className="ok" size={20} strokeWidth={2.4} /></span>
                  <span className="gg-lbl">{l}</span>
                  <span className="gg-det"><span className="o" style={{ color: 'var(--gl-mute)' }}>{d}</span></span>
                </div>
              ))}
            </div>
          </div>
        )
      }}
    </Stage>
  )
}
