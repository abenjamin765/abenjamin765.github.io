# Slideshow: Orbit — outline and design notes

Deck: `/work/slides/orbit.html` (+ `orbit.css`). Source of truth: `/work/orbit.html`. System: `compositions.md`.

## 1. Intent

| | |
|---|---|
| Audience | Hiring managers and design leads |
| Mode | Reading deck, no presenter |
| Desired change | Believe Aaron can take a product from a written premise to a running app on his own: name the problems, turn them into a few hard rules, give every rule a place on the screen and a voice, and be plain about what a small beta did and didn't prove |
| Central claim | Orbit answered five problems with online dating with four rules (profiles last a day, five people at a time, no names, no swiping). Each rule has a place on the screen. It ran with fewer than 1,000 people in Atlanta, then ended; it showed the product could run, not that the rules make dating better |
| Evidence | Only the case page: the five problems, the four rules and their details, 140 and 500 characters, 100 miles, the voice-guide lines it quotes, the colours it names, the two choices against the checklist's recommendation, fewer than 1,000 people in Atlanta, June 2025 – March 2026, no numbers on retention, invitations or conversations |

## 2. Argument (11 slides)

| # | Job | Headline | Visual | Composition |
|---|---|---|---|---|
| 1 | Orient | A dating app where your profile lasts one day. | `or-hero` (compact: the feed, an invitation typed, the orbit list) | c-title |
| 2 | Problem | Dating apps reward endless browsing. | Drawn: the press release and FAQ as a document listing its five problems | c-split |
| 3 | Rules | Four constraints shape the whole product. | Typographic set piece: the four rules large in a 2×2, each with an Orbit token (countdown chip, five slots, codename, invitation) and one line | c-wide (copy row, then the four rules; centred as a group) |
| 4 | One day | Your profile lasts until midnight. | `or-day`: the four rules as one continuous day on the feed gradient, one clock (local time) and the five orbit slots on screen throughout. 8:48 am an invitation arrives and is accepted; 3:19 pm the orbit fills to five and Discover dims; 9:54 pm a chat is ended; 12:00 am the profile is gone ("a new day. everyone starts fresh."). Only two taps (accept, end chat). The ranking caveat as a note. Replaces the four separate screen slides (C-OR-01 / S2-OR-rule) | c-side |
| 5 | The reset | Midnight is local. | Drawn cycle: two 24-hour dials of concentric orbits in the feed's three colours; press release (each person's day starts at sign-up) vs build (every arc ends at local midnight) | c-mirror |
| 6 | Pause | “You’re not a name. You’re a Violet Lizard.” | Statement; the guide's second example line as the lede | dark |
| 7 | Voice | I wrote a voice guide before the first screen. | Drawn: the guide (three descriptors, four words to avoid, struck) beside the quieter in-app lines on white cards over the feed gradient | c-wide (two panels) |
| 8 | Craft | A gradient feed, white cards and two signal colors. | Drawn specimen: the gradient's three stops, yellow and red as real Orbit buttons with their moves, the sent-message purple, the serif wordmark vs lowercase system type; the Figma-recreation note | c-mirror |
| 9 | Options | Two places where I chose against the default. | Stamped cards 2×2: duplicate codenames (Dropped) / unique within 100 miles (Chosen); location optional (Dropped) / required (Chosen) | c-gallery |
| 10 | Beta | It ran with fewer than 1,000 people in Atlanta, then ended. | Flow: concept documents → design and build with AI coding agents → public beta → beta ended → rewrite (not launched); June 2025 – March 2026 bar; what the rewrite keeps; the no-numbers note | c-stack |
| 11 | Close | The beta showed that the product could run with real people in one city. It didn’t show whether the five-person limit and the daily reset make dating better. | Links (next: Price adjustments case page) | dark, c-close |

## 3. Critique passes

