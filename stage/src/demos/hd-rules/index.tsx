import { Info } from 'lucide-react'
import { Avatar, Bar, Collapse, Field, Stage, type Act } from '../../../kit'
import '../hd-anchor/shared'
import './rules.css'

// "Rules inside the flow": the markdown limit is enforced where the amount is
// typed. Typing $60.00 raises an inline notice and the next step (Send for
// approval, with the manager who will see it) in the same panel; clearing the
// field takes both away.

type S = { amount: string; typing: boolean }
const initial: S = { amount: '', typing: false }

async function script(a: Act<S>) {
  await a.wait(900)
  await a.click('amount')
  await a.set({ typing: true })
  await a.type('amount', '60.00', { interval: 140 })
  await a.set({ typing: false })
  await a.wait(3400)
  await a.click({ at: 'amount', x: 0.6, y: 0.5 })
  await a.key('cmd+a')
  await a.key('backspace')
  await a.set({ amount: '', typing: true })
  await a.wait(500)
  await a.set({ typing: false })
  await a.move({ x: 260, y: 40 }, { duration: 500 })
  await a.wait(1000)
}

export default function HdRules() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 480, width: 342, height: 300 }} initial={initial} poster={{ amount: '60.00', typing: false }} script={script} accent="#e96b2d" keys="top" cursor={{ at: { x: 260, y: 40 } }} className="pm">
      {(s) => {
        const over = Number(s.amount) > 50
        return (
          <div className="hd-card pm-fly hr-panel">
            <Field label="Amount" value={s.amount} focused={s.typing} placeholder="0.00" leading={<span className="pm-dollar">$</span>} box={{ 'data-target': 'amount' }} />
            <Collapse open={over}>
              <div className="hr-after">
                <div className="hr-notice">
                  <Info size={16} strokeWidth={2} />
                  <span>Over $50 — manager approval required</span>
                </div>
                <div className="hr-send">
                  <div className="pm-btn pm-btn--solid">Send for approval</div>
                  <Avatar name="Dana Ortiz" size={30} />
                </div>
              </div>
            </Collapse>
            <div className="hr-filler">
              <Bar w={90} h={7} tone={3} />
              <Bar w={220} h={30} r={3} tone={1} />
              <Bar w={220} h={30} r={3} tone={1} />
            </div>
          </div>
        )
      }}
    </Stage>
  )
}
