import { AudioLines, Check, Play } from 'lucide-react'
import { Stage, type Act } from '../../../kit'
import './hero.css'

const episode = {
  title: 'Why cities sound different after dark',
  show: 'Night Signal',
  minutes: 52,
  released: 'Nov 6',
  number: 12,
  description: 'The last train leaves, traffic thins, and the city starts sounding like somewhere else.',
}
const played = 34
const remaining = episode.minutes - played
const elapsedCue = `${played} of ${episode.minutes} min played`
const remainingCue = `${remaining} min left`

// Color Lab measured these colors against the card’s #fff surface.
const contrast = { draft: '3.29:1', refined: '7.10:1' }

type Beat = 'draft' | 'inspect' | 'trim' | 'compare' | 'polish' | 'decision'
type Scene = { beat: Beat; cardBeat: Beat; fading: boolean }
const initial: Scene = { beat: 'draft', cardBeat: 'draft', fading: false }
const poster: Scene = { beat: 'decision', cardBeat: 'decision', fading: false }

const commentary: Record<Beat, string> = {
  draft: 'The listener already chose this episode. What helps them pick it back up?',
  inspect: 'The card says 52 minutes. This listener has heard 34. Their place comes from playback state.',
  trim: 'I’ll move release info into details and put progress next to Resume.',
  compare: 'I’ll try time left beside Resume. Does the listener have time to finish?',
  polish: 'The show name is faint and Resume blends into the card. I’ll make both easier to see.',
  decision: 'Keep 18 min left beside Resume. I can tell at a glance if I have time.',
}

async function script(act: Act<Scene>) {
  await act.wait(3800)
  await act.set({ beat: 'inspect', cardBeat: 'inspect' })
  act.mark('playback')
  await act.wait(3550)
  await act.set({ beat: 'trim' })
  await act.wait(580)
  await act.set({ cardBeat: 'trim' })
  act.mark('elapsed')
  await act.wait(2370)
  await act.set({ beat: 'compare' })
  await act.wait(580)
  await act.set({ cardBeat: 'compare' })
  act.mark('remaining')
  await act.wait(2670)
  await act.set({ beat: 'polish' })
  await act.wait(700)
  await act.set({ cardBeat: 'polish' })
  act.mark('contrast')
  await act.wait(2850)
  await act.set({ beat: 'decision', cardBeat: 'decision' })
  act.mark('decision')
  await act.wait(4750)
  await act.set({ fading: true })
  await act.wait(210)
  await act.snap({ ...initial, fading: true })
  await act.wait(55)
  await act.set({ fading: false })
  await act.wait(210)
}

function EpisodeCard({ beat }: { beat: Beat }) {
  const compact = beat !== 'draft' && beat !== 'inspect'
  const showsRemaining = compact && beat !== 'trim'
  const polished = beat === 'polish' || beat === 'decision'

  return (
    <article className="sh-podcast__card" data-compact={compact || undefined} data-polished={polished || undefined}>
      <div className="sh-podcast__identity">
        <span className="sh-podcast__art" />
        <div>
          <div className="sh-podcast__show">{episode.show}</div>
          <h3>{episode.title}</h3>
        </div>
      </div>
      <div className="sh-podcast__extra">
        <div className="sh-podcast__extra-clip">
          <div className="sh-podcast__extra-body">
            <div className="sh-podcast__metadata">
              <span>{episode.released}</span>
              <span data-inspected={beat === 'inspect' || undefined}>{episode.minutes} min</span>
              <span>Episode {episode.number}</span>
            </div>
            <p>{episode.description}</p>
          </div>
        </div>
      </div>
      <div className="sh-podcast__controls">
        <div className="sh-podcast__progress" data-remaining={showsRemaining || undefined}>
          <span className="sh-podcast__elapsed">{elapsedCue}</span>
          <span className="sh-podcast__remaining">{remainingCue}</span>
        </div>
        <span className="sh-podcast__resume"><Play size={15} strokeWidth={2.15} />Resume</span>
      </div>
    </article>
  )
}

function Evidence({ beat, cardBeat }: { beat: Beat; cardBeat: Beat }) {
  if (beat === 'draft') {
    return (
      <div className="sh-podcast__evidence">
        <h3>View model</h3>
        <p>Episode <span className="sh-podcast__evidence-plus">+</span> listener’s playback state</p>
      </div>
    )
  }

  if (beat === 'inspect') {
    return (
      <div className="sh-podcast__evidence">
        <h3>Playback state</h3>
        <div className="sh-podcast__calculation">
          <span><b>{episode.minutes} min</b><small>Episode length</small></span>
          <span className="sh-podcast__math-symbol">−</span>
          <span><b>{played} min</b><small>Played</small></span>
          <span className="sh-podcast__math-symbol">=</span>
          <span><b>{remaining} min</b><small>Left</small></span>
        </div>
      </div>
    )
  }

  if (beat === 'trim' || beat === 'compare') {
    return (
      <div className="sh-podcast__evidence">
        <h3>Atlas · Group related cues</h3>
        <div className="sh-podcast__alternatives">
          <div data-previewed={cardBeat === 'trim' || undefined}><span>Elapsed</span><b>{elapsedCue}</b></div>
          <div data-previewed={cardBeat === 'compare' || undefined}><span>Remaining</span><b>{remainingCue}</b></div>
        </div>
      </div>
    )
  }

  const measuredAfter = cardBeat === 'polish' || cardBeat === 'decision'
  return (
    <div className="sh-podcast__evidence">
      <h3>Color Lab · Show name on white</h3>
      <div className="sh-podcast__contrast">
        <span>{contrast.draft}</span>
        {measuredAfter && <><span aria-hidden="true">→</span><b>{contrast.refined}</b></>}
        <small>{measuredAfter && <Check size={13} strokeWidth={2} />}4.5:1 minimum</small>
      </div>
    </div>
  )
}

const description = `Shapes product vision. A designer and agent refine a podcast card in Continue Listening. The draft foregrounds publication details and the full ${episode.minutes}-minute runtime. The agent uses playback state to compare ${elapsedCue} with ${remainingCue}, simplifies the card, and gives Resume a clear button. Color Lab measures show-name contrast rising from ${contrast.draft} to ${contrast.refined}. The designer chooses ${remainingCue} beside Resume so the listener can decide whether they have time to finish.`

export default function ShapesHero() {
  return (
    <div role="img" aria-label={description}>
      <Stage<Scene> width={960} height={423} compact={{ below: 700, width: 360, height: 562 }}
        initial={initial} poster={poster} script={script} seen={0.6} className="sh-podcast">
        {({ beat, cardBeat, fading }) => (
          <div className="sh-podcast__surface" data-fading={fading || undefined}>
            <header className="sh-podcast__header">
              <span className="sh-podcast__section"><AudioLines size={17} strokeWidth={1.85} /> Podcast home</span>
              <span className="sh-podcast__vision">Shapes · Product vision</span>
            </header>
            <div className="sh-podcast__workspace">
              <section className="sh-podcast__preview">
                <h2>Continue Listening</h2>
                <EpisodeCard beat={cardBeat} />
              </section>
              <aside className="sh-podcast__review">
                <div key={beat} className="sh-podcast__review-beat">
                  <div className="sh-podcast__speaker" data-designer={beat === 'decision' || undefined}>
                    {beat === 'decision' ? 'Designer' : 'Agent designer'}
                  </div>
                  <p className="sh-podcast__commentary">{commentary[beat]}</p>
                  <Evidence beat={beat} cardBeat={cardBeat} />
                </div>
              </aside>
            </div>
          </div>
        )}
      </Stage>
    </div>
  )
}
