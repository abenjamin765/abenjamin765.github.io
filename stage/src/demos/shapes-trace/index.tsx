import { AlignCenter, AlignLeft, AlignRight, Box, ChevronDown, ChevronRight, CirclePlus, Clock, Database, Ellipsis, Palette, Type, Workflow } from 'lucide-react'
import { Segmented, Stage, Toggle, type Act } from '../../../kit'
import './shapes.css'

// Shapes: define the model once, and every representation follows.
// One surface in two states. The white modeling panel opens into the dark
// styling window (its rect, color and radius grow as one shape; the header
// stays put and recolors). Beats: turn song.Explicit? on; press the palette
// button and the panel opens; Size M to L; List to Card; the cursor presses
// the connector button and the window folds back into the panel, which is
// the reset.

type S = { open: boolean; explicit: boolean; size: number; card: boolean; pulse: boolean }
const initial: S = { open: false, explicit: false, size: 2, card: false, pulse: false }
const poster: S = { open: true, explicit: true, size: 3, card: true, pulse: false }

async function script(a: Act<S>) {
  await a.wait(300)
  a.mark('explicit')
  await a.click({ at: 'explicit', x: 0.5, y: 0.5 })
  a.put({ explicit: true })
  await a.wait(250)
  a.mark('open')
  await a.click({ at: 'palette', x: 0.5, y: 0.5 })
  a.put({ open: true })
  // the effect of Explicit: the E badge rings once the styling view has arrived
  await a.wait(850)
  a.mark('pulse')
  a.put({ pulse: true })
  await a.wait(700)
  a.put({ pulse: false })
  a.mark('size')
  await a.click({ at: 'size-l', x: 0.5, y: 0.9 })
  a.put({ size: 3 })
  await a.wait(700)
  a.mark('card')
  await a.click({ at: 'view-card', x: 0.5, y: 0.9 })
  a.put({ card: true })
  await a.move({ at: 'connector', x: 0.5, y: 2.2 })
  await a.wait(1800)
  a.mark('reset')
  await a.click({ at: 'connector', x: 0.5, y: 0.5 })
  // folding back: everything the loop changed returns while the surface closes
  a.put({ open: false, explicit: false, size: 2, card: false })
  await a.move({ at: 'palette', x: -1.5, y: 3 })
  await a.wait(500)
}

const SONGS = [
  { title: 'Low Tide', meta: 'Marlow Fen · Stillroom Sessions · 4:18', art: 'linear-gradient(160deg,#27456b,#e0866a)' },
  { title: 'Lanterns', meta: 'The Quiet Hours · Northlight · 3:22', art: 'radial-gradient(circle at 50% 42%,#fff2c9 0 18%,transparent 19%),linear-gradient(160deg,#f2b84e,#c9472f)' },
  { title: 'Still Glass', meta: 'Ines Varga · Single · 3:19', art: 'linear-gradient(150deg,#1f6f63,#b9e2c3)' },
  { title: 'Harbor Lights', meta: 'Sela Moor · Quiet Weather · 3:44', art: 'linear-gradient(160deg,#41365e,#d68aa6)', muted: true },
  { title: 'Slow Orchard', meta: 'Tomas Reyes · Single · 2:58', art: 'linear-gradient(150deg,#8a6a3a,#e8d3a0)', muted: true },
]
const SIZES = ['XS', 'S', 'M', 'L', 'XL']
const TITLE_PX = [12, 14, 16, 24, 28]

const Attr = ({ prefix, name, icon, dim, children }: { prefix: string; name: string; icon: React.ReactNode; dim?: boolean; children?: React.ReactNode }) => (
  <div className="sh-attr" data-dim={dim || undefined}>
    <i className="sh-attr__dot" />
    <Database size={16} strokeWidth={1.5} />
    <span className="sh-attr__name"><span>{prefix}.</span>{name}</span>
    <span className="sh-attr__end">{children ?? icon}</span>
  </div>
)

