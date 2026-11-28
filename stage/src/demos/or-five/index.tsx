import { Stage, type Act } from '../../../kit'
import { P, Row, Tabs, type Person, type RowAction } from '../or-shared/shared'
import './five.css'

// "Five people, then you're full." The orbit list's five slots fill one by
// one, "open" giving way to a person. On the fifth, the list says the orbit is
// full and the Discover tab dims: no more invites, and you stop appearing in
// other people's Discover until the reset. Ambient, no cursor.

type S = { n: number }
const ROWS: [Person, string, RowAction][] = [
  [P.silverPanda, '2 new messages', 'open chat'],
  [P.redMoose, 'invite sent 30min ago', 'cancel'],
  [P.greenCat, 'invite sent 2hr ago', 'cancel'],
  [P.coralFox, 'invite sent just now', 'cancel'],
  [P.violetLizard, 'invite sent just now', 'cancel'],
]

async function script(a: Act<S>) {
  await a.wait(800)
  for (let n = 3; n <= 5; n++) {
    await a.set({ n })
    await a.wait(n === 5 ? 400 : 700)
  }
  await a.wait(3000)
  await a.set({ n: 2 })
  await a.wait(1000)
}

export default function OrFive() {
  return (
    <Stage<S> width={340} height={300} compact={{ below: 480, width: 342, height: 300 }} initial={{ n: 2 }} poster={{ n: 5 }} script={script} className="or or-five">
      {(s) => {
        const full = s.n === 5
        return (
          <div className="or-abs of-panel">
            <div className="of-head">
              <Tabs on="orbit" dim={full} />
            </div>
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
        )
      }}
    </Stage>
  )
}
