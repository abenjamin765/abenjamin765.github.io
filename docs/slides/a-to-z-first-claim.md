# Slideshow: A-to-z first claim — outline and design notes

Deck: `/work/slides/a-to-z-first-claim.html` (+ `a-to-z-first-claim.css`). Source of truth: `/work/a-to-z-first-claim.html`. System: `compositions.md`.

## 1. Intent

| | |
|---|---|
| Audience | Hiring managers and design leads |
| Mode | Reading deck, no presenter |
| Desired change | Believe Aaron follows the research past his brief: asked for an email, he found a policy question and made the case for it in writing, outside his role, then designed the email to teach |
| Central claim | A first A-to-z claim arrived as a warning with no next step. Research reframed it; a written proposal to cover eligible first claims plus a redesigned email turned the claim into a lesson, and support calls went down |
| Evidence | Only the case page: 250 contacts reviewed, coverage strictly under $50, the three tenets, the 60-day program-level results stated as directions (no figures), the caveat that they combine coverage and communication |

## 2. Argument (12 slides)

| # | Job | Headline | Visual | Composition |
|---|---|---|---|---|
| 1 | Orient | Turn a first claim into a lesson, not a support call. | `az-hero` (the email, before and after) | c-title |
| 2 | Problem | A first claim arrived as a warning, with no next step. | Flow: order goes wrong → seller doesn’t respond in time → Amazon refunds the customer → A-to-z claim → Order Defect Rate impact; a bar for the warning | c-stack |
| 3 | Evidence | Support contacts revealed what the warning left unclear. | House cartoon band (a seller reading the notification); 250 as a stat | c-art band |
| 4 | Turn (pause) | The email was only one lever. | Statement; the cost argument as the lede | dark |
| 5 | Options | Three ways to handle a first claim. | Stamped cards: Dropped, Dropped, Chosen | c-stack |
| 6 | Influence | Coverage is a policy decision. I made the case in writing. | Drawn: the proposal (under $50, circumstance-specific limits, an email that teaches) routed to legal and finance; nobody argued against it; the concern was fraud and abuse | c-split |
| 7 | Decision 1 | Inform, don’t discipline. | `az-tone` (blue) + the three tenets | c-split |
| 8 | Decision 2 | Cover eligible first claims. | `az-coverage` (paper) | c-mirror |
| 9 | Decision 3 | Set expectations plainly. | `az-odr` (dark) | c-split |
| 10 | Decision 4 | End with prevention steps. | `az-prevent` (sand) | c-wide |
| 11 | Outcome | A clearer path after the first claim. | Three direction cards (confidence up, support calls down, seller-initiated refunds up); the combined-changes caveat | c-stack |
| 12 | Close | Specific explanations and prevention steps made the first-claim investment useful to the seller. | Links | dark, c-close |

## 3. Critique passes

- **Audience.** The leadership beat, a UX Designer II writing a policy proposal that legal and finance reviewed, is the most distinctive thing in the case, so it gets its own slide and diagram.
- **Editor.** The case's problem section has two ideas: what the seller experienced (the lifecycle) and what the research showed (contacts and interviews). They're two slides, with different visuals. The "Prove it" outcome and the reflection both say the effects are combined; the deck says it once (outcome note) and keeps the reflection's forward-looking half for the close.
- **Evidence.** No percentages or counts beyond the case's: "a substantial share", "many… preventable", "most sellers who opened… felt confident or very confident", "went down", "trending up". The outcome cards show direction only. The lifecycle steps restate the case's first sentence of the problem.
- **Design.** Two dark slides (the turn and the close). No neighbouring slides share a composition.

## 4. Demo notes

- `az-tone` (shared with the case page): its 420px email card had only a subject and one line, leaving the visible card two-thirds blank. It now shows faint body lines that fade out, so it reads as the top of a longer email, without adding copy.
- Tints follow the case page: tone blue, coverage paper, ODR dark, prevention sand.
- Sizes: az-hero 960×480 (compact 358×470 below 640); az-tone and az-prevent 700×300 (held wide; compact 342×300); az-coverage and az-odr 340×300.

## 5. QA (2026-11-28)

- `deck-qa.mjs a-to-z-first-claim`: all 12 slides at the six sizes, no overflow, no console errors; keys, ends, hash links, full screen pass.
- Self-review fixes before handing over: the seller cartoon overlapped the lede in the band layout (now sized by the space under the copy); `az-tone`'s compact card ran edge to edge and clipped its switch (now inset 12px with 18px padding; shared with the case page); stamps grazed card titles on phones (more top padding in the phone layout, shared).
- Shared additions: flows take any number of steps (`--n`), a warm consequence step (`.is-warm`), a flow note without the timer (`.seq-wait--plain`).
- Regression: Price matches its stills; Curbside differs only on its options slide (stamp changes).
- Not checked: Safari, Firefox, real phones, screen readers.

## 6. Review round 1

- Cartoon centred under the copy.
- Proposal diagram rebuilt vertically: the document, a CSS fork whose legs land on the centres of two equal columns (Legal, Finance), then the verdict and the concern. The earlier side-by-side routing had fixed-height lines that couldn't line up with the reviewer boxes.
