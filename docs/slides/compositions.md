# Slideshow system: compositions, primitives, demos

The shared system is `/slides.css` + `/slides.js`. A deck is `/work/slides/<slug>.html` plus `/work/slides/<slug>.css` for its own pieces only. Start one with `node stage/scripts/new-deck.mjs <slug> "<Title>" "<description>"`, check it with `node stage/scripts/deck-qa.mjs <slug>` (dev server running).

## Stage

- **16:9** at every size except portrait phones, letterboxed between the bar and the bottom edge. **9:16** on portrait phones (`orientation: portrait and max-width: 700px`), with compositions designed for it.
- Everything inside is measured in `--u` (1% of the 16:9 stage's width; retuned on 9:16). Type tokens: `--t-display`, `--t-head`, `--t-statement`, `--t-lede`, `--t-body`, `--t-small`.
- Markup: `section.slide#id[aria-label] > .stage > .frame.c-<composition>`. Add `.slide--dark` for a dark slide (at most two per deck: a pause in the middle, the close).
- 16:9 grid: 12 columns, one column = 5.5u, gap 2u, inner box 88u × 44u.

## Compositions

| Class | 16:9 | 9:16 | Use for |
|---|---|---|---|
| `c-title` | copy cols 1–7, visual 8–12, byline under the copy | copy on top, visual below, byline hidden | Slide 1 |
| `c-stack` | headline (cols 1–9) over a full-width visual | headline, then the visual | Flows, cards, before/after |
| `c-art` | statement (or `.copy`) top left, illustration fills the lower right | text, illustration full width | An insight or problem paired with a house cartoon |
| `c-mirror` | visual cols 1–7, copy 9–12 | copy first, then visual | Variety after a split |
| `c-split` | copy 1–5, visual 6–12 | copy, visual | Square demos, decisions |
| `c-side` | copy 1–4, wide visual 5–12 | copy, visual | Wide (700×300) demos |
| `c-wide` | copy row (headline left, lede right) over a visual spanning the stage | copy, lede, visual | A wide demo that deserves the room |
| `c-gallery` | copy 1–4, gallery 5–12 | copy, gallery 2×2 | Options with stamps |
| `c-chart` | copy 1–6, chart pushed right | copy, chart | Unit charts, numbers with a picture |
| `c-close` | statement low, links along the bottom (use on `.slide--dark`) | centred | Last slide |

Vary compositions by content. Don't let two neighbouring slides share one unless the repeat is the point (e.g. a run of decisions alternating split/mirror).

## Primitives

| Primitive | Markup | Motion | 9:16 |
|---|---|---|---|
| Copy | `.copy` > `.label`, `h1`/`h2`, `.lede`, `.byline` | label fades; headline rises 16px; lede follows 90ms | stacked |
| Statement | `p.statement` | rises 16px | larger, centred |
| Demo | `div.demo[data-stage][data-ss-fill]` + `style="--ar-l: …; --ar-p: …"`; tint with `.tile--tint-sand`, `.tile--paper`, `.tile--dark`; `.demo--bare` for an untinted card whose shadow may spill; `data-ss-wide data-wide` to hold a wide design on 16:9 | rises 24px from 98% | compact design (`slides.js` drops `data-ss-wide`) |
| Flow | `figure.seq[style="--n: 5"]` (step count, default 7) > `ol.seq-steps` > `li` (with `svg.seq-arrow` between), optional `.is-switch`, `.is-warm` (a consequence), `.seq-app--a/--b` brackets, `.seq-wait` time bar (`.seq-wait--plain` drops the timer) | nodes build left to right at 110ms; brackets then the bar wipe in | vertical chain, brackets down the left |
| Before/after | `figure.seq.seq--compare` > `.seq-tag`, `ol.seq-steps--before`, `.seq-tag--after`, `ol.seq-steps--after` | before appears at once; after builds | two columns |
| Cards | `ul.cards` (`--n` columns, default 4) > `li` > `svg.dg`, `strong`, `span` | cards stagger; inside, `.draw` strokes and `.grow` bars animate | rows: diagram left, words right |
| Diagram vocabulary | inline SVG `class="dg"`, text at 14; classes `m-muted m-strong m-warm m-grey m-tint m-tintbox m-fill m-frame m-box m-dash m-ink m-line m-dot m-head(--warm) m-warmline m-dashline m-x m-lane`; arrowheads via `<marker>` (ids unique per SVG); `.draw` (with `pathLength="1"`), `.grow`, `.pop` (fade + 6px rise), `--k` offset | after their card | scales with the card |
| Gallery + stamps | `div.gallery` > `figure.pat` (`.is-chosen`) > `img` + `b.stamp` | items appear 600ms apart; stamp lands 380ms after; dropped items dim | 2×2 |
| Verdicts | `ul.verdicts` > `li` (`.is-chosen`) > `strong` + reason | stagger | small type |
| Timeline | `ol.timeline` > `li[style="--mark: …"]` > `b` + text | second item at 700ms | stacked |
| Unit chart | `div.units[style="--cols; --rows; --unit-hi; --unit-on"][data-total][data-highlight]` > `canvas` | highlighted units lit; the rest spread in waves from the top on arrival | cell fits 86cqw wide / 70cqw tall |
| Spot art | `img.spot-art` from `/assets/img/spots/`, on white (never on a grey box) | rises 24px | full width |
| Text cards + stamps | `div.gallery.gallery--cards` (`--n`, default 3) > `figure.pat` (`.is-chosen`) > `div.pat-card` (`strong` + `span`) + `b.stamp` (any word: Dropped, Baseline, Chosen); stamps straddle the card's top edge | as the gallery; unchosen cards dim | one column |
| Shot | `img.shot`: a product capture or redrawn mockup in a composition (never upscaled past its grid area) | rises 24px | full width |
| Facts | `ul.facts` > `li`: results as a short list with a rule-mark | stagger | stacked |
| Stats | `div.stats` > `p.stat` > `b` (the number) + what it counts | after the rest | side by side, smaller |
| Long statement | `p.statement.statement--long` for a 25–35-word reflection | as statement | as statement |
| Per-shape drawings | `.only-l` / `.only-p` on two versions of one SVG (e.g. lanes left-to-right vs columns down) | — | swaps |

**Colour.** Ink, ink-2, muted and rule from the site; the accent blue for "chosen"/links. Product colour only in product context (Home Depot orange `#c2410c`/`#9a3412`, tint `#fdeee3`). Run `node <dataviz skill>/scripts/validate_palette.js` for any chart palette, and label every series in text.

**Pitfalls.** `site.css` defines a global `.pair` grid (don't reuse the class name in a deck). `.stage ul, .stage ol { padding: 0 }` wipes padding on any list styled as a panel; set padding on a wrapper or with a more specific selector. `clip-path` reveals need an explicit end state (`inset(0 0 0 0)`), because `inset()` can't animate to `none`.

**Text.** Every text element needs a type token (`--t-*`). Bare spans inherit the page's 17px and won't scale with the stage.

**Imagery.** Product behaviour (demos, redrawn mockups) and the house cartoon set. No new illustration styles, no painted composites with baked-in lettering (creative audit).

## Demo design sizes

`--ar-l` = design width ÷ height for the design the 16:9 stage shows. Wide (700/960) designs need `data-ss-wide data-wide` unless their column is wider than their compact breakpoint. `--ar-p` = the compact design's aspect, used on 9:16.

| Demo | Design | Compact (below) | Demo | Design | Compact (below) |
|---|---|---|---|---|---|
| assignment-hub | 960×552 | 358×436 (600) | in-hero | 960×480 | 358×470 (640) |
| az-hero | 960×480 | 358×470 (640) | in-duplicate | 700×300 | 342×300 (560) |
| az-tone, az-prevent | 700×300 | 342×300 (480) | in-trial | 700×300 | 342×300 (560) |
| az-coverage, az-odr | 340×300 | 342×300 (480) | in-update, in-message | 340×300 | 342×300 (480) |
| cp-hero | 960×480 | 358×470 (640) | many-hats | 960×480 | 358×540 (600) |
| cp-email, cp-pilot | 700×300 | 342×300 (480) | mh-layers, mh-objects | 700×300 | 342×300 (560) |
| cp-method, cp-notify | 340×300 | 342×300 (480) | mh-approval, mh-critic | 340×300 | 342×300 (400) |
| gl-hero | 960×480 | 358×616 (640) | or-hero | 960×480 | 358×? (640) |
| gl-board | 700×300 | 342×300 (600) | or-midnight, or-endchat | 700×300 | 342×300 (560) |
| gl-gate | 700×300 | 342×362 (600) | | | |
| gl-axes, gl-pricebook | 340×300 | 342×300 (300) | or-five, or-invite | 340×300 | 342×300 (480) |
| hd-anchor | 700×330 | 342×480 (560) | price-markdown | 960×480 | 358×470 (640) |
| hd-reversible | 700×300 | 342×330 (560) | ra-urgency | 700×440 | 342×440 (600) |
| hd-language, hd-rules | 340×300 | 342×300 (480) | ra-api | 700×300 | 342×330 (600) |
| hl-hero | 960×480 | 358×436 (600) | ra-model, ra-notstarted | 340×300 | 342×300 (600) |
| hl-learning, hl-scale | 700×300 | 342×300 (600) | shapes-trace | 960×480 | 358×452 (600) |
| hl-mentors, hl-prompts | 340×300 | 342×300 (600) | sh-types, sh-review | 700×300 | 342×300 (600) |
| | | | sh-boundaries, sh-standards | 340×300 | none |

Read `or-hero`'s compact height from its source (`H.compact`) when that deck is built. The demo cursor defaults to the circle (`kit/cursor.tsx`); phone-context demos use `style: 'touch'`. Demos are shared with the case pages: after any demo change, rebuild (`cd stage && npx vite build`) and check the case page too.

## Choreography

Entrances play each time a slide arrives and reset once it has left, so revisits replay. Order follows reading order: lead (headline) rises furthest, support follows shorter, groups stagger with shrinking gaps, labels only fade. Sequences that *are* the explanation (flows, stamps, spreads) step at a slower beat. Under reduced motion everything appears together with no movement and no delays. Bespoke motion goes in the deck's CSS and must also handle reduced motion.

## QA

`node stage/scripts/deck-qa.mjs <slug>` renders every slide at 1440×900, 1024×768, 2560×1080, 820×1180, 390×844 and 844×390, checks stage overflow, console errors, failed requests, keys, ends, every hash link and full screen, and writes contact sheets. `--still` renders with reduced motion so two runs compare; `--compare <dir>` diffs against an earlier `--still` run (use it after changing shared files: every existing deck must still match).
