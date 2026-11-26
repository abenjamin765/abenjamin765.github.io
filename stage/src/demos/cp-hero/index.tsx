import { Collapse, LockScreen, Notification, Phone, Stage, WALLPAPER, type Act } from '../../../kit'
import { ACCENT, CAR, Check, ETAS, HD } from './shared'
import homer from './img/homer.webp'

// The pickup email, as the customer meets it. An email can't change once it is
// sent, so the answer to a tap comes from outside it: the lock screen shows the
// mail arriving, the email opens and scrolls to its ETA buttons, "15 min" is
// tapped, and a browser sheet slides up over the lower half with the store's
// reply. The email underneath never changes.

type S = { scr: 'lock' | 'mail'; notif: boolean; y: number; sel: boolean; sheet: boolean; dark: boolean }
const initial: S = { scr: 'lock', notif: false, y: 0, sel: false, sheet: false, dark: false }
const poster: S = { scr: 'mail', notif: false, y: 590, sel: true, sheet: true, dark: false }

async function script(a: Act<S>) {
  await a.wait(400)
  await a.set({ notif: true })
  await a.wait(1100)
  await a.click('notif')
  await a.set({ scr: 'mail' })
  await a.wait(1700)
  await a.set({ y: 590 })
  await a.wait(1500)
  await a.click('eta-15')
  await a.set({ sel: true })
  await a.wait(500)
  await a.set({ sheet: true })
  await a.wait(3600)
  // Phone goes to sleep: dark, back to the lock screen, awake again
  await a.set({ dark: true })
  await a.wait(450)
  await a.snap({ scr: 'lock', notif: false, y: 0, sel: false, sheet: false })
  await a.wait(150)
  await a.set({ dark: false })
  await a.wait(350)
}

export default function CpHero() {
  return (
    <Stage<S>
      width={960}
      height={480}
      compact={{ below: 640, width: 358, height: 470 }}
      initial={initial}
      poster={poster}
      script={script}
      accent={ACCENT}
      cursor={{ at: { wide: { x: 640, y: 420 }, compact: { x: 280, y: 420 } }, style: 'touch' }}
      className="pm cp"
    >
      {(s, _rect, layout) => {
        const compact = layout === 'compact'
        const w = compact ? 358 : 420
        const lock = s.scr === 'lock'
        return (
          <Phone width={w} dark={lock} wallpaper={lock ? WALLPAPER : undefined} className="cp-phone" style={{ left: (960 - w) / 2 > 0 && !compact ? (960 - w) / 2 : 0, top: compact ? 16 : 20 }}>
            <div className="cp-mail" data-on={!lock || undefined}>
              <div className="cp-bar"><span>‹ Inbox</span></div>
              <div className="cp-scroll" style={{ transform: `translateY(${-s.y}px)` }}>
                <div className="cp-from">
                  <img src={HD} alt="" />
                  <div><b>The Home Depot</b><span>to me · now</span></div>
                </div>
                <div className="cp-subject">Your order is ready for pickup</div>
                <div className="cp-body">
                  <div className="cp-top"><img src={HD} alt="The Home Depot" /><span lang="es">Lee en Español</span></div>
                  <img className="cp-car" src={CAR} alt="" />
                  <h4>Your order is ready for pickup.</h4>
                  <p>Pick up your order at the <a>Cedartown store</a> curbside between 9am and 6pm before July 7th.</p>
                  <div className="cp-loc"><b>Pickup location</b>Cedartown, Store #1234</div>
                  <p>Let us know when you’re on the way.</p>
                  <div className="cp-eta">
                    <b>I’ll be there in…</b>
                    <div className="cp-etas">
                      {ETAS.map((e) => (
                        <span key={e} className="cp-btn" data-on={(s.sel && e === '15 min') || undefined} data-target={`eta-${e.split(' ')[0]}`}>{e}</span>
                      ))}
                    </div>
                    <span className="cp-solid">I’m here</span>
                  </div>
                  <div className="cp-help"><img src={homer} alt="" /><div><b>Need help?</b>Call the store.</div></div>
                  <small>You received this email because you placed an order at The Home Depot. © The Home Depot</small>
                </div>
              </div>
              <div className="cp-sheet" data-up={s.sheet || undefined}>
                <i className="cp-grab" />
                <div className="cp-sheet__url"><span>thehomedepot.com</span><em>Done</em></div>
                <div className="cp-sheet__row">
                  <Check size={36} />
                  <h5>Thanks, we’ll have it ready in about 15 minutes.</h5>
                </div>
                <p>Park in a curbside spot and tap I’m here when you arrive.</p>
              </div>
            </div>
            <div className="cp-lock" data-gone={!lock || undefined}>
              <LockScreen date="Tuesday, April 23" time="2:34" stack="top">
                <Collapse open={s.notif} reveal="drop">
                  <Notification data-target="notif" icon={<img src={HD} alt="" width={40} height={40} />} title="The Home Depot" body="Your order is ready for pickup." />
                </Collapse>
              </LockScreen>
            </div>
            <div className="cp-sleep" data-on={s.dark || undefined} />
          </Phone>
        )
      }}
    </Stage>
  )
}
