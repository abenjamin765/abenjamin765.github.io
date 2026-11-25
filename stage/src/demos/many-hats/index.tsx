import { Avatar, Bar, Button, Check, Collapse, Roll, Stage, Text, Window, type Act } from '../../../kit'
import './many-hats.css'

// Many Hats: a decision thread. The product lead proposes an MVP, an
// independent critic challenges it (three items go struck as it lands), the
// agents ask You to approve, You approve, and the decision is recorded citing
// the critique. Agents prepare and challenge; the human approves.
// Beats: proposal, challenge + strike, approval card, click Approve, record.
// Reset has a cause: the decision is filed, the thread is done, and the
// next thread in the sidebar opens.

const SCOPE = ['Place hold', 'Ready notice', 'Pickup window', 'Branch transfers', 'Waitlist incentives', 'Notification preference center']

type S = { proposal: boolean; critic: boolean; struck: number; ask: boolean; picked: boolean; rec: boolean; out: boolean; next: boolean }
const initial: S = { proposal: true, critic: false, struck: 0, ask: false, picked: false, rec: false, out: false, next: false }
const poster: S = { proposal: true, critic: true, struck: 3, ask: true, picked: true, rec: true, out: false, next: false }

async function script(a: Act<S>) {
  await a.wait(2200)
  a.mark('critic')
  a.put({ critic: true })
  await a.wait(900)
  a.mark('strike')
  await a.stagger([1, 2, 3], async (n) => a.put({ struck: n }), 260)
  await a.wait(1500)
  a.mark('ask')
  a.put({ ask: true })
  await a.wait(1200)
  a.mark('approve')
  await a.click({ at: 'approve', x: 0.5, y: 0.5 })
  a.put({ picked: true })
  await a.wait(900)
  a.mark('record')
  a.put({ rec: true })
  await a.move({ wide: { x: 880, y: 440 }, compact: { x: 330, y: 520 } })
  await a.wait(3000)
  a.mark('next')
  void a.move({ wide: { x: 900, y: 300 }, compact: { x: 330, y: 330 } })
  a.put({ out: true, next: true })
  await a.wait(340)
  a.snap({ critic: false, struck: 0, ask: false, picked: false, rec: false })
  await a.wait(20)
  a.put({ out: false, next: false })
  await a.wait(500)
}

function Who({ name, tone = 'ink', note }: { name: string; tone?: 'ink' | 'accent'; note?: string }) {
  return (
    <div className="mh-who">
      <Avatar name={name} tone={tone} size={20} />
      <Text className="mh-name">{name}</Text>
      {note && <Text className="mh-note">{note}</Text>}
    </div>
  )
}

export default function ManyHats() {
  return (
    <Stage width={960} height={480} compact={{ below: 600, width: 358, height: 480 }} initial={initial} poster={poster} script={script} play="loop" accent="#2747d6" cursor={{ at: { wide: { x: 900, y: 300 }, compact: { x: 330, y: 330 } } }} className="mh">
      {(s, _r, layout) => {
        const left = SCOPE.length - s.struck
        const body = (
          <div className="mh-body" data-out={s.out || undefined}>
              <Collapse open={!s.ask}><div className="mh-brief"><Text>Scope a first release for Library Holds</Text></div></Collapse>
              <Collapse open={s.proposal} reveal="drop">
                <div className="mh-msg">
                  <Who name="Product lead" note="proposed" />
                  <div className="mh-card">
                    <div className="mh-head">
                      <Text className="mh-title">MVP scope</Text>
                      <Roll className="mh-count">{`${left} of 6 in scope`}</Roll>
                    </div>
                    <div className="mh-items">
                      {SCOPE.map((t, i) => (
                        <span key={t} className="mh-item" data-struck={s.struck > i - 3 && i >= 3 ? '' : undefined}>
                          <span className="mh-item__t">{t}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Collapse>
              <Collapse open={s.critic} reveal="drop">
                <div className="mh-msg">
                  <Who name="Critic" note="challenge #2" />
                  <div className="mh-card mh-card--line">
                    <Text className="mh-quote">Transfers, incentives and preferences exceed the core pickup need.</Text>
                  </div>
                </div>
              </Collapse>
              <Collapse open={s.ask} reveal="drop">
                <div className="mh-msg">
                  <Who name="Product lead" note="for You" />
                  <div className="mh-card mh-ask">
                    <Text className="mh-quote">Accept the smaller direction?</Text>
                    <span className="mh-btns">
                      <Button variant="primary" data-target="approve" data-cursor="pointer" icon={s.picked ? <Check on size={14} /> : undefined}>{s.picked ? 'Approved' : 'Approve'}</Button>
                      <span className="mh-revise" data-off={s.picked || undefined}><Button data-target="revise" data-cursor="pointer">Revise</Button></span>
                    </span>
                  </div>
                </div>
              </Collapse>
              <Collapse open={s.rec} reveal="drop">
                <div className="mh-msg">
                  <Who name="You" tone="accent" note="approved" />
                  <div className="mh-card mh-rec">
                    <Check on size={16} />
                    <Text className="mh-title">Decision recorded</Text>
                    <Text className="mh-cite">Cites: Critic · challenge #2</Text>
                  </div>
                </div>
              </Collapse>
            </div>
        )
        return (
          layout === 'compact' ? (
            <div className="mh-flat">
            {body}
            </div>
          ) : (
          <Window
            title="Library Holds"
            className="mh-win"
            sidebarWidth={176}
            sidebar={layout === 'compact' ? undefined : (
              <div className="mh-side">
                <div className="mh-thread" data-on={!s.next || undefined}>Library Holds</div>
                <div className="mh-thread" data-on={s.next || undefined}>Pickup flows</div>
                <Bar w="70%" h={8} r={4} tone={2} />
                <Bar w="56%" h={8} r={4} tone={2} />
                <Bar w="64%" h={8} r={4} tone={2} />
              </div>
            )}
          >
            {body}
          </Window>
          )
        )
      }}
    </Stage>
  )
}
