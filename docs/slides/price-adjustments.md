# Slideshow: Price adjustments — outline and design spec

Working artifact for `/work/slides/price-adjustments.html`, produced with the presentation-design skill (SKILL.md only; its `references/` were not available). Markdown is excluded from the deploy.

## 1. Intent

| | |
|---|---|
| Audience | Hiring managers, design leads and recruiters skimming a portfolio; often on a laptop, sometimes a phone |
| Setting | Self-contained **reading deck**, no presenter. Every slide must make sense without narration; no speaker notes |
| Desired change | Believe Aaron goes into the field, changes his mind on evidence, and ships within hard business rules; then read the full case or get in touch |
| Central claim | Watching associates in 12 stores turned a 7-step, 2-app workaround into a 3-step flow inside the order, shipped to all 2,300 stores |
| Evidence | Only what the case page states (interview-verified). No new numbers, quotes or claims |
| Duration | About 2 minutes, 12 slides |
| Format | HTML, fixed 16:9 stage; reflows to a vertical stack on portrait phones where a 16:9 stage would be unreadably small |

## 2. Argument (one job per slide)

| # | Job | Claim (headline) | Evidence / visual | Transition into next |
|---|---|---|---|---|
| 1 | Orient | Apply a discount without starting the order over. | Byline: role, team, 5 months. Hero demo | "Here's what it was like before" |
| 2 | Problem | A routine markdown meant restarting the order. | The 7-step, 2-app chain, observed in all 12 stores | Why did a trusted associate need 7 steps? |
| 3 | Insight | Managers trusted associates to make the call. The software didn't. | Statement (Aaron's synthesis, not a quotation) | But trust had limits |
| 4 | Constraints | Flexibility had to live inside business rules. | Approval >$50, budget, allocation, interruption | So I proposed... |
| 5 | Turn | I argued for a modal. The stores proved me wrong. | Modal mockup; interruption finding | What else we tried |
| 6 | Options | Four patterns, tested in the stores. | 3 dropped with one-line reasons; fly-out chosen, with mockup | How the fly-out works |
| 7–10 | Decisions | Anchor to the item · Use their word · Rules inside the flow · Reversible | Looping product demos | Did it work? |
| 11 | Payoff | From a 50-store pilot to every store. | 7 → 3 (callback to slide 2), 2,300 stores, 50 stores × 90 days, less unexplained shrink | What I'd do differently |
| 12 | Close | I would have spent more time watching associates work before proposing anything. | Links: full case, prototype, next case, email | — |

## 3. Critique passes (sequential, not independent)

**Audience (hiring manager).** The old snapshot slide was a dense four-column table read at slide 2, before any reason to care. → Folded role, team and timeline into a title byline; outcome stays in the payoff.
**Editor.** "Problem" and "workaround" were two slides making one point, and the before/after flow gave the ending away on slide 4. → One problem slide showing only the 7 steps; the 3-step "after" is held back as the payoff on slide 11.
**Evidence review.** The insight slide was labelled "What I heard", implying a quotation that the case doesn't attribute to anyone. → Presented as Aaron's synthesis, no quote framing. The spot illustration added no evidence. → Dropped.
**Design.** Eight of fourteen slides used the same text-left / visual-right split; the four decisions were identical; constraints were a default 2×2 card grid; every slide carried a decorative eyebrow. → Compositions vary by content (below); eyebrows remain only where they carry information (decision count).

## 4. Art direction

Three directions considered against the existing site system (white, Inter, one blue accent, Home Depot orange inside product tints):

1. **Gallery** — white stage, big type, product demos as framed objects. Continuous with the case page; calm; lets the demos carry colour.
2. **Store floor** — orange-led, poster type, high energy. Loud for a reading deck and drifts from the site's single-accent system.
3. **Blueprint** — dark technical stage, annotated mockups. Strong for process, but dims the light product UI and fights the white case page.

