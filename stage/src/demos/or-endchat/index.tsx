import { Stage, type Act, type Layout } from '../../../kit'
import { Bubble, ChatHead, Compose, P, Row, Swap } from '../or-shared/shared'
import './endchat.css'

// "Either person can end a chat." A short chat with silver panda; the menu
// opens on "end chat" and "report user", and "end chat" is tapped. In your
// orbit her row now reads "chat ended" with "restart chat"; in hers you read
// "chat ended" with nothing to tap, since only the person who ended it can
// resume it. Restarting is the loop's reset.

type S = { menu: boolean; ended: boolean }
const REST: Record<Layout, { x: number; y: number }> = { wide: { x: 560, y: 270 }, compact: { x: 290, y: 250 } }

async function script(a: Act<S>) {
  await a.wait(900)
  await a.click('menu')
  await a.set({ menu: true })
  await a.wait(800)
  await a.click({ at: 'end', x: 0.4, y: 0.5 })
  await a.set({ menu: false, ended: true })
  await a.move(REST[a.layout], { duration: 500 })
  await a.wait(2600)
  await a.click('restart')
  await a.set({ ended: false })
  await a.move(REST[a.layout], { duration: 500 })
  await a.wait(700)
}

export default function OrEndchat() {
  return (
    <Stage<S>
      width={700}
      height={300}
      compact={{ below: 560, width: 342, height: 300 }}
      initial={{ menu: false, ended: false }}
      poster={{ menu: false, ended: true }}
      script={script}
      cursor={{ at: { wide: REST.wide, compact: REST.compact }, style: 'touch' }}
      className="or oe"
    >
      {(s, _r, layout) => {
        const c = layout === 'compact'
        return (
          <>
            <div className={`or-chatpanel oe-chat${c ? ' or-fade' : ''}`} data-c={c || undefined} data-off={(c && s.ended) || undefined}>
              <div className="or-chatpanel__top">
                <ChatHead p={P.silverPanda} open={s.menu} />
                <div className="or-chatmenu" data-open={s.menu || undefined}>
                  <div>
                    <span data-target="end" data-cursor="pointer">end chat</span>
                    <span>report user</span>
                  </div>
                </div>
              </div>
              <div className="or-thread" data-ended={s.ended || undefined}>
                <Bubble me>how are you?</Bubble>
                <Bubble>fab. u?</Bubble>
              </div>
              {<div className="oe-compose" data-ended={s.ended || undefined}><Compose /></div>}
            </div>
            <div className={`oe-lists${c ? ' or-fade' : ''}`} data-c={c || undefined} data-off={(c && !s.ended) || undefined}>
              <p className="oe-label">your orbit</p>
              <Row
                p={P.silverPanda}
                sub={<Swap>{s.ended ? 'chat ended' : '0 new messages'}</Swap>}
                action={s.ended ? 'restart chat' : 'open chat'}
                target="restart"
              />
              <div className="oe-theirs" data-on={s.ended || undefined}>
                <p className="oe-label">silver panda’s orbit</p>
                <Row p={P.me} sub="chat ended" />
              </div>
            </div>
          </>
        )
      }}
    </Stage>
  )
}
