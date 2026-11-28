import { Keyboard, Phone, Stage, type Act, type Layout } from '../../../kit'
import { Bar, Card, P, Row, Tabs } from '../or-shared/shared'
import './hero.css'

// Orbit's core loop, in the current design. The splash ("orbit", consulting
// the stars) gives way to Discover: the gradient feed with red moose's card.
// The feed scrolls to her actions, "invite to my orbit" opens the invite
// dialog, a message is typed (no swiping: an invitation is a sentence), and
// "send invite" closes it. On "my orbit" red moose lands in the third of five
// slots, "invite sent just now". The countdown to midnight ticks in the bar.

type S = { splash: boolean; scrolled: boolean; dialog: boolean; msg: string; tab: 'discover' | 'orbit'; sent: boolean; min: string }
const MSG = 'i love your glasses. want to connect and chat?'
const initial: S = { splash: true, scrolled: false, dialog: false, msg: '', tab: 'discover', sent: false, min: '13' }
const poster: S = { splash: false, scrolled: true, dialog: false, msg: MSG, tab: 'orbit', sent: true, min: '12' }

// Per layout: the phone's width and top, and the screen height (points) the stage shows
const GEO: Record<Layout, { w: number; left: number; top: number }> = {
  wide: { w: 360, left: 300, top: 20 },
  compact: { w: 322, left: 18, top: 18 },
}
const H: Record<Layout, number> = { wide: 480, compact: 470 }
const REST: Record<Layout, { x: number; y: number }> = { wide: { x: 720, y: 380 }, compact: { x: 300, y: 430 } }
const visible = (l: Layout) => {
  const g = GEO[l]
  const s = g.w / 428
  return Math.floor((H[l] - g.top - 13 * s) / s)
}

async function script(a: Act<S>) {
  await a.wait(1000)
  await a.set({ splash: false })
  await a.wait(800)
  await a.set({ scrolled: true })
  await a.wait(900)
  a.mark('invite')
  await a.click('invite')
  await a.set({ dialog: true })
  await a.wait(450)
  await a.type('msg', MSG, { interval: 32 })
  await a.wait(350)
  await a.click('send')
  await a.set({ dialog: false })
  await a.wait(550)
  a.mark('orbit')
  await a.click('tab-orbit')
  await a.set({ tab: 'orbit' })
  await a.wait(350)
  await a.set({ sent: true })
  await a.move(REST[a.layout], { duration: 600 })
  await a.wait(500)
  await a.set({ min: '12' })
  await a.wait(2200)
  // Back to the splash: the gradient covers the list, then the scene resets under it
  await a.set({ splash: true })
  await a.wait(500)
  await a.snap({ scrolled: false, dialog: false, msg: '', tab: 'discover', sent: false, min: '13' })
  await a.wait(300)
}

export default function OrHero() {
  return (
    <Stage<S>
      width={960}
      height={H.wide}
      compact={{ below: 640, width: 358, height: H.compact }}
      initial={initial}
      poster={poster}
      script={script}
      ground={['#9fe3f7', '#f6b3c0', '#cdb6f7']}
      cursor={{ at: { wide: REST.wide, compact: REST.compact }, style: 'touch' }}
      className="or or-hero"
    >
      {(s, _r, layout) => {
        const g = GEO[layout]
        const V = visible(layout)
        const barTop = V - 76
        // Scroll the feed so the card's actions sit just above the bar
        const scroll = s.scrolled ? 120 + 519 + 14 - barTop : 0
        const orbit = s.tab === 'orbit'
        return (
          <Phone width={g.w} dark={s.splash} className="or-phone" style={{ left: g.left, top: g.top }}>
            <div className="or-scr" style={{ height: V }}>
              <div className="or-feed or-fade" data-off={orbit || undefined}>
                <div className="or-feed__in" style={{ transform: `translateY(${-scroll}px)` }}>
                  <Card p={P.redMoose} />
                  <Card p={P.greenCat} />
                </div>
              </div>
              <div className="or-orbit or-fade" data-off={!orbit || undefined} style={{ bottom: 76 }}>
                <div className="or-list">
                  <Row p={P.silverPanda} sub="2 new messages" action="open chat" hi />
                  <Row p={P.greenCat} sub="invite sent 2hr ago" action="cancel" />
                  <div className="or-slot" data-in={s.sent || undefined}>
                    <Row />
                    <Row p={P.redMoose} sub="invite sent just now" action="cancel" hi={s.sent && s.min === '13'} />
                  </div>
                  <Row />
                  <Row />
                </div>
              </div>
              <div className="or-header" style={{ height: 100 }}>
                <div style={{ position: 'absolute', left: 0, right: 0, top: 72 }}>
                  <Tabs on={s.tab} dot="orbit" />
                </div>
              </div>
              <div style={{ position: "absolute", left: 0, right: 0, top: barTop, height: 874 - barTop, background: "#fff", zIndex: 2 }}>
                <Bar time={`11:${s.min}`} />
              </div>
              <div className="or-veil" data-on={s.dialog || undefined} />
              <div className="or-dialog" data-on={s.dialog || undefined}>
                <p>invite <b>red moose</b> to your orbit</p>
                <div className="or-field">
                  {s.msg}
                  <i className="or-caret" />
                </div>
                <div className="or-card__act" style={{ padding: '18px 0 0' }}>
                  <span className="or-hide">cancel</span>
                  <span className="or-btn" data-target="send" data-cursor="pointer">send invite</span>
                </div>
              </div>
              <div className="or-kb" data-on={s.dialog || undefined} style={{ top: V - 150 }}>
                <Keyboard typed={s.msg} shift={false} suggestions={['“The”', 'the', 'to']} />
              </div>
              <div className="or-splash" data-on={s.splash || undefined}>
                <div style={{ position: 'absolute', left: 0, right: 0, top: V / 2 - 70, textAlign: 'center' }}>
                  <div className="or-word" style={{ fontSize: 104 }}>orbit</div>
                  <p>consulting the stars. they’re typing...</p>
                </div>
              </div>
            </div>
          </Phone>
        )
      }}
    </Stage>
  )
}
