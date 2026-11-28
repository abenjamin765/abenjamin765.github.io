import { Stage, type Act } from '../../../kit'
import { Card, P, Swap } from '../or-shared/shared'

// "Invite with a message, not a swipe." Red moose's card on the gradient feed
// receives an invitation: the card warms, her message appears ("hey! want to
// connect?") and the action turns into the yellow "add to orbit", which is
// tapped. Yellow appears only for accepting.

type S = { invite: boolean; added: boolean }
const REST = { x: 300, y: 150 }

async function script(a: Act<S>) {
  await a.wait(900)
  await a.set({ invite: true })
  await a.wait(1500)
  await a.click({ at: 'accept', x: 0.55, y: 0.5 })
  await a.set({ added: true })
  await a.move(REST, { duration: 500 })
  await a.wait(2000)
  await a.set({ invite: false, added: false })
  await a.wait(900)
}

export default function OrInvite() {
  return (
    <Stage<S>
      width={340}
      height={300}
      compact={{ below: 480, width: 342, height: 300 }}
      initial={{ invite: false, added: false }}
      poster={{ invite: true, added: false }}
      script={script}
      cursor={{ at: REST, style: 'touch' }}
      className="or"
    >
      {(s) => (
        <div className="or-abs or-grad" style={{ left: 14, right: 14, top: 0, height: 340, borderRadius: 18 }}>
          <Card
            p={P.redMoose}
            invite={s.invite}
            photo={s.invite ? 62 : 110}
            cta={<Swap>{s.added ? 'added to orbit' : s.invite ? 'add to orbit' : 'invite to my orbit'}</Swap>}
            style={{ position: 'absolute', left: 12, right: 12, top: 12 }}
          />
        </div>
      )}
    </Stage>
  )
}