- **Audience.** What sets this case apart for a hiring manager is the range: premise, rules, voice, visual language and the build, by one person. The title byline carries the role in full (press release and FAQ, voice guide, developer spec, design and build with AI coding agents); the beta slide shows the path from documents to a rewrite. The most product-minded idea, rules turned into screens, gets the middle of the deck.
- **Editor.** The case's problem section has two halves (five problems; one rule each). The problems are slide 2; the answer is the rules set piece (3), whose lede carries the case's "you have to choose" logic, so there's no separate mapping slide. Only three of the five problems are tied to a rule on the case page, so the deck draws no problem-to-rule arrows. Rule 1 gets two beats: the system (one midnight for everyone, slide 4) and the screen (slide 5); their copy doesn't overlap. Rule 2's diagram sits on the same slide as its demo, because alone they'd say the same thing; together they show both sides (your list fills; you drop out of other people's feeds). The rules slide keeps each detail to one line so the screen slides add rather than repeat.
- **Evidence.** All numbers are the case's: fewer than 1,000, Atlanta, 140 and 500 characters, 100 miles, five, June 2025 – March 2026. The ranking caveat ("the press release promised no algorithms; the build does rank Discover…") stays, on the invitation slide. The voice slide uses only the descriptors, banned words and lines the case quotes. The beta slide keeps "I don’t have numbers to report on retention, invitations or conversations"; the close is the case's own sentence on what the beta did and didn't show. The flow on the beta slide is ordered, not to scale: the case dates only the two ends. The dials are schematic (no times, no counts). Sample names in the diagrams are the Figma's sample profiles, the same ones the demos use.
- **Design.** Every slide has a visual except the two dark slides (the voice pause and the close). No neighbours share a composition (c-wide appears four times, never adjacent, each with a different visual). Orbit's own language (the cyan → violet → coral gradient, the yellow and red signals, white cards) appears only in product context: the demos, the dials' orbits, the voice slide's in-app lines and the specimen. The stage, type and accent stay the portfolio's.

## 4. Demo notes

- or-day 640×360 (compact 342×440 below 560), so `--ar-l` 1.778 and `--ar-p` .777; timing measured from the production build: invite 0.6s, accepted 2.4s, orbit full 4.7s, chat ended 8.1s, midnight 10.1s, held 1.8s, loop ~12.3s. Reduced motion holds the midnight reset.
- Sizes (read from source): or-hero 960×480, compact 358×470 below 640 (`H.compact`), so `--ar-l` .762 in the title column; or-midnight and or-endchat 700×300 (compact 342×300 below 560); or-invite and or-five 340×300 (compact 342×300 below 480).
- Tints follow the case page: midnight blue, invite paper, five dark, end chat sand.
- Changes (shared with the case page; bento checked after each):
  - `or-five`: the fifth row ran past the 300px canvas, so the "full" state was never fully visible, and the panel sat flush with the canvas top. Panel inset 14px on top like the sides; header 38px, banner 26px, rows 38px with 3px gaps, so all five rows end 14px above the edge.
  - `or-invite`: the gradient panel sat flush with the top and "add to orbit" ended 5px from the bottom edge. Panel inset 14px; photo 87px (41px while the invitation is open), so the button ends 14px above the edge in both states.
  - `or-hero` compact: the phone ran edge to edge (358px phone in a 358px canvas). Now 322px wide, inset 18px, so the pastel ground frames it; the visible screen grows to fit.
  - `or-midnight`, `or-endchat`: unchanged; every state fits.

## 5. Evidence decisions

- Wording kept from the case: the five problems; the rule names; "everyone resets together at local midnight"; "accepts or doesn’t"; "hide"; the ranking caveat; "only the person who ended it can resume it that day"; "text and emoji only, up to 500 characters"; the voice descriptors, banned words and the six quoted lines; the colour roles; both option pairs; the beta headline; "I don’t have numbers to report on retention, invitations or conversations"; the close is the case's own two sentences.
- Paraphrases: "no one new can find you until the reset" stands for "you stop appearing in other people’s Discover feeds until the reset"; "Closer" and "Away" label the case's "bring someone closer" and "push someone away"; the flow's "Concept documents" is the case's "first concept documents".
- Left out: the September build's beta-feedback form (a detail that adds nothing at deck length); hex values for the colours (the case names colours, not values). The title's h1 drops "and you talk to five people", which the lede carries.
- Drawn, not data: the dials (no times or counts), the orbit drawing, and the beta flow (ordered, not to scale; only the two ends are dated). Sample names and button labels in the drawings come from the demos (the Figma's sample profiles), and the specimen slide carries the case's note that the animations are recreated from the current Figma design.

## 6. QA (2026-11-28)

- `deck-qa.mjs orbit --base http://127.0.0.1:4183`: all 14 slides at 1440×900, 1024×768, 2560×1080, 820×1180, 390×844 and 844×390; no overflow, no console errors or failed requests; keys, ends, hash links and full screen pass. The `--still` (reduced-motion) run passes too.
- Inspected by eye: contact sheets at every size; 2× close-ups at 1440×900 and 390×844; every slide at 1026×933 mid-entrance (2.5s) and settled; each demo through a full loop on the case page (wide and compact) and on its slide; the case page bento after the demo changes.
- Fixed in render: list padding lost to `.stage ul/ol { padding: 0 }` (prefixed with `.stage`); dial captions misaligned (rows stretched); the orbit label crowding the feeds (two lines, feeds moved right); rule names breaking "a / day" (non-breaking spaces); portrait title demo covering the lede; portrait options cards clipped by the shared 36cqw phone gallery rows; the portrait orbit drawing too small to read (a portrait version, own gradients, since a hidden SVG's gradients don't paint); the beta flow indented on phones by the unused bracket column.
- No shared files changed, so the other decks are unaffected.
- Not checked: Safari, Firefox, real phones, screen readers.
