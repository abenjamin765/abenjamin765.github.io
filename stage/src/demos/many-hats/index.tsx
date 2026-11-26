import { Avatar, Badge, Button, Check, Collapse, Stage, Text, Window, type Act } from '../../../kit'
import allie from './hats/allie.png'
import charlie from './hats/charlie.png'
import echo from './hats/echo.png'
import finn from './hats/finn.png'
import liza from './hats/liza.png'
import luke from './hats/luke.png'
import sentry from './hats/sentry.png'
import './many-hats.css'

// Many Hats on "Library Holds". The human briefs; Liza routes to Luke, Charlie
// and Echo (Working, then Done with an artifact); Allie challenges the scope and
// two plan items are struck; Liza asks You to approve; the decision is recorded
// citing Allie; Finn builds and Sentry verifies into a PR that waits for You.
// Reset cause: the finished thread scrolls up and out, the next thread scrolls in.

const HATS = { liza, luke, charlie, echo, allie, finn, sentry }
const SCOPE = ['Place hold', 'Ready notice', 'Pickup window', 'Branch transfers', 'Waitlist incentives']
const ROWS = [
  { who: 'luke', text: 'Hold · Patron · Item', file: 'objects.md' },
  { who: 'charlie', text: 'Place → Ready → Pickup', file: 'pickup-flow.md' },
  { who: 'echo', text: 'Ready notice', file: 'copy.md' },
] as const

type Out = 'idle' | 'up' | 'below'
type S = { done: number; critic: boolean; struck: number; ask: boolean; picked: boolean; rec: boolean; pr: number; out: Out }
const initial: S = { done: 0, critic: false, struck: 0, ask: false, picked: false, rec: false, pr: 0, out: 'idle' }
const poster: S = { done: 3, critic: true, struck: 2, ask: true, picked: true, rec: true, pr: 3, out: 'idle' }

async function script(a: Act<S>) {
  await a.wait(900)
  a.mark('route')
  a.put({ done: 1 })
  await a.wait(400)
  a.put({ done: 2 })
  await a.wait(400)
  a.put({ done: 3 })
  await a.wait(900)
  a.mark('critic')
  a.put({ critic: true })
  await a.wait(600)
  a.mark('strike')
  await a.stagger([1, 2], async (n) => a.put({ struck: n }), 240)
  await a.wait(800)
  a.mark('ask')
  a.put({ ask: true })
  await a.wait(700)
  a.mark('approve')
  await a.click({ at: 'approve', x: 0.88, y: 0.82 })
  a.put({ picked: true })
  await a.wait(450)
  a.mark('record')
  a.put({ rec: true })
  await a.wait(550)
  a.mark('build')
  a.put({ pr: 1 })
  await a.wait(700)
  a.put({ pr: 2 })
  await a.wait(700)
  a.mark('payoff')
  a.put({ pr: 3 })
  void a.move({ wide: { x: 820, y: 400 }, compact: { x: 300, y: 560 } })
  await a.wait(2400)
  a.mark('next')
  a.put({ out: 'up' })
  await a.wait(560)
  a.snap({ done: 0, critic: false, struck: 0, ask: false, rec: false, pr: 0, out: 'below' })
  await a.wait(40)
  a.put({ out: 'idle' })
  await a.wait(700)
  a.snap({ picked: false })
}

const Hat = ({ who, size = 32 }: { who: keyof typeof HATS; size?: number }) => (
  <img className="mh-hat" src={HATS[who]} width={size} height={size} alt="" />
)

const Label = ({ name, role }: { name: string; role: string }) => (
  <div className="mh-label">
    <Text className="mh-name">{name}</Text>
    <Text className="mh-role">{role}</Text>
  </div>
)

const Plan = ({ struck }: { struck: number }) => (
  <div className="mh-plan">
    <Text className="mh-title">Scope</Text>
    {SCOPE.map((t, i) => (
      <span key={t} className="mh-item" data-struck={i >= 3 && struck > i - 3 ? '' : undefined}><span className="mh-item__t">{t}</span></span>
    ))}
  </div>
)

