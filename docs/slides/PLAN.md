# Slideshows for the other nine cases: build plan

Price adjustments (`/work/slides/price-adjustments.html`, commit `57abb0d`) is the reference: a reading deck on a fixed, letterboxed 16:9 stage with its own 9:16 portrait design, a visual on every slide, choreography by role, and evidence taken word for word from the case page. Its design notes are in `price-adjustments.md`. This plan repeats that process for each remaining case without dropping the level of care.

## 0. Before the next deck: make the system reusable (one sitting)

| Step | What | Why |
|---|---|---|
| 0.1 | Split `slides.css` into the shared system and `work/slides/price-adjustments.css` (the modal scene, the constraint SVGs) | Each new deck should load the system plus only its own bespoke pieces |
| 0.2 | Promote the proven primitives to documented, data-driven parts: flow chain (`.seq`, plus a vertical variant), stamped gallery (`.pat`/`.stamp`), before/after compare, timeline, small-multiple cards, statement slide, demo frame (`.demo` + aspect), unit chart (the rollout canvas, driven by `data-total`, `data-highlight`, `data-cols`) | Reuse with consistent motion and type; each part already has a 9:16 variant |
| 0.3 | Deck template: head, chrome, full-screen button, nav, cache-bust tokens, `deck-ready` line, slide skeletons for each composition | Every deck starts from the same scaffolding |
| 0.4 | QA harness in `stage/scripts/`: render every slide at the six sizes plus settled frames, check overflow, navigation, full screen and console errors, write contact sheets | The checks run from Price become one command per deck |
| 0.5 | Composition catalog in `docs/slides/compositions.md`: one rendered thumbnail per layout (16:9 and 9:16) | Pick layouts deliberately and avoid repeating one too often |

## 1. Per-deck process (same as Price)

1. **Intent and outline.** Audience, desired change and central claim; one job per slide; transitions. Saved as `docs/slides/<case>.md`.
2. **Critique passes:** audience, editor, evidence and design. Any number, quote or claim must match the case page's wording. If a fact isn't on the page, it doesn't go in the deck.
3. **Visual inventory.** For each slide, choose a demo, a redrawn mockup, the house cartoon or a drawn diagram. No new illustration styles, no painted composites (per the creative audit).
4. **Compose** in 16:9, then design the 9:16 version on purpose.
5. **Choreograph by role:** lead, support, groups, labels. Sequences that explain something step at a slower beat. Each slide replays on every visit and respects reduced motion.
6. **Demo fit.** Size each demo to its own aspect. Fix demo UI where the slideshow exposes problems, and check the case page afterwards, since the demos are shared.
7. **QA.** Six sizes, settled frames, contact sheets, overflow, keys and hash links, full screen, console errors. Run the dataviz palette validator for any chart.
8. **Review checkpoint with you** (an annotation pass), then fix and commit. One deck per commit.

## 2. Order

| Wave | Decks | Why this order |
|---|---|---|
| 1 | **Curbside**, **Classroom**, **A-to-Z**, **Indeed** | Same story spine as Price, so the primitives get proven on familiar shapes first. Curbside shares Price's Home Depot visual language and pilot structure. Classroom is Price's "Next case". |
| 2 | **Green Loom**, **Orbit**, **Many Hats** | Founder and solo builds: product systems and rules rather than one workflow. These need new compositions (object model, rule sets, roster). |
| 3 | **Shapes**, **Home Depot design leadership** | A system and a program, the least slide-shaped stories. Done last, with the most mature toolkit. |

## 3. Deck sketches

Starting points only; each is revisited in its outline and critique.

**Curbside** (cp-hero, cp-email, cp-method, cp-notify, cp-pilot)
- Problem: a two-lane diagram, customer in the car versus the store, showing the feedback gap and the extra work it caused. This is the "two sides of the same wait" idea, drawn as a diagram rather than lettering.
- The three options, stamped.
- The email as the hero demo.
- One method and one next step in every state: a state strip.
- Pilot: 50 stores over 60 days on a timeline. No store-total unit chart unless the case gives a total.
- Close on the reflection about app downloads as the easy metric.

**Classroom** (assignment-hub, ra-urgency, ra-notstarted, ra-model, ra-api, plus the before/after comparison prototype)
- Problem: a journey diagram of the teacher leaving the hub for each product's reports.
- Ten teachers (5 current users, 5 others) shown as a small unit chart.
- Three directions, stamped.
- Decisions: urgent first, then "open it to see who needs help".
- **New:** an interactive slide built from the comparison prototype, scaled into the stage. Arrow and Space keys must not be captured while it has focus.
- Scope slide: kept versus deferred.
- Timeline: 6 weeks from research to release.

