# Slideshow: UX MEOW and UX Core Tenets (The Home Depot): outline and design notes

Deck: `/work/slides/home-depot-design-leadership.html` (+ `home-depot-design-leadership.css`). Source of truth: `/work/home-depot-design-leadership.html`. System: `compositions.md`.

## 1. Intent

| | |
|---|---|
| Audience | Hiring managers and design leads, often reading for leadership evidence (Staff and Principal track) |
| Mode | Reading deck, no presenter |
| Desired change | Believe Aaron builds the conditions for other people to grow: he saw three groups who each needed something, built one program and its mentor training to serve all three, made it repeatable enough to grow without him, and later led a piece of org-wide design practice (the tenets) |
| Central claim | Interns, innovation ideas and designers who wanted to mentor all needed something none could get alone. UX MEOW connected them through guided team projects, check-ins and field tests; mentors were trained to ask first and to protect learning; the structure carried the program from 6 project teams to 16 |
| Evidence | Only the case page: 12 + 12 in six teams, 6 → 16 project teams, 3 participants into full-time UX roles, 2019–2022 (remote in 2020), the shared-credit sentence, one example tenet, the hedge on decision gates, the note that the prompts in the animation are examples |
| Shape | A program, not a product (creative audit C-HL): who needed what, how a cohort ran, what mentors were taught, how it grew |

## 2. Argument (13 slides)

| # | Job | Headline | Visual | Composition |
|---|---|---|---|---|
| 1 | Orient | Give designers a place to practice leadership. | `hl-hero` (compact design: the cohort board, a stuck card unblocked by a mentor prompt) | c-title |
| 2 | Problem | Three groups wanted something, and none of them could get it alone. | Drawn: interns (real projects), innovation ideas at OrangeWorks (people to explore them), designers (a way to learn mentoring) converging into UX MEOW (guided team projects, check-ins and field tests) | c-wide |
| 3 | Pause | Delivery pressure kept pushing learning out. | Statement; “A missed concept got a faster answer, not a conversation.” as the lede | dark |
| 4 | Name | Mentors Empowering OrangeWorks. | The UX MEOW mark Aaron drew (cat in a Home Depot cap), large, as an artifact | c-mirror |
| 5 | Cohort | The first cohort: six teams of interns and designer mentors. | Unit rows: 12 interns, 12 designer mentors, 6 project teams | c-chart |
| 6 | Options | Three ways to run a mentor program. | Stamped cards: Dropped, Dropped, Chosen | c-stack |
| 7 | How it ran | Check-ins, an unpacking day and a midpoint share-out. | Drawn track: unpacking day → explore → midpoint share-out (at the 50% mark) → revise, code, field-test; a check-ins band under the whole span with the topics they covered | c-wide |
| 8 | Decision 1 | Learning comes before the deadline. | `hl-learning` (blue) | c-side |
| 9 | Decision 2 | Ask where the work is stuck. | `hl-prompts` (paper) + the case's note that the questions are examples | c-mirror |
| 10 | Decision 3 | Returning mentors train the next. | `hl-mentors` (dark) | c-split |
| 11 | Outcome | From six teams to sixteen. | `hl-scale` (sand) as the growth chart: the six first-cohort teams, then the ten added | c-wide |
| 12 | Tenets | Seven UX Core Tenets. | Drawn flow: research → interviews → synthesis workshop → seven tenets (the one the page quotes, set as type) → rollout; the decision-gate hedge as a note | c-stack |
| 13 | Close | Three participants from non-technical backgrounds accepted full-time UX roles. | Shared-credit sentence as the lede; links | dark, c-close |

## 3. Critique passes

