import { Phone, Roll, Stage, States, type Act } from '../../../kit'
import { ACCENT, CAR, Check, Chips, HD } from './shared'

// The pickup email, tapped from the car. Story in three beats in ONE card that
// never moves: pick an arrival time, tap "I'm here" and say which spot you are
// in, then the same card answers "Associate on the way" with a live status.
// The customer sees the store knows, so they stay in the car. Only the card's
// contents change; the email above it holds still.

type S = { eta: string; step: 'eta' | 'spot' | 'done'; spot: string; typing: boolean; prog: number; mins: number; here: boolean }

const initial: S = { eta: '', step: 'eta', spot: '', typing: false, prog: 0, mins: 3, here: false }
const poster: S = { eta: '10 min', step: 'done', spot: '12', typing: false, prog: 2, mins: 3, here: false }

async function script(a: Act<S>) {
  await a.wait(900)
  await a.click('eta-10')
  await a.set({ eta: '10 min' })
  await a.wait(700)
  await a.click('here')
  await a.set({ step: 'spot' })
  await a.wait(500)
  await a.click('spot')
  await a.set({ typing: true })
  await a.type('spot', '12', { interval: 220 })
  await a.wait(500)
  await a.set({ typing: false })
  await a.click('send')
  await a.set({ step: 'done', prog: 1 })
  await a.wait(1500)
  await a.set({ prog: 2 })
  await a.wait(2600)
  await a.set({ mins: 2 })
  await a.wait(2400)
  await a.set({ prog: 3, mins: 1 })
  await a.wait(1700)
  // The order is out: the card goes back to a fresh email for the next order
  await a.set({ step: 'eta', eta: '', spot: '', prog: 0, mins: 3 })
  await a.wait(500)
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
      cursor={{ at: { wide: { x: 700, y: 400 }, compact: { x: 300, y: 420 } }, style: 'touch' }}
      className="pm cp"
    >
      {(s, _rect, layout) => {
        const compact = layout === 'compact'
        const w = compact ? 358 : 384
        return (
          <Phone width={w} className="cp-phone" style={{ left: (compact ? 0 : (960 - w) / 2), top: compact ? 16 : 24 }}>
            <div className="cp-mail">
              <div className="cp-top">
                <img src={HD} alt="The Home Depot" />
                <span lang="es">Lee en Español</span>
              </div>
              <div className="cp-lead">
                <img src={CAR} alt="" />
                <h4>Your order is ready for pickup.</h4>
              </div>
              <p className="cp-sub"><b>Cedartown store</b> · Curbside · 9am to 6pm</p>
              <div className="cp-card">
                <States
                  value={s.step}
                  states={{
                    eta: (
                      <div className="cp-pane">
                        <h5>I’ll be there in…</h5>
                        <Chips sel={s.eta} target />
                        <div className="cp-here" data-target="here">I’m here</div>
                      </div>
                    ),
                    spot: (
                      <div className="cp-pane">
                        <h5>Where are you parked?</h5>
                        <div className="cp-spot">
                          <span className="cp-spot__label">Parking spot</span>
                          <div className="cp-spot__box" data-focused={s.typing || undefined} data-target="spot" data-cursor="ibeam">
                            <span className="cp-spot__ph" data-hide={s.spot ? true : undefined}>Spot number</span>
                            <span className="cp-spot__v">{s.spot}</span>
                          </div>
                        </div>
                        <div className="cp-here" data-target="send">Send to store</div>
                      </div>
                    ),
                    done: (
                      <div className="cp-pane">
                        <div className="cp-done-head">
                          <Check size={32} />
                          <h5>Associate on the way</h5>
                          <span className="cp-eta"><Roll variant="fade">{s.mins > 1 ? `~${s.mins} min` : 'Now'}</Roll></span>
                        </div>
                        <div className="cp-steps">
                          <div className="cp-step" data-on={s.prog >= 1 || undefined}><i />Checked in</div>
                          <div className="cp-step" data-on={s.prog >= 2 || undefined} data-live={s.prog === 2 || undefined}><i />Order ready</div>
                          <div className="cp-step" data-on={s.prog >= 3 || undefined}><i />Coming out</div>
                        </div>
                        <div className="cp-stay">Spot {s.spot || '12'} · Stay in your car</div>
                      </div>
                    ),
                  }}
                />
              </div>
            </div>
          </Phone>
        )
      }}
    </Stage>
  )
}
