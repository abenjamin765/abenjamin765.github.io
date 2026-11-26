import { Avatar, Collapse, Field, Stage, type Act } from '../../../kit'
import { Chev } from '../hd-anchor/shared'
import './rules.css'

// "Rules inside the flow": the markdown limit is enforced where the amount is
// typed. The amount starts at a fine $45.00; typing $60.00 crosses the $50
// limit and the notice and the next step (Send for approval, to the named
// store manager) open in the same panel. Typing $45.00 again takes them away.

type S = { amount: string; typing: boolean }
const initial: S = { amount: '45.00', typing: false }

async function script(a: Act<S>) {
  await a.wait(700)
  await a.click('amount')
  await a.key('cmd+a')
  await a.set({ amount: '', typing: true })
  await a.type('amount', '60.00', { interval: 130 })
  await a.set({ typing: false })
  await a.wait(3300)
  await a.click({ at: 'amount', x: 0.7, y: 0.5 })
  await a.key('cmd+a')
  await a.set({ amount: '', typing: true })
  await a.type('amount', '45.00', { interval: 110 })
  await a.set({ typing: false })
  await a.wait(900)
}

export default function HdRules() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 480, width: 342, height: 300 }} initial={initial} poster={{ amount: '60.00', typing: false }} script={script} accent="#e96b2d" keys="top" cursor={{ at: { x: 250, y: 180 } }} className="pm hd-tile">
      {(s) => {
        const over = Number(s.amount) > 50
        return (
          <div className="hd-card pm-fly hr-panel">
            <div className="hr-fields">
              <Field label="Reason for Markdown" value="6 - Damaged" trailing={<Chev />} />
              <div className="hr-pair">
                <Field label="Amount" value={s.amount} focused={s.typing} leading={<span className="pm-dollar">$</span>} box={{ 'data-target': 'amount' }} />
                <Field label="Qty (of 6)" value="6" />
              </div>
            </div>
            <Collapse open={over}>
              <div className="hr-after">
                <div className="hr-notice">
                  <span>Over $50 — manager approval required</span>
                </div>
                <div className="pm-btn pm-btn--solid hr-send">Send for approval</div>
                <div className="hr-chip">
                  <Avatar name="Dana Ortiz" size={24} />
                  <span>Dana · Store manager</span>
                </div>
              </div>
            </Collapse>
          </div>
        )
      }}
    </Stage>
  )
}