- **Audience.** The leadership signal is the structure, not the cat: who needed what (slide 2), how a cohort ran (7), what mentors were taught (8–10) and that it grew without adding staff (11). The audit's verdict that 6 → 16 is "the leadership evidence a Principal-track reader wants" puts it on its own slide with the scale demo. The cat gets one slide because it's the warmest thing on the page and the page never explains the name; it explains it here.
- **Editor.** The case's fourth decision tile ("Scale the structure, not the staff") and its outcome ("From six teams to sixteen") make the same point with the same numbers, so they're one slide: the outcome headline, the tile's sentence as the lede, the scale demo as the chart. The decisions are therefore "of 3". The page has no reflection; the close uses the line the creative audit recommends ending on (the three hires) with the shared-credit sentence, the page's own contribution language. The tenets are a separate initiative; they stay after the outcome, as on the page.
- **Evidence.**
  - No team-by-team mapping of interns to mentors: the page gives 12 + 12 in six teams, so the chart shows three rows (12, 12, 6) and never groups people into teams.
  - The growth chart has two states only (first cohort, 16 teams), no intermediate years or dates for 16.
  - The cohort track uses only the page's order: unpacking day "before teams proposed solutions", explore, the share-out "at the midpoint" (drawn at exactly 50%), then revise, code and field-test. No durations or check-in cadence: check-ins are a band under the whole span, with the topics the page lists.
  - Only one tenet is on the page ("Thoughtful Design is… Informed"), so the slide shows how the seven were made and quotes that one; it does not invent the other six. The hedge "the teams I worked with, though not the whole organization" stays.
  - The prompts in `hl-prompts` are examples Aaron wrote for the page; the slide says so, as the tile does.
  - "Mentors Empowering OrangeWorks" and "a cat in a Home Depot cap" are the page's words.
- **Design.** Two dark slides (the pause and the close). No neighbouring slides share a composition. Decision demos alternate sides. Tints follow the case page: learning blue, prompts paper, mentors dark, scale sand.

## 4. Visual notes

- `ux-meow.png` has an opaque grey-to-white gradient baked in, so it can't sit on white like the cartoons. It's shown as an artifact (a framed image with rounded corners, cropped to the drawing), not as a spot illustration.
- The house cartoon (`home-depot-design-leadership-hero-v2`) was considered for the problem slide; the convergence diagram carries the argument there and the cat carries personality, so the cartoon is left on the case page.
- Demo sizes: hl-hero 960×480 (compact 358×436 below 600, kept compact in the title column with `--max`); hl-learning and hl-scale 700×300 (held wide; compact 342×300); hl-prompts and hl-mentors 340×300.

## 5. Demo changes (shared with the case page; checked there at 1440 and 390 wide)

| Demo | Problem in the slideshow | Fix |
|---|---|---|
| `hl-prompts` | One prompt at a time in a 22px card; the lower 60% of the canvas was empty | The mentor's line is struck, then the three asks stack under it one by one, so the card ends on all three. Same words as before (the case's examples); the case still says they're examples |
| `hl-mentors` | Rows bunched at the top (a third of the card empty); the status pill and the travelling Guide touched (the spacer flex-shrank to 59px) | Rows spread evenly (26 / 106 / 186); status pill moved under the name, so the right side is a fixed 90px slot for the Guide |
| `hl-scale` | Two rows of 40px chips, half the canvas empty; colours unexplained | 60px chips and a key ("First cohort", "Added as the program grew"); "teams" → "project teams" (the case's term); compact: 32px chips, header that no longer wraps, cursor rests below the key |
| `hl-learning` | Compact: "Why it matters" and its "Talk it through" pill wrapped to two lines | Tighter compact item gap and pill, no wrapping |
| `hl-hero` | Compact: the stuck card's three lines overflowed its 78px height, so "Aisle finder" ran under the pill | Compact cards 88px (step 98) |
| shared tile CSS | The slideshow's `.stage p/ul/li` rules reset the prompts' margins and sizes | Prompt selectors scoped under `.hl` |

## 6. QA (2026-11-28)

- `deck-qa.mjs home-depot-design-leadership --base http://127.0.0.1:4186`: 13 slides at all six sizes, no overflow, no console errors; keys, ends, hash links and full screen pass. `--still` (reduced motion) passes at L and P.
- Looked at every slide at 1026×933 at 2×, contact sheets at all six sizes, each demo through a full loop at 2×, and mid-animation frames of the merge, cohort, track and tenet slides.
- Fixed in render: `clip-path` wipes jumped straight to their end (an `inset()` → `none` transition can't interpolate) so the bracket, rail and note showed before the boxes; now end at `inset(0)`. The cropped cat `img` crossed the stage edge (harness flag), now a background crop. Portrait track overflowed (check-in topics as chips); on phones they're a sentence. Orphans in ledes.
- Not checked: Safari, Firefox, real phones, screen readers.
