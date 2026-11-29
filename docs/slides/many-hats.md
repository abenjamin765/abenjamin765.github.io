# Slideshow: Many Hats + The Design Dash — outline and design notes

Deck: `/work/slides/many-hats.html` (+ `many-hats.css`). Source of truth: `/work/many-hats.html`. System: `compositions.md`.

## 1. Intent

| | |
|---|---|
| Audience | Hiring managers and design leads, increasingly asking how a designer works with AI agents |
| Mode | Reading deck, no presenter |
| Desired change | Believe Aaron designs the accountability around AI work, not just prompts: roles with boundaries, a critic who doesn't deliver, and a person who approves; and that he is honest about what his own numbers can and can't show |
| Central claim | General-purpose agents produced output that looked finished while the specialist decisions were still his. Many Hats gives specialist roles written contracts, keeps a critic's objections on record, and leaves approval with the human; in his own projects, more issues surfaced before his review |
| Evidence | Only the case page: 13 roles; 53 methods into 15 skills and 13 role contracts; the Library Holds demo; the attention‑prediction example; 2.7× (3 → 8 per project) and 40%, with the full caveat (own practice, not a study, more than ten projects, at least six months, one counter) |
| Duration | About 2½ minutes, 13 slides |

## 2. Argument (13 slides)

