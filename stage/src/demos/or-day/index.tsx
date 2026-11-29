import { Roll, Stage, type Act, type Layout } from '../../../kit'
import { Avatar, Bubble, Card, ChatHead, Compose, P, Row, Silhouette, Swap, Tabs, type Person, type RowAction } from '../or-shared/shared'
import '../or-five/five.css'
import '../or-midnight/midnight.css'
import './day.css'

// One day in Orbit: the four rules as one sequence, on the feed's gradient,
// with one clock (local time) and your orbit's five slots kept on screen
// throughout. 8:48 am an invitation arrives and is accepted; 3:19 pm the orbit
// fills to five and Discover dims; 9:54 pm a chat is ended; 12:00 am the
// profile is gone and the day starts fresh. Each beat starts when the last one
// lands. The only taps are the real ones: accept, and end chat.
// The pieces are the four rule demos' own (or-invite, or-five, or-endchat,
// or-midnight), which the case page still shows one by one.

type Screen = 'discover' | 'orbit' | 'chat' | 'fresh'
type S = { time: string; screen: Screen; cap: number; invite: boolean; added: boolean; n: number; menu: boolean; ended: boolean }

// Fill order: the invite you accept, then the rest of the day's orbit
const ROWS: [Person, string, RowAction][] = [
  [P.redMoose, '0 new messages', 'open chat'],
  [P.silverPanda, '2 new messages', 'open chat'],
  [P.greenCat, 'invite sent 2hr ago', 'cancel'],
  [P.coralFox, 'invite sent just now', 'cancel'],
  [P.violetLizard, 'invite sent just now', 'cancel'],
]
// The rule each beat shows, in the app's lowercase
const CAPS = ['invite with a message, not a swipe.', 'five people, then you’re full.', 'either person can end a chat.', 'a new day. everyone starts fresh.']

const INITIAL: S = { time: '8:48 am', screen: 'discover', cap: 0, invite: false, added: false, n: 0, menu: false, ended: false }
const POSTER: S = { ...INITIAL, time: '12:00 am', screen: 'fresh', cap: 3 }
const REST: Record<Layout, { x: number; y: number }> = { wide: { x: 300, y: 352 }, compact: { x: 320, y: 432 } }

async function script(a: Act<S>) {
  // 8:48 am · an invitation arrives, and is accepted
  await a.wait(500)
  await a.set({ invite: true })
  await a.wait(1100)
  await a.click({ at: 'accept', x: 0.55, y: 0.5 })
  await a.set({ added: true, n: 1 })
  await a.move(REST[a.layout], { duration: 450 })
  await a.wait(300)
  // 3:19 pm · the orbit fills to five
  await a.set({ time: '3:19 pm', screen: 'orbit', cap: 1 })
  await a.wait(500)
  for (let n = 2; n <= 5; n++) {
    await a.set({ n })
    await a.wait(n === 5 ? 900 : 300)
  }
  // 9:54 pm · a chat, ended
  await a.set({ time: '9:54 pm', screen: 'chat', cap: -1 })
  await a.wait(350)
  await a.click('menu')
  await a.set({ menu: true })
  await a.wait(350)
  await a.click({ at: 'end', x: 0.4, y: 0.5 })
  await a.set({ menu: false, ended: true, cap: 2 })
  await a.move(REST[a.layout], { duration: 450 })
  await a.wait(700)
  // 11:59 pm, then midnight · the profile is gone
  await a.set({ time: '11:59 pm' })
  await a.wait(700)
  a.mark('midnight')
  await a.set({ time: '12:00 am', screen: 'fresh', cap: 3, n: 0 })
  await a.wait(1800)
  await a.set(INITIAL)
  await a.wait(500)
}

export default function OrDay() {
  return (
    <Stage<S>
      width={640}
      height={360}
      compact={{ below: 560, width: 342, height: 440 }}
      initial={INITIAL}
      poster={POSTER}
      script={script}
      cursor={{ at: { wide: REST.wide, compact: REST.compact }, style: 'touch', idle: 700 }}
      className="or od"
    >
      {(s, _r, layout) => {
        const c = layout === 'compact' || undefined
        const full = s.n === 5
        return (
          <>
            <div className="or-abs or-grad od-field" />
            <div className="od-side" data-c={c}>
              <span className="or-clock od-clock" data-midnight={s.time === '12:00 am' || undefined}><Roll key={layout}>{s.time}</Roll></span>
              <div className="od-orbit" aria-hidden>
                {ROWS.map(([p], i) => (
                  <span key={p.name} className="od-dot" data-in={s.n > i || undefined}><Avatar p={p} size={c ? 26 : 34} /></span>
                ))}
              </div>
              <div className="od-cap">
                {CAPS.map((t, i) => <p key={t} className="or-fade" data-off={s.cap !== i || undefined}>{t}</p>)}
              </div>
            </div>
            <div className="or-abs od-panel" data-c={c}>
              <div className="od-layer or-grad or-fade" data-off={s.screen !== 'discover' || undefined}>
                <div className="of-head"><Tabs on="discover" /></div>
                <Card
                  p={P.redMoose}
                  invite={s.invite}
                  photo={s.invite ? (c ? 34 : 64) : c ? 96 : 124}
                  cta={<Swap>{s.added ? 'added to orbit' : s.invite ? 'add to orbit' : 'invite to my orbit'}</Swap>}
                  className="od-card"
                />
              </div>
              <div className="od-layer od-list or-five or-fade" data-off={s.screen !== 'orbit' || undefined}>
                <div className="of-head"><Tabs on="orbit" dim={full} /></div>
                <div className="of-note" data-on={full || undefined}>
                  <span><b>your orbit is full</b> · you’re hidden from discover</span>
                </div>
                <div className="or-list">
                  {ROWS.map(([p, sub, action], i) => (
                    <div key={p.name} className="or-slot" data-in={s.n > i || undefined}>
                      <Row />
                      <Row p={p} sub={sub} action={action} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="od-layer or-chatpanel or-fade" data-off={s.screen !== 'chat' || undefined}>
                <div className="or-chatpanel__top">
                  <ChatHead p={P.silverPanda} open={s.menu} />
                  <div className="or-chatmenu" data-open={s.menu || undefined}>
                    <div>
                      <span data-target="end" data-cursor="pointer">end chat</span>
                      <span>report user</span>
                    </div>
                  </div>
                </div>
                <div className="or-thread od-thread" data-ended={s.ended || undefined}>
                  <Bubble me>how are you?</Bubble>
                  <Bubble>fab. u?</Bubble>
                </div>
                <div className="od-ended" data-on={s.ended || undefined}>chat ended</div>
                <div className="od-compose" data-ended={s.ended || undefined}><Compose /></div>
              </div>
              <div className="od-layer om-layer om-fresh or-fade" data-off={s.screen !== 'fresh' || undefined}>
                <h4>take a selfie</h4>
                <p>snap a picture of your face that would make your parents proud</p>
                <Silhouette className="om-sil" />
              </div>
            </div>
          </>
        )
      }}
    </Stage>
  )
}
