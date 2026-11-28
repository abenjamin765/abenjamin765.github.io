import type { CSSProperties, ReactNode } from 'react'
import { ChevronLeft, Mail, Menu, X } from 'lucide-react'
import { Roll } from '../../../kit'
import redMoose from './img/red-moose.webp'
import greenCat from './img/green-cat.webp'
import blueCaterpillar from './img/blue-caterpillar.webp'
import silverPanda from './img/silver-panda.webp'
import './orbit.css'

// Shared Orbit UI, recreated from the current Figma design: tabs, the profile
// card, the bottom bar with the countdown chip, orbit-list rows and chat
// pieces. Sizes are the Figma's own points (a 402-wide screen), so they read
// the same inside a Phone and flat in a tile.

export type Person = { name: string; age?: number; miles?: string; bio?: string; img?: string }
export const P = {
  redMoose: { name: 'red moose', age: 32, miles: '3 miles away', bio: 'loves to cook and do yoga', img: redMoose },
  greenCat: { name: 'green cat', age: 29, miles: '6 miles away', img: greenCat },
  silverPanda: { name: 'silver panda', img: silverPanda },
  me: { name: 'blue caterpillar', age: 32, miles: '0 miles away', bio: 'this is a short bio i made up as an example.', img: blueCaterpillar },
  // No sample photo: the app's own selfie placeholder stands in
  coralFox: { name: 'coral fox' },
  violetLizard: { name: 'violet lizard' },
} satisfies Record<string, Person>

export const GRADIENT = 'linear-gradient(168.04deg, #22bbe9 0%, #ae7bec 50%, #f35263 100%)'

export function Avatar({ p, size = 44 }: { p: Person; size?: number }) {
  return p.img ? <img className="or-av" src={p.img} alt="" width={size} height={size} /> : <Silhouette className="or-av" size={size} />
}

/** The onboarding's selfie placeholder: a pastel gradient with a soft figure. */
export function Silhouette({ size, className, style }: { size?: number; className?: string; style?: CSSProperties }) {
  return (
    <span className={`or-sil ${className ?? ''}`} style={{ width: size, height: size, ...style }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" aria-hidden>
        <circle cx="50" cy="40" r="17" />
        <path d="M14 104c2-24 17-36 36-36s34 12 36 36z" />
      </svg>
    </span>
  )
}

export function Tabs({ on, dot, dim }: { on: 'discover' | 'orbit'; dot?: 'discover' | 'orbit'; dim?: boolean }) {
  const tab = (id: 'discover' | 'orbit' | 'settings', label: string) => (
    <span className="or-tab" data-on={on === id || undefined} data-dot={dot === id || undefined} data-dim={(dim && id === 'discover') || undefined} data-target={`tab-${id}`} data-cursor="pointer">
      {label}
      {id !== 'settings' && <i />}
    </span>
  )
  return (
    <div className="or-tabs">
      {tab('discover', 'discover')}
      {tab('orbit', 'my orbit')}
      {tab('settings', 'settings')}
    </div>
  )
}

/** A Discover card. `invite` is the incoming-invite state: warm, with the
 * message and the yellow accept. `photo` sets the photo's height (square by default). */
export function Card({ p, invite, photo, cta, className, style }: { p: Person; invite?: boolean; photo?: number; cta?: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`or-card ${className ?? ''}`} data-warm={invite || undefined} style={style}>
      <div className="or-card__head">
        <div><b>{p.name}</b><span>{p.miles}</span></div>
        <em>{p.age}</em>
      </div>
      <div className="or-card__photo" style={photo !== undefined ? { height: photo } : undefined}><img src={p.img} alt="" /></div>
      <p className="or-card__bio">{p.bio}</p>
      <div className="or-card__msg" data-open={invite || undefined}><span><Mail size={15} strokeWidth={1.6} />hey! want to connect?</span></div>
      <div className="or-card__act">
        <span className="or-hide">hide</span>
        <span className="or-btn" data-yellow={invite || undefined} data-target={invite ? 'accept' : 'invite'} data-cursor="pointer">
          {cta ?? <Swap>{invite ? 'add to orbit' : 'invite to my orbit'}</Swap>}
        </span>
      </div>
    </div>
  )
}

/** The bottom bar: your own avatar and codename, and the time left until midnight. */
export function Bar({ time, tick = true }: { time: string; tick?: boolean }) {
  const [h, m] = time.split(':')
  return (
    <div className="or-bar">
      <Avatar p={P.me} />
      <b>{P.me.name}</b>
      <span className="or-clock" data-tick={tick || undefined}>
        {h}<i>:</i><Roll>{m}</Roll>
      </span>
    </div>
  )
}

export type RowAction = 'cancel' | 'open chat' | 'restart chat'
/** An orbit-list row. With no person it is an open slot. */
export function Row({ p, sub, action, hi, target, style }: { p?: Person; sub?: ReactNode; action?: RowAction; hi?: boolean; target?: string; style?: CSSProperties }) {
  if (!p) return <div className="or-row or-row--open" style={style}>open</div>
  return (
    <div className="or-row" data-hi={hi || undefined} style={style}>
      <Avatar p={p} />
      <div className="or-row__txt"><b>{p.name}</b><span>{sub}</span></div>
      {action && (
        <span className="or-rbtn" data-kind={action === 'cancel' ? 'red' : action === 'open chat' ? 'yellow' : undefined} data-target={target} data-cursor="pointer">
          {action}
        </span>
      )}
    </div>
  )
}

/** Chat header: back, avatar, codename, status, and the menu (an X while open). */
export function ChatHead({ p, open }: { p: Person; open?: boolean }) {
  return (
    <div className="or-chathead">
      <ChevronLeft size={22} strokeWidth={1.6} className="or-chathead__back" />
      <Avatar p={p} />
      <div className="or-chathead__txt"><b>{p.name}</b><span>online now</span></div>
      <span className="or-chathead__menu" data-target="menu" data-cursor="pointer">
        {open ? <X size={24} strokeWidth={1.6} /> : <Menu size={24} strokeWidth={1.2} />}
      </span>
    </div>
  )
}

/** Text that fades in when it changes (a label swap inside the same box). */
export function Swap({ children }: { children: string }) {
  return <span key={children} className="or-in">{children}</span>
}

export function Bubble({ me, children }: { me?: boolean; children: ReactNode }) {
  return <div className="or-bubble" data-me={me || undefined}>{children}</div>
}

export function Compose() {
  return (
    <div className="or-compose">
      <span>say something nice...</span>
      <b>send</b>
    </div>
  )
}