**Chosen: Gallery**, with two dark "breath" slides (insight, close) for pacing. Rationale: the visitor arrives from the white case page; continuity reads as one product, and the colourful demos need a quiet stage.

Tokens (stage-relative so the whole 16:9 composition scales as one; overridden with px on portrait phones):

| Token | Value | At a 1280px stage |
|---|---|---|
| `--t-display` | 5.4cqw | 69px |
| `--t-head` | 3.9cqw | 50px |
| `--t-statement` | 4.4cqw | 56px |
| `--t-lede` | 1.9cqw | 24px |
| `--t-body` | 1.5cqw | 19px |
| `--t-small` | 1.1cqw | 14px |
| `--pad` | 6cqw | 77px |
| colours | site `--ink`, `--ink-2`, `--muted`, `--rule`, `--accent`; HD orange `#c2410c` / tint `#fdeee3` only in product context |

## 5. Wireframes

| # | Composition | Focal point | Reading order |
|---|---|---|---|
| 1 | Title block top-left over 7/12; hero demo right, vertically centred; byline bottom-left | Headline | Headline → lede → byline → demo |
| 2 | Headline top; full-width numbered 7-step chain as the dominant band; caption below | The chain's length | Headline → chain → caption |
| 3 | Dark full-bleed; statement left-aligned in the lower-left third | Statement | — |
| 4 | Headline left column (5/12); four rules as a typographic list right (7/12), key term large, detail small | The four terms | Headline → terms |
| 5 | Mirrored split: mockup left (6/12), copy right | Mockup, then headline | Mockup → headline → lede |
| 6 | Headline top-left; three dropped options as a quiet strip left; chosen option + fly-out mockup large right | The chosen mockup | Headline → dropped → chosen |
| 7 | Wide demo tile across the stage with copy above (bento style) | Demo | Count → headline → lede → demo |
| 8 | Type-led: "adjustment → markdown" headline huge; small demo tile right | The word swap | Headline → lede → demo |
| 9 | Dark tile filling the right 7/12, copy left | Approval hand-off in the demo | Headline → demo |
| 10 | Split, copy left, sand tile right | Demo | Headline → demo |
| 11 | "7 → 3" huge left with the 3-step row under it; 2,300 and 50 stacked right; one line on shrink | 7 → 3 | Number → steps → secondary metrics |
| 12 | Dark; reflection statement; link row at the bottom | Statement | Statement → links |

## 6. Motion and accessibility

- Motion: one entrance per slide, in reading order (lead rises, support follows, groups stagger with shrinking gaps, labels fade only), once per slide. Purpose: reveal the reading order. Reduced motion: fade together, no movement.
- Every slide is a labelled `section`; real headings in order; links are real links; images keep the case page's alt text. Contrast: body text `--ink-2` on white (≈10:1), muted labels ≥4.5:1, statements white on `--ink`.

## 7. Checks

Render every slide at 1440×900, 1024×768 and 390×844; inspect individually and as a contact sheet for clipping, overlap, hierarchy, pacing and contrast. Verify keys, counter, hash links and no console errors.

### QA results (2026-11-28)

- Rendered all 12 slides at 1440×900, 1024×768 and 390×844 (Chrome, headless); inspected as contact sheets. No stage overflow at either desktop size; no console errors.
- Repaired after first render: the word swap and closing links lost to the generic stage paragraph size (specificity); mirrored slides read image-first on phones (copy now first in the DOM, placed right by grid); title byline too small at 1024 (`--t-small` 1.1 → 1.2cqw).
- Navigation: arrow keys (3 rapid presses = 3 slides), Home/End, prev/next disabled at the ends, `#hash` links land correctly at 320px and 1440px.
- Not checked: Safari and Firefox, real phones, screen readers, landscape phones (≤560px tall, which use the reflow layout).

## Revision 2 (2026-11-28) — after review

Feedback: animations lost; too text-led; the workaround read as a dashboard; unbalanced layouts; demos cropped and forced in; "Use their word" repeated itself; the outcome slide mixed steps with stores.