**A-to-Z** (az-hero, az-tone, az-coverage, az-odr, az-prevent)
- Problem: 250 support contacts reviewed. A breakdown only if the case gives categories; otherwise the count and the questions it raised.
- Claim flow before and after: warning → confusion → contact, versus explain → prevent.
- The three options, stamped.
- The coverage proposal for first claims under $50 as a threshold diagram, reusing the approval-line pattern.
- Outcome stated qualitatively, exactly as the case states it.

**Indeed** (in-hero, in-duplicate, in-update, in-message, in-trial, plus the sponsor-step images)
- Open on the tests that failed: a test ledger, only if the case lists them.
- Sponsor-step redesign: +15% sponsored-job rate, with the real comparison image.
- Workaround flow (post twice) versus Refresh (one post per opening).
- The three kinds of update that can renew a post, as small multiples.
- The six-month trial on a timeline, with the limits stated.

**Green Loom** (gl-hero, gl-gate, gl-pricebook, gl-axes, gl-board)
- Rules in the product: a diagram of the rule checks.
- AI drafts, a person decides: a review flow.
- Three generations in four months on a timeline.
- Complexity scores as before/after bars: dispatch board 118 → 47 (60% lower), catalog 27% lower.
- 481 audit findings across 10 themes, as a chart only if the themes are on the page.
- "What's next" kept honest: a public beta.

**Orbit** (or-hero, or-midnight, or-invite, or-five, or-endchat; no images)
- The four rules as a typographic set piece.
- The five-person orbit as a diagram.
- A daily reset cycle.
- Voice-guide excerpts.
- The gradient feed and signal colours shown through the demos.
- The beta: fewer than 1,000 people in Atlanta, ended, said plainly.

**Many Hats** (many-hats, mh-layers, mh-critic, mh-approval, mh-objects, plus 13 role avatars)
- The roster as a grid of the thirteen hats.
- Role-boundary layers as a diagram.
- The critic's challenge loop.
- One accountable approver.
- Metrics phrased exactly as the case phrases them ("in my own projects"); the audit flags missing denominators.

**Shapes** (shapes-trace, sh-types, sh-boundaries, sh-standards, sh-review, plus the Harbourlight specimens)
- A pipeline diagram: objectives → semantic view model → kit → code, with 46 bindings checked.
- Instruments shown as a function and its receipt.
- Specimen images.
- The "What's not claimed" slide kept as its own beat.

**HD design leadership** (hl-hero, hl-learning, hl-prompts, hl-mentors, hl-scale, plus the cat illustration)
- Three groups converging into one program, as a diagram.
- 6 → 16 teams as a growth chart.
- 12 interns plus 12 mentors in the first cohort, as a unit pair.
- How it ran: check-ins → unpacking day → midpoint share-out, on a timeline.
- The seven tenets as a typographic slide.
- The UX MEOW cat (Aaron drew it) as the illustration.

## 4. Decisions needed

1. **Order:** waves as above?
2. **End-slide "Next case":** link to the next *slideshow* (stay in deck mode) or the next case page?
3. **Review cadence:** a review checkpoint after every deck (recommended), or after each wave?
4. **Entry points:** add a slideshow link to the home page's work cards too, or keep it on each case hero only?

## 5. Risks and guards

- **Shared demos:** fixing a demo for a slide changes the case page. Check both after every demo change.
- **Evidence drift:** the decks paraphrase cases that went through interviews. Every number and claim is checked against the page in the critique pass, and any deck copy that differs is listed in that deck's doc.
- **Repetition across decks:** the composition catalog keeps the nine decks from feeling like one template. Vary the layout by content, not by habit.
- **Interactive slides (Classroom):** keyboard capture and focus handling need their own tests.
- **Cache:** bump the `?v=` tokens and the stage build whenever shared files change.

## Status (2026-11-28)

All ten decks are built. Price, Curbside, Classroom and A-to-Z were built and reviewed with Aaron directly; Indeed, Many Hats, Orbit, Home Depot leadership, Green Loom and Shapes were built by six parallel agents (one git worktree each, the brief in `AGENT-BRIEF.md`), then merged, rebuilt and reviewed by the coordinator, with one round of fixes sent back where needed (Many Hats layers inset; Shapes cut from 20 to 15 slides with larger text). Shared fixes found by the agents were applied centrally: clip-path wipes, card galleries on phones, `text-wrap: pretty` on ledes, case-page button spacing. "Next case" links chain slideshow to slideshow.
