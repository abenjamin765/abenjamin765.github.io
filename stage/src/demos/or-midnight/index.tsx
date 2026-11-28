import { Roll, Stage, type Act } from '../../../kit'
import { Card, P, Silhouette } from '../or-shared/shared'
import './midnight.css'

// "Your profile lasts until midnight." The onboarding's confirmation ("are
// you ready? this will be your profile until midnight") with blue
// caterpillar's card, beside the countdown chip ticking toward 00:00. At
// midnight the profile is gone and the day starts fresh at "take a selfie".

type S = { t: number; fresh: boolean }
const START = 5

async function script(a: Act<S>) {
  await a.wait(700)
  for (let t = START - 1; t >= 0; t--) {
    await a.set({ t })
    await a.wait(t ? 1000 : 500)
  }
  a.mark('midnight')
  await a.set({ fresh: true })
  await a.wait(2400)
  await a.set({ fresh: false, t: START })
  await a.wait(600)
}

export default function OrMidnight() {
  return (
    <Stage<S> width={700} height={300} compact={{ below: 560, width: 342, height: 300 }} initial={{ t: START, fresh: false }} poster={{ t: 3, fresh: false }} script={script} className="or om">
      {(s, _r, layout) => {
        const c = layout === 'compact'
        const clock = s.fresh ? '23:59:59' : `00:00:0${s.t}`
        return (
          <>
            <div className="om-time" data-c={c || undefined}>
              <span className="or-clock om-chip" data-zero={(!s.fresh && s.t === 0) || undefined}>
                <Roll>{clock}</Roll>
              </span>
              <div className="om-cap">
                <p className="or-fade" data-off={s.fresh || undefined}>until midnight, when every profile resets</p>
                <p className="or-fade" data-off={!s.fresh || undefined}>a new day. everyone starts fresh.</p>
              </div>
            </div>
            <div className="or-abs om-panel" data-c={c || undefined}>
              <div className="om-layer or-grad or-fade" data-off={s.fresh || undefined}>
                <h4>are you ready?</h4>
                <p>this will be your profile until midnight—make sure everything looks good</p>
                <Card p={P.me} className="om-card" photo={c ? 120 : 150} />
              </div>
              <div className="om-layer om-fresh or-fade" data-off={!s.fresh || undefined}>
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