| Change | Why |
|---|---|
| Entrance now starts when a slide fills the middle of the screen and replays on every visit | It used to fire on the key press and finish before the slide arrived; it also played only once |
| Workaround is a flow diagram: 7 nodes joined by arrows, the app switch dashed, Order Up / Second app brackets, a "customer waiting" time bar; nodes build in sequence | It was big numbers over rules, which read as stats |
| Insight paired with the house cartoon (no grey box, per audit G-05) | Every slide gets a visual; uses the existing illustration set, no new style |
| Constraints as four small diagrams (approval threshold, budget drawdown, SKU split, interrupted task) | Was a text list |
| Options: the four redrawn patterns, fly-out large and labelled Chosen, the three dropped ones dimmed beneath; verdicts as text beside | Images aren't individually labelled because only the modal and fly-out mappings are certain |
| Demos sized to their own design aspect and scaled up to fill (`data-ss-fill`; wide demos held wide with `data-ss-wide`, switched off on phones) | Cards were fixed boxes with demos floating or cropped mid-card |
| "Use their word": strikethrough removed; the demo shows the swap | Repetition |
| Outcome split: "Seven steps became three" (before/after flow at the same node size) and "From a 50-store pilot to every store" (pilot → rollout read top to bottom, with a 2,300-dot unit chart, 50 highlighted) | 7 → 3 is steps, not stores; chronology now runs pilot first |

Not used, deliberately: `markdown-workaround.png` and `markdown-iterations.png` (painted composites with baked-in headlines; the audit rules out new illustration styles and flags the iterations poster).

Dataviz check on the unit chart: pilot `#c2410c` vs remainder `#8a8a93`; ΔE passes for normal and colour-blind vision; the grey fails the categorical chroma floor by design (de-emphasis, not a category) and is relieved by direct labels in the timeline beside it. No hover layer (static reading slide; exact numbers are printed).

QA: all 13 slides rendered at 1440×900, 1024×768 and 390×844; no stage overflow, no console errors; keys, buttons, hash links and replay verified. A class-name collision with the case page's `.flow` was found in render and fixed by renaming to `.seq`.

## Revision 3 (2026-11-28) — fixed frames, full screen, phone layout

- **Letterboxed fixed frames, not responsive.** The 16:9 stage scales to fit between the top bar and the bottom edge at every size, including tablets in portrait and phones in landscape (slimmer chrome there). Everything inside is measured in `--u` (1% of the stage width); an inner `.frame` carries the grid so padding and gaps scale too (container units on the stage itself would resolve against the viewport).
- **Portrait phones get their own 9:16 stage** with compositions designed for it, not a reflow: the workaround runs top to bottom with the app brackets down the left; constraints are four diagram-and-words rows; before/after flows sit side by side as columns; demos use their compact designs; the byline is dropped.
- **Full screen** button in the bar and the F key (hidden where the browser can't, e.g. iPhone Safari); Esc in full screen exits full screen instead of leaving the deck; the current slide stays in view across the change.
- Review fixes: hero card shadow no longer clipped; constraints redrawn as SVG diagrams in cards that draw on entry; the modal pops (slight overshoot) over a dimmed order whose highlighted item it hides; the four patterns appear one by one and are stamped Dropped / Chosen; Anchor demo on grey, its form now has a title row so the close button no longer touches the first field (canvas 700×330); Reversible's row and summary share a top edge and sit centred; the rollout chart starts with the 50 pilot stores lit and spreads to all 2,300 in waves (pilot `#9a3412`, rollout `#ea7a3c`, validated; replays each visit; end state under reduced motion).
- Demo source changes (`stage/src/demos/hd-anchor`, `hd-reversible`) also apply on the case page. The build now rewrites the loader in `work/slides/*.html` too.
- QA: all 13 slides at 1440×900, 1024×768, 2560×1080, 820×1180, 390×844 and 844×390; no overflow, no console errors; full screen, keys, buttons, hash links verified.
