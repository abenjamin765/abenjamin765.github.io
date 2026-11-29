# Slideshow: Classroom assignment management — outline and design notes

Deck: `/work/slides/classroom-assignments.html` (+ `classroom-assignments.css`). Source of truth: `/work/classroom-assignments.html`. System: `compositions.md`.

## 1. Intent

| | |
|---|---|
| Audience | Hiring managers and design leads |
| Mode | Reading deck, no presenter |
| Desired change | Believe Aaron changes direction on evidence, brings a team with him through research, holds scope, and works below the screen (the API) to make the design real |
| Central claim | Version 1 showed counts, so teachers still left the hub to find who needed help. Research with ten teachers led to urgency groups that open to students; Version 2 shipped six weeks after the first session, and exits to product reports fell |
| Evidence | Only the case page: 10 teachers (5 + 5), 4 + 2 weeks, 60 days, "fewer exits" (no figure), most-visited page and biggest exit |

## 2. Argument (12 slides)

| # | Job | Headline | Visual | Composition |
|---|---|---|---|---|
| 1 | Orient | Show teachers which students need help today. | `assignment-hub` | c-title |
| 2 | Problem | A count told teachers how many. Not who. | The storyboard (see a count → leave the page → find who needs help), its baked-in header cropped | c-wide |
| 3 | Data | The most-visited page was also the biggest exit. | Drawn: Assignments with exits to the three products' reports | c-split |
| 4 | The question (pause) | “Who needs my help today?” | Statement; Aaron's stance as the lede | dark |
| 5 | Options | Three directions, tested with ten teachers. | Stamped cards (Baseline, Dropped, Chosen) + ten dots: 5 current users, 5 new to the suite | c-stack |
| 6 | Decision 1 | Group by urgency, not by product. | `ra-urgency` (blue) | c-wide |
| 7 | Decision 2 | Not started comes first. | `ra-notstarted` (paper) | c-mirror |
| 8 | Decision 3 | Shared attributes, product-specific results. | `ra-model` (dark) | c-split |
| 9 | Decision 4 | Change the API, not just the screen. | `ra-api` (sand) | c-side |
| 10 | Scope | Keep the release focused on what teachers need to act on. | Drawn: first release (urgency groups, student tables) vs on the roadmap (a fuller performance summary) | c-split |
| 11 | Outcome | Fewer trips to reports. More of the answer in one place. | Proportional time bar: 4 weeks research and design, 2 weeks development, Version 2 ships, 60 days after; plus 6 wks and 10 teachers | c-stack |
| 12 | Close | I would have worked on alignment earlier… | Links, including the interactive prototype | dark, c-close |


## 3. Critique passes

- **Audience.** The case's strongest fact for a hiring manager is the data point: the most-visited page was the biggest exit. It gets its own slide and a diagram rather than a sentence.
- **Editor.** The case headline "The hub brought assignments together, but the teacher’s task was still split across products" is long. The deck's problem headline, "A count told teachers how many. Not who.", restates the case's own sentence ("A count like ‘11/16’ told teachers how many students had finished, but not who"). The team agreement ("The sessions gave everyone the same evidence to look at") is the options lede rather than a slide.
- **Evidence.** "Fewer exits" stays without a number. The time bar uses only the stated durations (4 weeks, 2 weeks, 60 days); its widths are proportional to them. The product names (skills practice, reading, quizzes) are the case's. "Who needs my help today?" is the case's framing of the teacher's question and is presented as such.
- **Design.** Two dark slides (the question, the close). No neighbouring slides share a composition. Decision demos alternate sides.

## 4. Plan change: no interactive slide

The plan called for the before/after prototype as an interactive slide. Rendered, it's a full-height app view (1064×956 on the case page). On the 16:9 stage it would display at about 45%, with roughly 6px table text, and it needs its own keyboard focus handling. The four decision demos already show the same behaviour at a readable size. The close links to the prototype on the case page instead, as the Price deck does.

## 5. Visual notes

- Storyboard (`teacher-current-state-storyboard-v1`) kept per the creative audit; its "USER: / SCENARIO:" header is cropped in CSS (`object-fit: cover`, anchored to the bottom).
- Tints follow the case page: urgency blue, not-started paper, model dark, API sand.
- Demo sizes: assignment-hub 960×552 (compact 358×436 below 600, kept compact in the title column); ra-urgency 700×300 and ra-api 700×300 (held wide; compact 342×300 / 342×330); ra-notstarted and ra-model 340×300.

## 6. QA (2026-11-28)

- `deck-qa.mjs classroom-assignments`: all 12 slides at the six sizes, no overflow, no console errors; keys, ends, hash links, full screen pass.
- Fixed in render: stamps covered card titles (stamps now straddle the card's top edge, shared); portrait options and outcome too tall (portrait time bar shortened, stats side by side, the agreement note dropped on phones only); "Version 2 ships" ordered after the 60 days on portrait.
- Harness fix: content clipped inside a demo frame no longer counts as overflowing the stage (the frame itself is still checked).
- Regression: Price matches its stills; Curbside differs only on the options slide (the stamp move) and a line break on its title.
- Not checked: Safari, Firefox, real phones, screen readers.

## 7. Review round 1 (2026-11-28)

| Note | Root cause | Fix |
|---|---|---|
| Hub cramped, uneven padding | Compact design: card 4px from the page edge, title truncated, table padding unlike the headers | Wider insets (card 8px inside the page, content aligned with the group headers), two-line title, roomier table cells |
| Cursor should be the circle | Demos defaulted to `real` or forced `arrow` | Circle is the kit default; the four arrow overrides removed (site-wide); phone demos keep `touch` |
| Storyboard bigger | Crop kept the image's white margins | Cropped to the panels' box (header and margins gone) and bled into the bottom padding: about 25% larger |
| Urgency needs room | Grouped list (~370px) overflowed the 300px stage, so "Due soon" never showed | Stage 700×440 (compact 342×440), 48px rows, 38px heads, inner padding; slide recomposed as a split |
| Sort icons too small | `.rt-tr--head span { display: flex }` overrode the stacked icon slot | Higher-specificity grid rule for the slot |
| Model: best way to tell the story? | The demo showed cards aligning, not a model | Slide uses a diagram instead: one Assignment model (shared chips + a result slot) rendering into three products, each filling the result its own way. The case page keeps its tile |
| API spacing | 20px left vs 16px right margins; no top inset in the table panel; long JSON lines touched the edge | Even 24px margins, a 16px gutter, matching insets, 12px code |

Demo changes are shared with the case page (checked). All checks pass at the six sizes.

## 8. Review round 2

- Model slide recomposed as c-wide: headline and lede in one row, the diagram across the full width; products are side-by-side cards with the icon pinned top-left, shared chips, then the result anchored at the bottom; a non-breaking hyphen keeps "product‑specific" whole so the headline sets in two lines. On phones the cards stack and the lede is dropped.
- Hub: a group heading after an open card gets top margin (16px wide, 14px compact; shared with the case page).
- Storyboard: more space above it (row gap 4u).
