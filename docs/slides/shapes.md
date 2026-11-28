# Slideshow: Shapes — outline and design notes

Deck: `/work/slides/shapes.html` (+ `shapes.css`). Source of truth: `/work/shapes.html`. System: `compositions.md`.

## 1. Intent

| | |
|---|---|
| Audience | Hiring managers and design leads, including design-systems and AI-tooling leads |
| Mode | Reading deck, no presenter |
| Desired change | Believe Aaron thinks in systems, from what a product is for down to the code that ships; designs developer tools the way you'd design an API; runs research that keeps its failures; directs agents and holds the quality bar; and says exactly what is and isn't established |
| Central claim | Shapes is one design system from objectives to delivered code: a research program, instruments an agent can call (on npm or repository only, as stated), a Semantic View Model that describes the product once, and Shapes Kit, proved through whole specimens. What's established is narrow, and the deck says so |
| Evidence | Only the case page: REC-001 ($2.76 of $5.00, every model failed the stability gate), the one established finding (14/14, 7/7), 4 of 36 bindings, the struck-through correction, the receipt, two MCP tools, 17 core tools (about 9.6 KB), 96 KB → 9.7 KB, 29 → 5 radii and the review that reclassified it, Harbourlight (6 routes, 7 vessels, 16 sailings), 0 axe violations across 40 states, 98 checks per engine, 1,348 pairs, six sessions (2 vs 11 minutes, 9 vs 5 of 10), 46 bindings |

## 2. Structure

Shapes is a system, not a workflow, so it has no before/after spine. The deck gives the reader the map first (slide 2: objectives → Semantic View Model → Shapes Kit → code), then walks it in the case page's order, one part at a time, each part labelled: Research, Instruments, Semantic View Model, Shapes Kit, Evidence. "What's not claimed" is its own slide before the close, because honesty about limits is part of the case.

## 3. Argument (20 slides)

| # | Job | Headline | Visual | Composition |
|---|---|---|---|---|
| 1 | Orient | One design system, from objectives to delivered code. | `shapes-trace` (compact design) | c-title |
| 2 | The idea, as a map | Describe the product, not only the parts on screen. | Drawn pipeline: Objectives → Semantic View Model → Shapes Kit → Code; the last step marked "where design intent is easiest to lose", with the check: all 46 bindings resolve | c-stack |
| 3 | Research question | Can a model recognize, invent and realize good design? | Flow of the three abilities, in order; a bar: recognition goes first | c-wide |
| 4 | Research honesty | The journal records what is established, and what isn’t. | Drawn journal: REC-001 (gate failed, $2.76 of $5.00), the one established finding, a documented failure (4 of 36 bindings), the struck-through result beside its correction | c-mirror |
| 5 | Pause | An agent can read “keep contrast accessible” and still ship grey on white. | Statement | dark |
| 6 | Instruments | Functions an agent calls, with a receipt for each call. | Redrawn terminal: the `measure` call, the colour pair it checked, and the trimmed receipt with `limits` and `digest` annotated | c-side |
| 7 | Status | Five instruments. One is on npm. | Five cards with drawn glyphs and exact status: On npm 0.3.0 MIT / Repository only / Specified | c-stack |
| 8 | Developer tool | Designed the way you would design an API. | Bars to scale: the tool list an agent reads, 96 KB → 9.7 KB; the two MCP tools; the answers that say what happened | c-chart |
| 9 | Review rigour | Instruments have to earn their place. | 29 corner radii → 5, stamped "Reclassified as a utility" | c-split |
| 10 | SVM problem | A rule changes, and nobody can say everything it affects. | House cartoon, cropped to its drawing and set left of the copy: one switch lighting three representations | c-art (image left) |
| 11 | SVM insight | Decide what the object is, and the interface follows. | Drawn fork: a song is a recording / a composition, and what follows from each (legs land on 25% / 75%) | c-split |
| 12 | SVM 1 | Model first, then style every representation. | `sh-types` (dark) | c-wide |
| 13 | SVM 2 | Boundaries around shared identity. | `sh-boundaries` (paper) | c-mirror |
| 14 | SVM 3 | Review is part of authoring. | `sh-review` (sand) | c-split |
| 15 | Kit | A design language built through whole products. | Harbourlight board, then the cancel confirmation fades in over it | c-side |
| 16 | Kit governance | Nothing is promoted automatically. | `sh-standards` (blue) | c-mirror |
| 17 | Evidence | Tested in three engines, light and dark, at three widths. | Grid: 3 engines × 40 states, all clear; 98 checks, 1,348 pairs; what's still open | c-split |
| 18 | Early evidence | Six sessions with the first version. | Paired bars to scale: 2 vs 11 minutes; 9 vs 5 of 10 dependencies; the six-people caveat | c-stack |
| 19 | Limits | I don’t claim Shapes makes an agent a better designer. | Two panels: what the claim would need (not run) / what I can say | c-split |
| 20 | Close | Design intent is easiest to lose at the last step, when it becomes code. | Links (case, Color Lab on npm, next case) | dark, c-close |

