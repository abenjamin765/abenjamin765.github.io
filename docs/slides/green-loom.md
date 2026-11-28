# Slideshow: Green Loom — outline and design notes

Deck: `/work/slides/green-loom.html` (+ `green-loom.css`). Source of truth: `/work/green-loom.html`. System: `compositions.md`.

## 1. Intent

| | |
|---|---|
| Audience | Hiring managers and design leads |
| Mode | Reading deck, no presenter |
| Desired change | Believe Aaron can run a product as a founder: model a regulated domain, put its rules into the software, use AI where a person still decides, ship in production, and measure his own screens honestly |
| Central claim | A dispensary's rules lived in staff heads and spreadsheets. Green Loom puts them in the product (lab evidence gates publishing, prices and stages are derived, AI drafts and a person confirms), and it now runs one operator's five stores, on screens made measurably simpler |
| Evidence | Only the case page: 17 object guides, 33 decisions, three concepts, nine AI steps, 139 and 326 commits, a 40-task plan, three weeks, 481 findings in 10 themes (themes not listed), complexity 118 → 47 (60%) and 52 → 38 (27%), five stores, public beta scheduled |

## 2. Argument (14 slides)

| # | Job | Headline | Visual | Composition |
|---|---|---|---|---|
| 1 | Orient | One system to run a regulated hemp store. | `gl-hero` (Add with AI), compact design | c-title |
| 2 | Problem | The store ran on workarounds, and the rules were strict. | Drawn: the three rules (lab certificate per batch, 21 or older, delivery zones and hours) leading to where they lived (heads and spreadsheets) | c-stack |
| 3 | Pause | The software made it easy to sell something you weren’t allowed to sell. | Statement; "the product had to carry the rules" as the lede | dark |
| 4 | Process | Model the domain first. | House cartoon (a product connected to its lab certificate, price, package and listing); 17 object guides, 33 decisions | c-art band |
| 5 | Options | Three concepts for the operator workspace. | Stamped cards: Dropped, Dropped, Chosen | c-stack |
| 6 | Decision 1 | Lab evidence gates publishing. | `gl-gate` (blue) | c-wide |
| 7 | Decision 2 | Price one size. | `gl-pricebook` (paper) | c-mirror |
| 8 | Decision 3 | Five axes, one card. | `gl-axes` (dark) | c-split |
| 9 | Decision 4 | A board that answers “what next?” | `gl-board` (sand) | c-side |
| 10 | AI with review | AI drafts the listing. A person decides what’s true. | Drawn review flow: three files → nine steps → draft fields marked “From the files” → a person edits or confirms → saved; the three safeguards (each step refuses, the label dictionary, the off switch) under it | c-wide |
| 11 | Process | Three versions in four months. | Drawn timeline on one month axis (Aug–Nov): design dash, working prototype, rebuild; each task's spec → UI brief → build → independent review chain under the rebuild | c-stack |
| 12 | Quality | The interface may only say what’s true. | Drawn: the four claims the audit caught (Quick publish, COA verified, Open, In stock) with what was actually true | c-mirror |
| 13 | Outcome | Running five stores, on simpler screens. | Bar chart, one axis: complexity score before and after for the dispatch board (118 → 47) and the product catalog (52 → 38) | c-split |
| 14 | Close | I committed to the object model’s foundational decisions on one operator’s way of working… | What's next (one operator, demoed to others, public beta scheduled) as the lede; links | dark, c-close |

## 3. Critique passes

- **Audience.** The founder story is wider than one workflow, so the deck leans on structure the earlier decks didn't need: the rules as a drawing, a review flow for the AI, a month axis for three generations, and a chart for the probe. The decisions keep the case's own tiles and tints, so the deck and the page read as one.
- **Editor.** "Put the rules in the product, not in people’s heads" is the case's chapter heading for the four decisions. A separate overview slide would only preview the next four, so the idea is carried by the problem slide (the rules, drawn) and the pause (the product had to carry them), and each decision then shows one rule living in the product. The product tour video isn't used: its frames carry baked-in headlines that would repeat the slides, and each of its beats is already a demo here. "What's next" is folded into the close: the reflection is about the public beta, so a separate slide would say it twice.
- **Evidence.** The ten audit themes aren't listed on the page, so there's no theme chart: 481 and "10 themes" appear as numbers, and only the biggest theme is shown, with the page's four examples. The chart uses exactly the page's scores, says what the score measures and what it doesn't ("doesn't count usability problems"), and keeps the noise-floor caveat. The timeline places work only at month granularity, as the page does (Aug; Aug–Sep; Nov); October is left empty rather than filled. Delivery zones and hours appear only as a rule the store faced, not as something the product checks, because the page doesn't say it does. "In production across one dispensary’s five stores" and "a public beta is scheduled" are stated as plainly as the page states them.
- **Design.** Two dark slides (the pause, the close). No neighbouring slides share a composition. Decision demos alternate sides; the AI flow and the timeline are full-width so the sequences read left to right. The gate gets c-wide (its wide demo deserves the room), the board c-side.