function Pr({ pr }: { pr: number }) {
  return (
    <div className="mh-pr">
      <Text className="mh-title">feat: holds &amp; pickup MVP</Text>
      <div className="mh-pr__row">
        <Hat who="finn" size={28} />
        <Text className="mh-pr__t">Finn builds</Text>
        <Check on={pr >= 2} pending={pr === 1} size={18} />
      </div>
      <div className="mh-pr__row">
        <Hat who="sentry" size={28} />
        <Text className="mh-pr__t">12 tests passed</Text>
        <Check on={pr >= 3} pending={pr === 2} size={18} />
      </div>
      <Collapse open={pr >= 3}>
        <div className="mh-pr__ready"><Badge tone="accent" dot>Ready for your review</Badge></div>
      </Collapse>
    </div>
  )
}

export default function ManyHats() {
  return (
    <Stage width={960} height={480} compact={{ below: 600, width: 358, height: 600 }} initial={initial} poster={poster} script={script} play="loop" accent="#2747d6" cursor={{ at: { wide: { x: 860, y: 330 }, compact: { x: 330, y: 330 } } }} className="mh">
      {(s, _r, layout) => {
        const compact = layout === 'compact'
        const body = (
          <div className="mh-body">
            <div className="mh-scroll" data-out={s.out}>
              <Collapse open={!s.critic}>
                <div className="mh-brief">
                  <Text>Add holds and pickup to the library app.</Text>
                  <Avatar name="You" tone="accent" size={32} />
                </div>
              </Collapse>
              <Collapse open={!(compact && s.critic)}>
              <div className="mh-msg">
                <Hat who="liza" />
                <div className="mh-card">
                  <Label name="Liza" role="Product lead" />
                  {ROWS.map((r, i) => (
                    <Collapse key={r.who} open>
                      <div className="mh-spec">
                        <Hat who={r.who} />
                        <Text className="mh-spec__name">{r.who[0]!.toUpperCase() + r.who.slice(1)}</Text>
                        <Text className="mh-spec__t">{r.text}</Text>
                        <Check on={s.done > i} pending={s.done <= i} size={18} />
                        <span className="mh-file" data-on={s.done > i || undefined}>{r.file}</span>
                      </div>
                    </Collapse>
                  ))}
                </div>
              </div>
              </Collapse>
              <Collapse open={s.critic} reveal="drop">
                <div className="mh-msg">
                  <Hat who="allie" />
                  <div className="mh-card mh-card--line">
                    <Label name="Allie" role="Product critic" />
                    <Text className="mh-quote">Branch transfers and waitlist incentives exceed the core pickup need.</Text>
                    {compact && (
                      <div className="mh-chips">
                        {SCOPE.slice(3).map((t, i) => <span key={t} className="mh-chip" data-struck={s.struck > i || undefined}><span className="mh-item__t">{t}</span></span>)}
                      </div>
                    )}
                  </div>
                </div>
              </Collapse>
              <Collapse open={s.ask} reveal="drop">
                <div className="mh-msg">
                  <Hat who="liza" />
                  <div className="mh-card mh-ask">
                    <div className="mh-ask__row">
                      <div className="mh-ask__q">
                        <Label name="Liza" role="for You" />
                        <Text className="mh-quote">Accept the smaller scope?</Text>
                      </div>
                      <span className="mh-btns">
                        <Button variant="primary" size="large" data-target="approve" data-cursor="pointer" icon={s.picked ? <Check on size={16} /> : undefined}>{s.picked ? 'Approved' : 'Approve'}</Button>
                        <span className="mh-revise" data-off={s.picked || undefined}><Button size="large" data-target="revise" data-cursor="pointer">Revise</Button></span>
                      </span>
                    </div>
                    <Collapse open={s.rec}>
                      <div className="mh-rec"><Check on size={18} /><Text className="mh-title">Decision recorded</Text><Text className="mh-cite">cites Allie</Text></div>
                    </Collapse>
                  </div>
                </div>
              </Collapse>
              {compact && (
                <Collapse open={s.pr > 0} reveal="drop"><div className="mh-msg mh-msg--pr"><Hat who="finn" /><Pr pr={s.pr} /></div></Collapse>
              )}
            </div>
          </div>
        )
        return compact ? (
          <div className="mh-flat">{body}</div>
        ) : (
          <>
            <Window title="Library Holds" className="mh-win">{body}</Window>
            <div className="mh-sat" data-out={s.out === 'idle' ? undefined : ''}>
              <Plan struck={s.struck} />
              <div className="mh-sat__pr" data-in={s.pr > 0 || undefined}><Pr pr={s.pr} /></div>
            </div>
          </>
        )
      }}
    </Stage>
  )
}