export default function ShapesTrace() {
  return (
    <Stage<S> width={960} height={480} compact={{ below: 600, width: 358, height: 452 }} initial={initial} poster={poster} script={script} cursor={{ at: 'rest' }} className="sh">
      {(s) => (
        <>
          <section className="mor" data-open={s.open || undefined}>
            <header className="mor-head">
              <span className="mor-cube"><Box size={15} strokeWidth={1.6} /></span>
              <span className="mor-crumb">Playlist<ChevronRight size={13} /><b>Song</b></span>
              <Segmented className="sh-dseg sh-views" items={['Card', 'List', 'Table']} value={s.card ? 0 : 1} targets={['view-card', 'view-list', undefined]} cursor="pointer" />
              <span className="mor-btn mor-btn--palette" data-target="palette" data-cursor="pointer"><Palette size={15} strokeWidth={1.5} /></span>
              <span className="mor-btn mor-btn--link" data-target="connector" data-cursor="pointer"><Workflow size={15} strokeWidth={1.5} /></span>
            </header>

            <div className="mor-model">
              <div className="sh-box sh-ident">
                <span className="sh-cap">Identifier</span>
                <div className="sh-ident__row"><Database size={16} strokeWidth={1.5} /><span className="sh-attr__name"><span>song.</span>Title</span></div>
              </div>
              <div className="sh-box sh-attrs">
                <div className="sh-tabs">
                  <span>Taxonomy</span><span data-on>Attributes</span><span>Actions</span>
                  <CirclePlus size={15} strokeWidth={1.5} className="sh-tabs__add" />
                </div>
                <Attr prefix="song" name="Duration" icon={<Clock size={15} strokeWidth={1.4} />} />
                <Attr prefix="album" name="Title" icon={<Type size={15} strokeWidth={1.4} />} />
                <Attr prefix="playlist" name="Title" icon={<Type size={15} strokeWidth={1.4} />} />
                <Attr prefix="artist" name="Name" icon={<Type size={15} strokeWidth={1.4} />} />
                <Attr prefix="song" name="Explicit?" icon={null} dim={!s.explicit}>
                  <Toggle on={s.explicit} className="sh-toggle" data-target="explicit" data-cursor="pointer" />
                </Attr>
              </div>
            </div>

            <div className="mor-style">
              <aside className="sh-insp">
                <div className="sh-insp__title"><Database size={16} strokeWidth={1.5} /><span><i>song.</i>Title</span></div>
                <div className="sh-insp__row"><span>Text Style</span><b>Song Title<ChevronDown size={13} /></b></div>
                <div className="sh-insp__sec"><span>Size</span>
                  <Segmented className="sh-dseg" items={SIZES} value={s.size} targets={['size-xs', 'size-s', 'size-m', 'size-l', 'size-xl']} cursor="pointer" />
                </div>
                <div className="sh-insp__sec sh-extra"><span>Width</span>
                  <Segmented className="sh-dseg" items={['Auto width', 'Fill container']} value={0} />
                </div>
                <div className="sh-insp__sec sh-extra"><span>Alignment</span>
                  <Segmented className="sh-dseg" items={[<AlignLeft key="l" size={14} />, <AlignCenter key="c" size={14} />, <AlignRight key="r" size={14} />]} value={0} />
                </div>
                <div className="sh-insp__sec sh-extra"><span>Opacity</span>
                  <Segmented className="sh-dseg" items={['0', '25', '50', '75', '100']} value={4} />
                </div>
              </aside>
              <div className="sh-pane" data-mode={s.card ? 'card' : 'list'} style={{ ['--t' as string]: `${TITLE_PX[s.size]}px` }}>
                {SONGS.map((g, i) => (
                  <div key={g.title} className="sh-song" data-muted={('muted' in g) || undefined} style={{ ['--i' as string]: i, ['--col' as string]: i % 3, ['--row' as string]: Math.floor(i / 3) }}>
                    <span className="sh-art" style={{ background: g.art }} />
                    <div className="sh-body">
                      <div className="sh-title" data-sel={i === 0 || undefined}>{g.title}</div>
                      <div className="sh-meta"><span className="sh-e" data-on={(i === 1 && s.explicit) || undefined} data-pulse={(i === 1 && s.pulse) || undefined}><em>E</em></span>{g.meta}</div>
                    </div>
                    <Ellipsis size={15} className="sh-more" />
                  </div>
                ))}
              </div>
            </div>
          </section>
          <span data-target="rest" className="sh-rest" />
        </>
      )}
    </Stage>
  )
}