| # | Job | Headline | Visual | Composition |
|---|---|---|---|---|
| 1 | Orient | AI agents prepare and challenge the work. A person approves it. | House cartoon: a designer with a check‑mark stamp beside a coat rack of hats (the case's own spot) | c-title |
| 2 | Problem | Every handoff came back to me. | Flow: draft a plan → polish with a general‑purpose agent → hand pieces to sub‑agents → output looks finished; the bar: the specialist review was still mine (domain model, flows, language, risks) | c-stack |
| 3 | Pause | The danger wasn't bad output. It was output that looked done when the decisions hadn't been made. | Statement; the three questions as the lede | dark |
| 4 | Options | How much should one agent own? | Three text cards stacked beside the copy, stamped Dropped, Dropped, Chosen | c-gallery |
| 5 | The team | Thirteen hats, one accountable person. | Drawn roster: the 13 hats (name, role) in a 7 × 2 grid, Allie marked "never owns delivery", and a 14th cell for You, the approver | c-stack |
| 6 | Decision 1 | Separate the role from the project. | `mh-layers` (blue) | c-side |
| 7 | Decision 2 | A critic who doesn't deliver. | `mh-critic` (dark) | c-mirror |
| 8 | Decision 3 | Agreement isn't approval. | `mh-approval` (paper) | c-split |
| 9 | Decision 4 | Define the objects before the behavior. | `mh-objects` (sand) | c-wide |
| 10 | In practice | A smaller scope, with the reason on record. | `many-hats` hero (the whole Library Holds loop, held wide) | c-side |
| 11 | What exists | Public, replayable, and part of my daily practice. | Drawn: 53 Design Dash methods (53 squares) → 15 portable skills (15 squares) and 13 role contracts (the 13 hats) → adapters for different agent tools | c-split |
| 12 | Results, with limits | I care more about the first number. (label: In my own projects) | The two numbers as the case words them; 3 dots → 8 dots under the first; the full caveat beside them | c-chart |
| 13 | Close | It works for me; I haven't yet made it easy for other designers to pick up. | Links: full case, both GitHub repos, next case (Orbit case page), email | dark, c-close |

## 3. Critique passes

- **Audience.** A hiring manager's question about AI work is "who is accountable?" The deck answers it in the title, then shows the mechanics. The roster is the warmest asset on the page (the audit calls the thirteen hats personality that is "parked"), so it gets a full slide, and the approver sits in the grid as the fourteenth seat so "one accountable person" is drawn, not just said.
- **Editor.** The hero demo *is* the Library Holds story (scope proposed, critic objects, two items struck, You approve, decision cites Allie, PR waits for you), so it moves from the title to the "In practice" slide, where it's the evidence and gets the most room. The title takes the house cartoon, which shows the thesis (hats on a rack, a person holding the stamp). The case's two outcome ideas (what exists; what it changed) are two slides, so the numbers can carry their caveat at a readable size. The attention‑prediction example is one sentence on the practice slide, not a slide: the case gives the narrowed promise but not the original, so there's nothing to draw a before/after from.
- **Evidence.** The numbers are worded as on the page: "2.7× more substantive issues surfaced before my review, 3 → 8 per project" and "40% less time from a fuzzy brief to a reviewable plan", headed "In my own projects" (the snapshot's words). The caveat paragraph is kept whole, in body type, beside the numbers, not as a footnote. No chart: the dots under 3 → 8 are the two stated counts, nothing else (no axis, no baseline, no sample size). The 40% gets no picture, since a bar would imply a measured duration the page doesn't give. The Library Holds lede keeps the case's framing ("exceeded the core need"), and adds no "only". The close is the case's own limit ("I haven't yet made it easy for other designers to pick up"). Role names and titles are copied from the roster.
- **Design.** A visual on every slide except the pause and the close (the two dark slides). No neighbouring slides share a composition. The decision demos alternate sides (side, mirror, split, wide). Tints follow the case page's bento: layers blue, critic dark, approval paper, objects sand.

## 4. Visual notes

- Roster: the hat PNGs from `/assets/hats/` on white circles with a hairline, as on the case page. Allie's cell carries a dashed outline and "Never owns delivery"; the You cell is accent‑outlined with a check stamp (echoing the cartoon's stamp), labelled "Approves". Hats pop in reading order at a short stagger, You lands last.
- Build diagram (slide 11): the counts are drawn to number (53, 15, 13). The adapters are drawn as generic tool tiles; the case names no tools.
- Demo sizes: many-hats 960×480 (held wide; compact 358×540 below 600), mh-layers and mh-objects 700×300 (held wide; compact 342×300), mh-critic and mh-approval 340×300.
- The practice slide frames the hero on `--paper-2` so the window's corner bleed reads as a crop, not as a page edge. On 9:16 its lede is dropped so the compact demo gets enough height to stay legible (about 11px text at 390 wide instead of 8px); the critic's card in the demo states the objection.
- Results: no chart. The "3 → 8" dots are the two stated counts; the caveat sits beside the numbers in a tinted box at small type, not as a footnote.

## 5. Demo changes (shared with the case page; checked there at 1280 and 390)

| Demo | Problem found in render | Fix |
|---|---|---|
| `many-hats` (compact) | "Accept the smaller scope?" ran under the Approve/Revise buttons (a −8px pull‑up); the 600px canvas left ~110px blank under the tallest state | Pull‑up removed, 10px gap between question and buttons; canvas 358×540 (tallest state ends ~490); end‑of‑loop cursor target moved inside it |
| `mh-layers` (compact) | Skill chip truncated to "map‑pro…"; the "pickup window" chip overflowed its band | Bands stack the label over the chips (64px tall), so `map-product-flows` shows in full; four hats instead of two; the chip lands in the Project band's chip row, and the correction card lands on it |
| `mh-layers` (wide) | `critique-product-decision` ended 7px from the canvas edge; after review, the bands themselves ran off the right edge, which reads as a crop in the slideshow where the tinted card is the canvas | Bands span 190–676, ending 24px inside the canvas like the top inset and the cards on the left; label column 76px, chips in their own column (last chip ends 17px inside its band); cards 148px wide, gate 9px before the bands; the correction lands where the chip appears |
| `mh-critic` | The struck "Waitlist incentives" row slid under the objection card | The plan stops 14px lower, so the struck row and the note are fully visible |
| `mh-approval` | On reset the status roll ("Approved by you" → "Awaiting you") played while fading back in, showing both strings | Reset happens fully hidden and the roll settles before the fade‑in |

`mh-objects` unchanged (every state fits; no truncation).

## 6. QA (2026-11-28)

- `deck-qa.mjs many-hats --base http://127.0.0.1:4184`: all 13 slides at the six sizes, no overflow, no console errors; keys, ends, hash links, full screen pass.
- Inspected myself: contact sheets at all six sizes; 2× close‑ups at 1440×900 and 1026×933; entrance frames at 300–3200ms for the problem, options, roster, build and results slides; each of the five demos filmed through a full loop at its wide and compact sizes.
- Fixed in render: practice slide overflowed 9:16 (lede dropped there, demo given the height); "3 → 8" broke across lines (kept together); the chosen option's title left an orphan (balanced); the You cell sat mid‑row on 9:16 (now beside Allie); the build diagram's fork/join and the problem bar snapped open instead of wiping (see below).
- Found while checking motion: `clip-path: inset(…)` can't interpolate to `none`, so a wipe whose resting state is `none` snaps open at once, ignoring its delay. This deck gives its wipes an explicit `inset(0 0 0 0)` resting value. The shared `.seq-wait` (every deck's flow bar) and A‑to‑z's `.memo-fork` have the same problem.
- Not checked: Safari, Firefox, real phones, screen readers.

## 7. Proposed shared changes (not made; outside this deck's files)

1. `slides.css`: `.stage .seq-wait { clip-path: inset(0 0 0 0); }` so the flow bar wipes in at its 1000ms beat instead of appearing at once (same fix for `.memo-fork` in the A‑to‑z deck CSS).
2. `site.css`: on this case page the new deck link and the "Side project · open source" pill sit side by side with 4px between them and different heights. `.case-hero .deck-link + .side-note { margin-left: 8px; vertical-align: middle; }` would space and centre them.