## 4. Critique passes

- **Audience.** Three things a hiring manager won't see elsewhere get their own slides: the receipt (a design tool with an output contract), the review that reclassified a flattering result (29 → 5), and "What's not claimed". The authorship line from the case ("I hand-coded its early versions. Today I direct it, and specialist agents build under my review") is in the title byline, so nobody reads the agent work as hidden.
- **Editor.** The case's Origin chapter becomes the map slide's note rather than its own slide; its facts (hand-coded earlier versions, Object-Oriented UX at Renaissance, Envy behind Green Loom in production at five stores) stay. The bento's four ideas each get a demo slide; sh-standards moves next to the Kit, where the case says "patterns are extracted only where real reuse appears". The pause line is the case's own sentence from Instruments.
- **Evidence.**
  - Status wording is the snapshot's: "On npm: shapes-color-lab 0.3.0 (MIT). Repository only: Geometry, Composition, the Atlas. Specified: the Semantic View Model and Shapes Kit." The deck never says the kit or the SVM is shipped.
  - The receipt is the case's, with the same trims; its colour pair (#8a5100 on #f7ecd9) is drawn as a swatch, labelled as the delayed-status text it was run for.
  - 96 KB → 9.7 KB is labelled with the case's phrase "the tool list an agent reads"; the studio's 17 core tools (about 9.6 KB) are given as the case gives them.
  - The radii slide draws 29 and 5 shapes; their individual radii are illustrative and unlabelled. The review finding and the reclassification are stated as the case states them.
  - The established finding is quoted in full. "Nothing else is established as a claim across model families" stays.
  - Six sessions keep their caveat word for word: "Six people is enough to say the idea was worth pursuing, not that it works."
  - The pipeline maps only what the case says: the thesis sentence (objectives down to code), the SVM's definition, the kit, and the reflection (intent is easiest to lose when it becomes code; all 46 bindings resolve). Research and instruments are not placed on it, because the case doesn't say where they sit.
  - The 4 of 36 bindings (a documented failure) and the 46 bindings (Harbourlight's check) are on different slides and never compared: they aren't the same measurement.
- **Design.** Two dark slides (the pause, the close). No neighbouring slides share a composition. Demo slides alternate sides.

## 5. Visual notes

- Demo sizes: shapes-trace 960×480 (compact 358×452 below 600; the title holds the compact design with `--max: 580px`); sh-types and sh-review 700×300 (held wide; compact 342×300); sh-boundaries and sh-standards 340×300 (no compact; `--max: 680px` keeps them at 2× or less). Tints follow the case page: types dark, boundaries paper, standards blue, review sand.
- House cartoon: `/assets/img/spots/shapes.webp`, on white.
- Harbourlight captures: `/assets/img/shapes/harbourlight-sailings.webp` and `harbourlight-cancel-confirm.webp` (1440×900), shown below their natural size.

## 6. Demo changes (shared with the case page; checked there at 1440 and 390)

- `sh-review`: the fourth interpretation ("Explicit badge rule", with its owner and Unresolved badge) ended at 302px of a 300px canvas, so it was clipped at the edge. Header 46 → 42px and rows 56 → 50px: the last row now ends at 272px (260px compact), with room below.
- `sh-standards`: the reset slid the whole sheet out and back, leaving the tile blank for most of a second (flagged in the creative audit). It now fades back to the question in place, so the tile is never empty; the unused `leaving` state is gone. "Drag handle + Up next: different job" and the "Keep as variation" button no longer touch (a 6px gap instead of a −4px overlap).

## 7. QA (2026-11-28)

- `deck-qa.mjs shapes`: all 20 slides at the six sizes, no overflow, no console errors or failed requests; keys, ends, hash links and full screen pass. `--still` (reduced motion) shows every end state.
- Looked at myself: contact sheets at every size; 2× close-ups at 1026×933; mid-entrance frames (map, journal, radii, Harbourlight); each demo through a full loop in the deck (title, types, boundaries, review, standards).
- Fixed in render: the cartoon rendered small in a band (now cropped to its drawing, seven columns wide); the check in "All 46 bindings resolve" was squeezed to 2px by flex; the radii stamp ran past the frame (now two lines beside the five); a site-wide `.pair` rule broke the session bars (renamed); the Harbourlight caption had no type token; the npm chip made its card's glyph larger than its neighbours'. Phone portrait: the map's warning label ran off the frame, the research bar sat between steps 1 and 2, and the journal, receipt, status and radii slides overflowed (ledes dropped on the journal and receipt; instrument cards reduced to glyph, status and name).
- Not checked: Safari, Firefox, real phones, screen readers.