## 4. Visual notes

- Tints follow the case page: gate blue, price book paper, axes dark, board sand.
- Demo sizes: gl-hero 960×480 (compact 358×616 below 640, kept compact in the title column); gl-gate 700×300 (compact 342×362 below 600) and gl-board 700×300 (compact 342×300), both held wide; gl-pricebook and gl-axes 340×300.
- House cartoon: `green-loom-hero-v2.webp` (no lettering; placeholder bars only), on white.
- Chart: before bars in a mid grey, after bars in ink; every bar carries its value and "before"/"after" in text; one shared axis from 0 to 120.
- Contrast: the deck draws the product's jade one shade darker (#1f7f66 for buttons, #1a7360 for text on the jade tint) so white-on-jade (4.9:1) and jade-on-tint (5.1:1) pass AA; the product's own #29a383 button carries white text at 3.15:1. Chart: before bars #8e8e96 (3.25:1 on white, 5.8:1 against the after bars), after bars ink; every bar is labelled in text, so no colour-only identity.

## 5. Demo changes (shared with the case page; checked there at 1280 and 390)

| Demo | Problem the slideshow exposed | Fix |
|---|---|---|
| `gl-hero` (compact) | The panel ran off the bottom of its canvas, cut just under the Description field; at phone width the product name set in two lines inside a one-line box | Canvas 358×616 (was 596); the panel ends 16px inside it with even margins and its shadow spills instead of being cut; Name and Strain boxes are 46px tall and grow together, so the two-line name has room and nothing jumps when the fields fill |
| `gl-gate` (compact) | The fourth check (Category rules) was never visible: the rows ran past the 300px canvas; the panel was flush to the right edge; "Category rules" wrapped | Canvas 342×362; panel 318 wide (12px each side), height to its content, 38px rows; wider label column |
| `gl-axes` | The Fulfillment row touched the bottom edge of the canvas | 60px head, 40px rows: 20px of panel below the last row |
| `gl-board` | Wide: 22px above the panel, 33px below. Compact: "In queue" wrapped, and the "Mark ready" button ran out of its card past the countdown badge | Wide panel top 28px. Compact: lane names only (no counts) on one line; the next action takes its own full-width row under the badge |

## 6. QA (2026-11-28)

- `deck-qa.mjs green-loom --base http://127.0.0.1:4182`: all 14 slides at the six sizes, no overflow, no console errors or failed requests; keys, ends, hash links and full screen pass. `--still` (reduced motion) shows every end state.
- Inspected by eye: contact sheets at all sizes; every slide at 2× in a 1026×933 viewport and at 1440×900; the phone frame at 2×; mid-animation frames for the review flow, timeline and chart; `gl-hero` and `gl-axes` through full loops.
- Fixed in render: a class clash with the case page's `.gens` (numbered circles appeared on the month labels; renamed `.gltl`); gridlines crossing the timeline text and the chart's screen names (ticks now live in the header and behind the bars only); axis numbers set in italics (they sat in `<i>`); hyphenated words breaking at the line end (non-breaking hyphens in "Re‑tiered", "full‑panel", "40‑task", "dual‑speed"); the AI slide and the claims grid ran past the frame's inner box at 1440 (label dropped, insets tightened); on the phone frame the review flow overflowed (files as a row, steps as a running list, node titles dropped, the lede hidden), the timeline labels didn't fit inside one-month bars (thin bars with the label under them), the chain wrapped with an orphan arrow.
- Not checked: Safari, Firefox, real phones, screen readers.
