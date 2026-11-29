# Portfolio creative direction, storytelling, and slideshow critique — round 2 (+ round 3 visual addendum)

November 29, 2026. Critique and planning only; no portfolio code, copy, styles, components, or assets were changed. A round-3 visual-pixel addendum, added the same day under a vision-capable model, appears in **§12**; it confirms, corrects, and sharpens several round-2 findings with actual rendered screenshots rather than source/DOM inference alone.

## How this round differs

This is a **re-review of the latest build**, written after a substantial, mostly-uncommitted revision that postdates the round-1 critique in this file's history (28 November). Between then and now the site changed materially: Green Loom and Shapes were rewritten as cases, Indeed and Many Hats were reordered, the A-to-Z, UX MEOW, Many Hats, Shapes and Classroom demos were re-choreographed, mobile stage overflow and the direct-link hash landing were fixed, and the About link was restored at mobile width.

Because round 1 already named many of these problems, this document **does not re-document findings that have been resolved**. Section 2 opens with a resolution ledger so the reader can see what changed and what still stands. Where a round-1 recommendation was only partially applied, that residual is called out specifically rather than restated in full.

The same five panel perspectives are retained, as roles rather than invented biographies:

- **Creative Director** — memorability, originality, visual authorship, and whether the shared deck system still lets each project have its own character.
- **Editorial Designer** — composition, type, pacing, hierarchy, image treatment, and whether layout variation follows meaning.
- **Product Design Hiring Manager** — clarity of contribution, judgment, seniority, credibility, and what remains memorable after a scan.
- **Narrative Editor** — hook, discovery, tension, turning point, tone, momentum, resolution.
- **Interaction & Motion Designer** — cause and effect, scene choreography, legibility, cursor behavior, timing, mobile adaptation.

### Inspection method and its limits

The site was inspected in a headless Chrome against the live `dev-server.js` build at `127.0.0.1:4173`. All ten homepage-linked case pages and all ten slideshows were opened at desktop and 390 px widths; console and page errors were checked on the homepage, the two rewritten cases, and two slideshows (none found). Stage demos were confirmed to mount on every page tested. Slide structure, composition classes, narrative headings, demo choreography (the `stage/src/demos/*/index.tsx` scripts), and motion timing were read from source; the prior resolution ledger was verified against `git diff`.

One honest limitation applies to this round: the reviewing model cannot read images, so pixel-level verdicts on color, spacing, and the *feel* of motion are drawn from the choreography scripts and CSS rather than from watching frames. Settled-state composition, narrative order, topic selection, timing, and cross-page consistency are all verified directly. Any statement below that depends on perceived motion is labeled as such and kept conservative.

---

## 1. Executive Summary

### Overall assessment

The portfolio is meaningfully better than the build round 1 reviewed, and the improvement is not cosmetic. The two weakest narratives were restructured rather than restyled: Shapes now opens on a concrete human moment ("an agent improved a screen and I still had to explain four problems in words") and moves through explicit Acts; Indeed now opens on the accidental finding instead of five slides of monetization context; Many Hats now shows the Library Holds disagreement before the architecture it motivated. The demos that round 1 flagged as "simulated-product theater" — A-to-Z tone, UX MEOW prompts, Shapes review, Classroom API — have been re-authored as editorial evidence or as cause-then-effect sequences.

The remaining problems are therefore different in kind from round 1. They are:

1. **A consistency seam opened by the rewrites.** Green Loom and Shapes have escaped the shared composition system (no `c-title`, no stamped options, no dark close), while eight other decks still use it verbatim. That is mostly good — variety was the point — but it creates a factual drift problem: the homepage tiles and the intra-site "next case" descriptors for Green Loom and Shapes still carry the *old* titles and pitches, so the site's front doors now contradict the cases they lead to.
2. **Green Loom lost its most memorable line while gaining structure.** "The software made it easy to sell something you weren't allowed to sell" and the truth-audit premise are gone. The new "everything behind the buy button" framing is clearer but reads more like a generic regulated-platform case and less like this specific founder.
3. **The limitation-ending is still habitual in the cases that were not rewritten.** Orbit still resolves on "fewer than 1,000 people, then ended"; Green Loom's own close still ends on "one operator … test with other retailers" even though the homepage line was already fixed.
4. **Orbit's middle is still a feature tour.** Four rule screens remain consecutive "On screen" slides; the "continuous day" choreography recommended in round 1 was not done.
5. **A shipped page contains a `<!-- TODO -->`** about unconfirmed facts, which is a process-hygiene signal rather than a user-visible bug, but worth resolving before the build is treated as final.

### What is working particularly well

- **The restructured stories now reward the reader earlier.** Indeed, Many Hats and Shapes front-load the discovery that makes each project particular.
- **Editorial evidence has replaced simulated product UI in the weakest demos.** A-to-Z tone is now two annotated excerpts with "no next step" called out; UX MEOW prompts are an explicit before/after instead of a faux chat card; Shapes review resolves one judgment at a time.
- **Cause-and-effect choreography.** Classroom's API scene now shows a diff and traces one record into Aisha Patel's row; the Many Hats critic scene crops to the plan + objection + retained cut.
- **Green Loom's "real product crop" device.** The new `ui-crop` treatment takes real screenshots and crops them to the region that matters (dispatch board, products table, unfinished checkouts). This is a genuinely useful new camera mode — forensic close-up — that the rest of the portfolio could borrow.
- **Shapes' Act structure and consolidated "established / next".** One rigorous boundary has replaced the distributed self-defense, without deleting the failures.
- **The robustness base held.** Mobile no longer overflows (390 px `scrollWidth == innerWidth` on the rewritten cases and Many Hats), demos mount with no console errors, and direct-hash navigation re-lands via a ResizeObserver rather than a fixed timeout.

### The five most significant opportunities

1. **Re-sync every route into Green Loom and Shapes.** Two homepage tiles and two "next case" descriptors still advertise the old cases. This is the highest-impact, lowest-effort fix in the document: the front doors must match the rooms.
2. **Restore one memorable inciting line to Green Loom** without reverting the structural gains — the "made it easy to sell something you weren't allowed to sell" tension, stated once, early, is what makes the "everything behind the buy button" payoff land as discovery instead of documentation.
3. **Finish the ending-mode work.** Decide, per case, whether the last slide is a *result*, a *reflection*, or a *frontier*, and stop defaulting to a limitation. Orbit and Green Loom are the two that still need it.
4. **Choreograph Orbit's four rules as one day.** A persistent clock connecting invitation → capacity → chat → midnight would preserve Orbit's identity while removing the feature-tour pacing.
5. **Decide whether the "escaped" style is the new target or an experiment.** Green Loom and Shapes prove the system can vary. The next decision is policy: which of the other eight decks should also leave the standard grammar, and which should stay for scannability.

---

## 2. Creative Direction Assessment

### Round-1 resolution ledger

| Round-1 ID | Finding | Status in this build |
|---|---|---|
| C-IN-01, C-IN-02 | Indeed opens with monetization; titled project arrives late | **Resolved.** "Employers copied stale posts" is now slide 2; the deck has three mounted demos (hero, update, trial) instead of a long prelude. |
| C-MH-01 | Library Holds arrives after architecture | **Resolved.** `mh-holds` is the first mounted demo; "A smaller scope, with the reason on record" is now the second beat. |
| S-MH-10 | Critic proof too small; direct-link settling unstable | **Resolved.** `mh-critic` now crops to plan + objection + retained cut. |
| C-SH-01, C-SH-02 | Four research tracks compete; caveats distributed | **Resolved.** Rewritten into Act I/II/III; caveats consolidated into "What is established · what is next." |
| S-SH-10 | Review is four equal rows | **Resolved.** `sh-review` now accepts / edits / rejects / leaves-open one judgment at a time. |
| C-GL-01 | Truth audit should arrive earlier | **Not as intended — see below.** The truth audit was *removed*, not moved earlier. |
| C-GL-02 | Close resolves on one operator + beta | **Partially resolved.** Homepage line fixed to "Runs five stores · on its own deployment"; the case's own close still ends on "one operator … test with other retailers." |
| S-AZ-07 | Generic email UI obscures tone | **Resolved.** `az-tone` is now annotated excerpts; no cursor. |
| S-HL-09 | UX MEOW prompts look like shipped UI | **Resolved.** `hl-prompts` is now an editorial before/after, "plays once in about 2.5s and holds." |
| S-CA-09 | API and UI don't read as cause/effect | **Resolved.** `ra-api` shows a diff, then traces one `not_started` record into Aisha Patel. |
| S-DEEP-01 | Hash jump settles on blank state | **Resolved.** `slides.js` re-lands via ResizeObserver until height holds. |
| S-MOBILE-01 / G-06 | Stage slots overflow mobile ~30 px | **Resolved.** `.stage-slot { max-width:100%; min-width:0; overflow-x:clip }`; verified 390 px has no horizontal overflow. |
| G-07 | First viewport is all verbal | **Resolved.** Homepage pulls the first case image into the first laptop viewport. |
| G-08 | About link missing at mobile | **Resolved.** About restored at 390 px. |
| C-OR-01 | Orbit is a four-screen feature tour | **Not resolved.** Four rule screens remain consecutive. |
| C-OR-02 | Orbit close is a limitation | **Not resolved.** Final slide still "fewer than 1,000 people … then ended." |
| C-PA-01, C-CP-01, C-AZ-01, C-AZ-02 | Decision-slide rhythm; endings; policy emphasis | **Not yet addressed** (no changes observed in these files beyond shared-token rewrites). |

### The identity is still strong, and the two escapes prove the system can vary

The consistency worth keeping is unchanged from round 1: Inter typography and black/white editorial framing, the blue selection accent and restrained warm project colors, fixed deck chrome, keyboard navigation, 16:9/9:16 stages, the title byline, and dedicated portrait compositions. Nothing in this build argues against any of it.

What changed is that two decks — Green Loom and Shapes — now prove the house grammar is optional. Shapes uses no `c-title`, no `c-close`, and no stamped options at all. Green Loom keeps a dark close but drops the stamped cards. Both read as more particular as a result. That is the strongest evidence in the portfolio for the round-1 argument that "the system was becoming the subject": removing the system *worked*.

### The new problem: drift between the cases and the route that announces them

The rewrites did not propagate to the homepage and the cross-links. This is concrete and verifiable:

| Location | Current text | Should now say |
|---|---|---|
| Homepage tile · Green Loom | "One system to run a regulated hemp store." | "Everything behind the buy button." (the new case hero) |
| Homepage tile · Shapes | "One design system, from business and user objectives to delivered code." + "A research program on whether models can recognize, invent and realize good design; instruments…" | "From mess to shape." + the "design *with* AI, not *for* you" pitch |
| `classroom-assignments.html` → next case | "Next case · Green Loom — One system to run a regulated hemp store." | "Everything behind the buy button." |
| `green-loom.html` → next case | "Next case · Shapes — One design system, from business and user objectives to delivered code." | "From mess to shape." |

These are the front doors of the site and the stepping-stones of the reading path. Leaving them stale means a viewer who lands on the homepage is pitched one portfolio project and, when they click through, arrives at a different one. It also quietly breaks the "Shapes is a design system from objectives to code" claim — that is no longer what Shapes is about; it is now "how to design *with* AI."

The eight un-rewritten decks still share the title-split / stamped-options / dark-close grammar. This is not wrong in itself — the pattern is scannable and the panel agreed it should survive where alternatives are real. The point is that the split is now *inconsistent policy*: two cases drive the old system off entirely, eight still run it. That is fine as an intermediate state, but it is an intermediate state, not a target. The next decision is which remaining decks earn an escape and which stay.

### Where projects already feel distinct (unchanged, and now stronger)

Price, Curbside, Orbit, and UX MEOW keep their authored material (receipts, the two-sided wait, the cyan-violet field and codenames, the cat and cohorts). Green Loom and Shapes newly join that group: Green Loom via the real-screen crops and the "one rule, four experiences" closure scene; Shapes via the "two rooms" hook, the verbatim Color Lab receipt, and the four-specimen capture.

### Where projects still blur

Classroom, Many Hats, Indeed and A-to-Z continue to resolve into pale enterprise cards at medium distance. The demo re-choreography improved *what* each shows; it did not change the *camera*. A fast viewer can still remember "a clean card changed state" and not remember whose card. The `ui-crop` device Green Loom introduced is the obvious tool to fix this and should be considered for Indeed (real shipped capture already exists) and A-to-Z (the memo and threshold).

---

## 3. Narrative & Tone Assessment

### Honesty versus defensiveness — what moved and what didn't

The honesty is still the portfolio's strongest asset, and the rewrites mostly used it better. Shapes now states its two negative results ("Composition rarely or never called"; "the first recognition benchmark failed its stability gate") once, in a single consolidated boundary, instead of re-litigating them across the arc. That is exactly the round-1 editorial rule — a limitation earns space when it changes interpretation — and it rewards the reader with confidence rather than fatigue.

The habit that did not move is where the limitation *ends* the story.

- **Green Loom** still closes its "What is built · what is next" on "So far there is one operator … the next step is to test those decisions with other retailers." The homepage tile was already corrected to "Runs five stores · on its own deployment," so the case's own last impression is now *more* cautious than the page that sells it.
- **Orbit** still closes on "It ran with fewer than 1,000 people in Atlanta, then ended." A beta ending is a fact, not a conclusion; the slide leaves the reader with the absence rather than the possession.

### A specific regression to flag: Green Loom lost its best line

Round 1 cited two Green Loom phrases as house-voice exemplars. Both are now gone from the build (verified by search): **"The software made it easy to sell something you weren't allowed to sell"** and the **truth audit** (the discovery that the interface was asserting facts it could not know). The rewrite replaced them with the neutral "everything behind the buy button" and a "rabbit hole → product → rules → modular → needs → order" spine.

This is a real trade, and it should be recognized as one rather than silently accepted. The new structure is clearer and better organized, but the cost is that Green Loom now sounds like a competent regulated-retail platform case instead of a founder's specific, slightly dangerous discovery. The "how hard could it be to open a store?" hook is fine but not memorable; "made it easy to sell something you weren't allowed to sell" was memorable. Restructures should not sand off the voice that made the case particular.

Round 1's C-GL-01 said "move the truth audit earlier," not "delete it." The recommendation here is the same as then, restated for the new structure: restore one inciting line — the over-claim tension — into chapter 03 ("What if the software knew the rules?") where it would now do the most work, because that chapter is literally about the rules living below the interface and the closure reaching four surfaces.

### Storytelling strengths (current)

- **Indeed now demonstrates the single most valuable narrative move in the portfolio:** opening on the accidental finding and letting context follow. The deck's first beat is the workaround; the monetization lens is compressed into "Friction didn't sell sponsorship. Value did."
- **Many Hats leads with proof.** "Every handoff came back to me" → "A smaller scope, with the reason on record" → then the model and the roster. The architecture is now a consequence, not a prerequisite.
- **Shapes turns a research program into a human story.** "Designing with someone in another room" and the four problems the agent missed are a legible, slightly funny entry into a domain-heavy case.
- **Green Loom's "one order, five scenes"** (chapter 06) is a strong way to resolve a systems story: it returns all the abstraction to one ordinary purchase.
- **The demos now explain by cause and effect** rather than by feature listing: API diff → named student; plan → objection → retained cut; warning → annotation → missing next step.

### Storytelling weaknesses (current)

- **The unhooked ending persists.** Where round 1 found five limitation-endings, this build fixed the homepage phrasing but left the case's own final beats cautious in Green Loom and Orbit.
- **Shapes is still long and dense for a general product-design reader.** The Act structure helps, but the instruments chapter (Color Lab / Geometry / Composition / layout matrix / Motion) still presumes vocabulary — "pre-registered test," "binding surface," "adoption failure." The legible spines are "two rooms," "one object many expressions," and "in the wild · AP-1"; the instruments chapter is a specialist act the reader must wade through to reach them.
- **A shipped `<!-- TODO -->`** in `green-loom.html` (line 67) records that "Atlanta," "demoed to other operators," and "public beta scheduled" were removed pending confirmation. The comment is invisible to users, but it reveals an unresolved editorial choice: the rewrite traded away two forward-looking specifics ("demoed to other operators," "public beta scheduled") for the safer "on its own deployment." If those facts are true, restoring them is the cheapest narrative win available anywhere in the portfolio.

### Tone diagnosis by case (delta only)

| Case | What changed | Still to rebalance |
|---|---|---|
| Price | Unchanged (reference story) | The three-decision middle rhythm (C-PA-01) |
| Classroom | Unchanged in prose; API demo improved | Nothing major |
| Green Loom | Full restructure | Restore the over-claim hook; fix the cautious close; resolve the TODO facts |
| Shapes | Full restructure; caveats consolidated | The instruments act is still the specialist gauntlet |
| Many Hats | Evidence moved to the front | Ending still frames adoption as open, but less apologetically than before |
| Indeed | Workaround moved to the front | The ranking "aside" still interrupts, though it is now correctly a sidebar |
| Curbside | Unchanged | Outcome still after the app-download critique (C-CP-01) |
| A-to-Z | Tone demo re-authored as excerpts | Policy emphasis not yet elevated (C-AZ-01) |
| UX MEOW | Prompt scene re-authored as editorial | People-over-product now correctly matched to the work |
| Orbit | Added "Midnight is local" and "A card, not a profile" | Feature-tour middle and limitation close remain |

---

## 4. Slideshow Comparison

## Complete demonstration inventory (current decks)

| Project · slides · path | Visual approach | Interaction pattern | Narrative purpose | Strongest moment | Weakest moment | Still similar to other demos | Distinctive qualities to preserve | Recommended improvement |
|---|---|---|---|---|---|---|---|---|
| **Price Adjustments** · 12 · `/work/slides/price-adjustments.html` | Store illustration, step flows, option mockups, orange retail UI, rollout chart | Item menu → anchored form → approval → reversible markdown | Field-observed workaround becomes a rule-aware flow | "I argued for a modal. The stores proved me wrong." followed by four patterns | The middle decision sequence still reads as a feature tour | Same left/right decision grammar as most decks | Receipt/store imagery, failed modal, live prototype | Keep intact; make one decision a close-up and merge two secondary decisions (C-PA-01) |
| **Green Loom** · 10 · `/work/slides/green-loom.html` | Real product crops (`ui-crop`), object/rule diagrams, closure reaching four surfaces | Domain model → lab gate → listing → closure → checkout mirror → order board | Regulation becomes product behavior | "One rule, four experiences" (closure in the shopper's, checkout's, staff's, dispatch's words) | The over-claim hook is absent; the close is still cautious | Has now *left* the stamped-card grammar | Real-screen crop device, "one order through five scenes," object-first framing | Restore the over-claim inciting line in the rules chapter; end on the running stores (C-GL-02) |
| **Shapes** · 11 · `/work/slides/shapes.html` | Dark/light research UI, terminal receipt, diagram of "what exists / matters / expresses" | Object → multiple expressions; one review judgment at a time | Argue that meaning must be a first-class material when designing with AI | "Change the servings once. Every view follows." and the verbatim Color Lab receipt | The instruments act presumes research vocabulary | Now the least formulaic deck (no shared title/close/options) | "Two rooms" hook, verbatim receipt, four specimens, "working foundations · direction not yet built" | Keep; the remaining work is on the *case page* length, not the deck |
| **Classroom Assignments** · 11 · `/work/slides/classroom-assignments.html` | Teacher storyboard, exit diagram, urgency lists, API diff | Expand assignment; sort named students; API diff → traced student | Counts were insufficient; a shared model enabled action | "A count told teachers how many. Not who." and the API→Aisha Patel trace | The API scene is now clear, but the storyboard still reads as a diagram | Blue-white product cards resemble Indeed | Teacher question, named students, before/after | Mostly resolved; consider the `ui-crop` device if a real capture exists |
| **Many Hats** · 11 · `/work/slides/many-hats.html` | Character illustration, roster, layered architecture, critic/approval cards | Proposal → objection → retained cut → human approval | Accountable multi-agent work | Library Holds now opens the proof (slide 2) | The roster still crowds at mobile | Pale cards and approval rows resemble enterprise UI | Hats, independent critic, explicit human gate | Resolved (C-MH-01); verify the roster's mobile legibility survived the reorder |
| **Indeed Job Refresh** · 9 · `/work/slides/indeed-job-refresh.html` | Real Indeed captures, storyboard, blue workflow diagrams | Duplicate → update → refresh → trial | A side finding becomes a shipped behavior change | The workaround now opens the deck | The ranking "aside" still inserts a non-Job-Refresh beat | Cards resemble Classroom/Green Loom | Accidental discovery, real shipped capture, ethical pause | Resolved (C-IN-01/02); consider a real-capture crop for the update screen |
| **Curbside Pickup** · 9 · `/work/slides/curbside-pickup.html` | Customer/store illustration, orange email artifact, service diagram, notification panel | ETA choice → one method → check-in feedback | A communication gap creates physical store work | "The wait was short. The uncertainty was not." | Final slide still lets the app-download critique end the story | Shares Home Depot orange with Price but a service lens | Physical threshold, email artifact, two-sided pair | Land the outcome before the metric critique (C-CP-01) |
| **A-to-Z First Claim** · 8 · `/work/slides/a-to-z-first-claim.html` | Seller illustration, claim flow, proposal memo, threshold, annotated excerpts | Warning → guidance; threshold coverage; prevention | An email problem expands into a policy proposal | The re-authored tone excerpts ("Before · warning" / "After · guidance", "No next step") | Policy memo competes with generic claim-flow cards | Email/status panels resemble others | Policy scope, cost lever, seller consequence | Elevate the memo and threshold to a full editorial spread (C-AZ-01) |
| **UX MEOW / Leadership** · 9 · `/work/slides/home-depot-design-leadership.html` | Cohort diagrams, cat mark, editorial mentor before/after, orange accents | Prompt question replacement; learning gates; returning-mentor handoff | Leadership practice scales through a program | "Mentors ask first" as editorial (not product UI) | The board reconstructions are still diagrams rather than people | Now correctly *less* product-like | Cat, cohorts, cadence, shared credit | Resolved (C-HL-01); keep the editorial treatment as the standard |
| **Orbit** · 12 · `/work/slides/orbit.html` | Cyan-violet-coral field, phone UI, clocks, codenames, voice cards | Invitation, five-person capacity, end-chat, midnight reset (separate slides) | Product thesis expressed as rules and voice | "Midnight is local" (new) and the voice guide | Four consecutive rule-screen slides; limitation close | Still the standard title/options/dark-close skeleton | Color, voice, clocks, codenames | Choreograph rules 1–4 as one day; close on the frontier the beta created (C-OR-01/02) |

### Repeated treatments, after this build

The dominant repeated technique in round 1 was *centered interface evidence at medium distance*. This build did not remove that for the eight non-rewritten decks, but it introduced the two camera modes the collection was missing, and they should now be treated as available tools rather than one-off experiments:

1. **Forensic close-up** — Green Loom's `ui-crop` real-screen crops. Currently used only in Green Loom. This is the single most transferable craft decision in the revision and should be applied wherever a real capture exists (Indeed's update screen, Classroom, Curbside's email).
2. **Editorial evidence spread** — A-to-Z's annotated excerpts and UX MEOW's before/after. Proves that copy and behavior can be the image rather than a card that contains it.

The remaining middle-distance cards are acceptable where the *decided moment* is a small interface change (Classroom's API, Many Hats' approval). They are not acceptable where the meaningful event is a conversation, a policy, or a physical handoff.

---

## 5. Case-by-Case Critique

Only the cases that materially changed are given full re-treatment. Cases unchanged from round 1 (Price, Curbside, Classroom prose, A-to-Z prose) keep their round-1 story diagnosis and are listed with a single delta note.

### Green Loom

| Story element | Assessment |
|---|---|
| Hook | "How hard could it be to open a store?" — clear but not memorable. |
| Journey | Rabbit hole → "what exactly is a product?" → rules below the interface → modular seams → "same thing, different needs" → one order through five scenes. |
| Turning point | The closure reaching four surfaces "in its own words." |
| Demonstration | Real-screen crops + object diagrams + the five-scene order walkthrough. |
| Takeaway | Aaron models and builds an end-to-end regulated operation, with the model leading the screens. |
| Personality | Co-founding and the explicit honesty about what is "not connected yet" — but the voice moment is now gone. |

**What the rewrite got right:** the product-anatomy chapter ("a product, a variant, a listing, an inventory record, a batch") does the strongest job in the entire portfolio of making an abstract model legible, and the "Menu Item → Listing" name decision shows design thinking as a recorded, tested change. The "one rule, four experiences" closure scene is the best single new demonstration in the revision.

**What the rewrite lost:** the over-claim tension and the truth audit. These were the parts round 1 asked to *foreground*, and they were deleted instead. Restore one inciting line, not the old structure.

**The close:** the "What is built · what is next" section is honest and well-organized, but its final beat — "one operator … test with other retailers" — is the same caution round 1 flagged, now inconsistent with the homepage's corrected confidence.

### Shapes

| Story element | Assessment |
|---|---|
| Hook | "Designing with AI feels like working with someone in another room." |
| Journey | Two rooms → design is messy → missing materials → instruments → three foundations → one object many expressions → four specimens → AP-1 → the canvas. |
| Turning point | The instruments "gave precise answers one question at a time" but "having design tools isn't the same as being a designer." |
| Demonstration | One object → multiple expressions; the verbatim Color Lab receipt; the review as one judgment at a time. |
| Takeaway | Aaron directs a research program and design infrastructure with unusually explicit evidence standards — and keeps the failures. |
| Personality | "Sometimes we start with a button. Sometimes with a business rule." |

The Act I/II/III restructure is the portfolio's clearest demonstration that a domain-heavy case can be made legible without deleting rigor. The consolidated "What is established · what is next" section is the model for how the other cases should handle caveats: once, beside the claim, with the negative results named plainly.

The residual problem is *density, not clarity*. The instruments act still expects the reader to follow "pre-registered," "binding surface," "adoption failure," and the motion probe's qualitative result. For a general Staff/Principal product-design role, the instruments chapter is the price of admission to the stronger "one object, many expressions" and "AP-1" material. Consider a single-sentence vernacular gloss at the top of each instrument finding — "what this means in one line" — so the rigor reads as rigor rather than jargon.

### Indeed Job Refresh

The round-1 reorder was done and it works: the workaround opens the deck, and the monetization lens is compressed to one slide. The remaining item is the ranking "aside," which is valuable judgment but interrupts the Job Refresh spine; it is better as a long-case sidebar and, in the deck, should be no more than a one-line interlude. The `in-update` screen is the natural place to apply the `ui-crop` real-capture treatment if a cleared capture exists.

### Many Hats

The evidence-first reorder is correct and the cropped critic scene is materially clearer. The roster is still the most fragile mobile element in the collection — thirteen roles in a dense grid — and it should be re-verified at 390 px after the reorder (the case page no longer overflows, but the deck's roster density predates the fix). The ending is now less apologetic but still frames adoption as the question rather than the frontier; that is acceptable if Many Hats is genuinely a personal operating system, and should be stated as such rather than implied.

### Orbit

Orbit is the clearest case of "identity strong, structure weak." It kept its color, voice, codenames, and now added the genuinely good "Midnight is local" turning point and "A card, not a profile" distillation. But the four rule screens are still four separate "On screen" slides, so the product's most distinctive idea — a single finite day — is presented as a list rather than lived. Choreograph invitation → capacity → chat → midnight as one sequence with one persistent clock. And replace the "fewer than 1,000 people, then ended" close with the frontier the beta established plus the specific behavior the next test must answer.

### Unchanged cases (delta only)

- **Price** — still the reference story. The three-decision middle (C-PA-01) remains open.
- **Curbside** — the app-download critique still ends the story (C-CP-01).
- **Classroom** — prose unchanged; the API demo fix was the main item and is done.
- **A-to-Z** — the tone demo is fixed; the policy emphasis (C-AZ-01) and the anti-tension "nobody argued against it" (C-AZ-02) remain.

---

## 6. Scene-by-Scene Recommendations

Round-1 scene recommendations S-MH-10, S-SH-10, S-HL-09, S-AZ-07, S-CA-09 are **resolved** in this build (verified against the demo source diffs). Only new or un-resolved scene work is listed.

### New scene recommendations

| ID | Scene | Intent vs perception | Recommended change |
|---|---|---|---|
| ~~S2-MH-05~~ | Many Hats · roster, `ul.roster` on the long-form case page | **Retracted in §12 after visual inspection at 390 px.** The roster renders as a clean two-column grid of large (56 px) illustrated avatars with comfortably sized name/role labels; nothing drops below a readable floor. This was a code-inference risk that the rendered page does not show. |
| S2-OR-rule | Orbit · four rule slides | Intent: four constraints shape the product; perception: a feature tour with a different screen each time. | Merge into one "day in Orbit" sequence with a persistent clock: invite → full orbit → chat ends → midnight reset. |
| S2-IN-11 | Indeed · `in-update` screen | Intent: the refreshed post; perception: another blue card at medium distance. | Apply the `ui-crop` real-capture crop if a cleared capture exists; otherwise keep but tighten to the single changed field. |

### Choreography specification — Orbit "one day"

- **Initial composition:** full-bleed color field with the clock visible at top right, reading a local time.
- **Attention sequence:** invitation message → five slots filling → a chat opening and ending → the clock reaching midnight.
- **Action:** no decorative cursor; the day advances on its own, each rule arriving as an event the viewer already expected.
- **Interface response:** slots fill one at a time; the "full" state dims the invite control; chat-end shows the sentence "either person can end a chat."
- **Key reveal:** midnight — the profile disappears and the cycle is shared and legible ("Midnight is local").
- **Timing:** invite by 1.2s, full by 2.5s, chat-end by 3.5s, reset by 5.0s; hold the reset for 1.8s.
- **Resolution:** one line of voice copy over the reset state.
- **Transition:** cut to "I wrote a voice guide before the first screen," which explains *why* the day feels the way it does.

---

## 7. Global Design Recommendations

### Recommendation register

| ID | Location | Observation | Recommendation | Rationale | Priority | Effort | Expected impact |
|---|---|---|---|---|---|---|---|
| G2-01 | Homepage tiles + cross-links | Green Loom and Shapes still carry their pre-rewrite titles and pitches. | Re-sync the two homepage tiles and the two "next case" descriptors to the new case heroes; add a one-line "after rewrite" check to the QA harness. | The site's front doors currently contradict the cases they lead to. | P0 | Small | The front doors match the rooms; no more bait-and-switch in the reading path. |
| G2-02 | Cross-page consistency | The rewrite introduced drift; there is no automated check for it. | Add a QA check that each homepage tile title and each "next case" descriptor equals the target case's `<h1>` or a reviewed alias. | Prevents this class of bug from recurring across future edits. | P2 | Small | Sustained consistency at near-zero manual cost. |
| G2-03 | Green Loom narrative | The over-claim hook was deleted, not moved. | Restore one inciting line ("the software made it easy to sell something you weren't allowed to sell") into chapter 03; keep the new structure otherwise. | Reinstalls the memorable tension that made the case particular. | P1 | Small | Green Loom regains its voice without losing clarity. |
| G2-04 | Ending modes | Several decks still resolve on a limitation. | Assign each deck a result / reflection / frontier ending; allow the dark close only when emotional punctuation earns it. | The limitation-ending is now the largest remaining tone pattern. | P1 | Medium | Distinct, confident resolutions per project. |
| G2-05 | `ui-crop` device | The real-screen crop exists only in Green Loom. | Formalize it as a shared component and apply where a real capture exists (Indeed update, Curbside email, Classroom if available). | It is the most transferable craft decision in the revision and directly attacks the "same camera" problem. | P1 | Medium | More projects reveal real evidence at close range. |
| G2-06 | System policy | Two decks escaped the shared grammar; eight did not. | Decide explicitly which decks stay on the standard system and which earn bespoke composition, and document that decision. | Turns an accidental intermediate state into an intentional design language. | P2 | Small | Coherent variation instead of an uneven seam. |
| G2-07 | Shipped-artifact hygiene | A `<!-- TODO -->` about unconfirmed facts sits in a live page. | Resolve the facts (Atlanta, "demoed to other operators," "public beta scheduled") or remove the comment, and add a grep for TODO/FIXME to the QA pass. | Internal decision notes should not ship, and the missing facts are a lost narrative asset. | P2 | Small | Cleaner artifact; possibly restores two forward-looking specifics. |

---

## 8. Adversarial Panel Findings

### Independent reviews (delta from round 1)

- **Creative Director:** The two escapes — Green Loom and Shapes — are the most important thing to happen to this portfolio, because they prove the system can yield without collapsing. The remaining risk is that the escapes are unevenly applied, so the site now has two art-directed cases and eight system cases. Either finish the policy or document why some cases stay standard.
- **Editorial Designer:** The re-authored demos (annotated excerpts, before/after, one-judgment-at-a-time) are exactly the right direction — copy and behavior as image. The unfinished work is at the *system* level: the homepage tiles and cross-links are now the weakest typographic/editorial objects because they contradict the pages they announce.
- **Hiring Manager:** Indeed and Many Hats now make their strongest evidence land first, which is the single biggest improvement for a skimming reader. Green Loom's product-anatomy chapter is the clearest senior-level signal anywhere in the portfolio. The concern is that Green Loom and Shapes read clear but Green Loom reads *less specific*, and Shapes still asks a generalist to climb through research vocabulary.
- **Narrative Editor:** The restructures fixed pacing but introduced a casualty: Green Loom lost its inciting line. This is the pattern to guard against going forward — a structural pass that improves order at the cost of voice. Endings remain the unresolved theme: Orbit and Green Loom still settle on caution.
- **Interaction & Motion Designer:** Cause-and-effect is now the house quality of the best demos. Orbit is the outlier — its interaction is still four static screen reveals, which is the exact anti-pattern the rest of the build just eliminated.

### Debate and rulings

| Question | Disagreement | Ruling |
|---|---|---|
| Should stale descriptors count as a P0? | Hiring Manager: yes — a visitor is literally sold the wrong product. Narrative Editor: minor copy. | P0. It is the highest-impact change for the lowest effort, and it is a *correctness* bug, not a style one. |
| Was removing Green Loom's truth-audit the right call? | Creative Director: the new "rules below the interface" is a worthy replacement. Narrative Editor: the over-claim tension was the story. | Keep the new structure, restore one inciting line. Do not revert the restructure. |
| Should the eight standard decks also escape the shared grammar? | Creative Director: pushed for more variation. Editorial Designer: warned against ten bespoke systems. | Escape only where evidence demands it (Indeed, A-to-Z, Curbside candidates). Keep Classroom and Many Hats standard for scannability. |
| Is Orbit's feature-tour middle worth fixing now? | Interaction Designer: yes, it's the last structural flaw. Hiring Manager: lower priority than endings and the descriptors. | Fix the Orbit day-sequence after the P0/P1 determiners; it is self-contained and doesn't gate anything else. |
| Should the shapes instruments act be shortened? | Hiring Manager: yes for a general role, no for AI/design-infrastructure. Narrative Editor: keep, but gloss. | Keep the rigor; add one-line vernacular glosses per finding. Do not cut. |

### Preserve (unchanged from round 1, confirmed intact)

- Price's failed modal and live prototype.
- Classroom's "count vs who" and the API→student trace.
- Curbside's two-sided wait and email artifact.
- A-to-Z's combined-effects caveat.
- UX MEOW's shared credit, cat mark, and hiring outcome.
- Orbit's voice guide, color system, codenames, and the midnight rule.
- **New this round:** Green Loom's product-anatomy chapter, the "one rule, four experiences" closure scene, and the `ui-crop` device; Shapes' "two rooms" hook, verbatim Color Lab receipt, and consolidated "established / next" boundary.

---

## 9. Prioritized Refactor Roadmap

Effort: **Small** = focused copy/layout; **Medium** = deck or scene re-edit; **Large** = case re-argument or new evidence.

| Order | IDs | Deliverable | Dependencies | Approx. effort | Why now |
|---|---|---|---|---|---|
| 1 | G2-01, G2-02 | Re-sync all Green Loom + Shapes descriptors and add a consistency QA check | None | Small | Front doors must match the rooms; purely correctness. |
| 2 | G2-03, G2-07 | Restore one Green Loom inciting line; resolve the TODO facts | Confirming the removed facts are true | Small | Cheapest narrative win; restores voice and possibly two forward specifics. |
| 3 | G2-04, C-GL-02, C-OR-02 | Assign ending modes; fix Green Loom and Orbit closes | None | Small–Medium | Removes the last dominant tone pattern. |
| 4 | G2-05, S2-IN-11 | Formalize `ui-crop`; apply to Indeed/Curbside where captures exist | Cleared captures | Medium | Directly attacks the "same camera" repetition. |
| 5 | S2-OR-rule, C-OR-01 | Orbit one-day sequence | None | Medium | Self-contained; finishes the structural pass. |
| 6 | G2-06 | Document the standard-vs-bespoke deck policy | Orbital/editorial decision | Small | Turns the intermediate seam into intent. |
| 7 | C-PA-01, C-CP-01, C-AZ-01/02 | Price/Curbside/A-to-Z leftover narrative edits | None | Small–Medium | Polish the cases the rewrites bypassed. |
| 8 | ~~S2-MH-05~~ | Retracted — see §12, roster already legible at 390 px | — | — | No action needed. |

---

## 10. Elements to Preserve

- **Narrative:** Price's self-correcting arc; Indeed's accidental-finding-as-opening; Many Hats' evidence-first proof; Shapes' Act structure and single "established / next" boundary; the honesty of "not connected yet" and the named negative results.
- **Demonstration:** Price's live prototype; Classroom's API→student trace; Many Hats' cropped critic scene; the re-authored A-to-Z and UX MEOW editorial treatments; Shapes' one-judgment-at-a-time review and verbatim receipt; Green Loom's closure "one rule, four experiences" and the `ui-crop` real-screen crops.
- **Shared system:** deck chrome, keyboard/focus, reduced-motion posters, dedicated 16:9/9:16 stages, the ResizeObserver re-land, and the now-correct mobile stage fit.
- **Do not re-introduce:** company-color washes, browser/device chrome, decorative cursors that don't cause a change, fake product UI standing in for people/programs, and limitation-endings by default.

---

## 11. Open Questions

1. **Green Loom facts:** Are "Atlanta," "demoed to other operators," and "public beta scheduled" confirmed? If yes, restore the two forward-looking ones; the page currently understates its own traction.
2. **Many Hats end-state:** Is external adoption a goal, or is it intentionally a personal operating system? The answer determines whether the close should read "frontier" or "reflection."
3. **Orbit beta evidence:** Are any anonymized beta-feedback themes reportable without over-claiming a small sample? They would strengthen a frontier ending.
4. **Indeed and Curbside captures:** Are cleared real captures available for the update screen and the email, to extend the `ui-crop` device?
5. **Shapes audience:** Is the primary reader a general Staff/Principal product designer or an AI/design-infrastructure specialist? The instruments act's jargon tolerance depends on this.
6. **Deck policy:** Which of the eight standard decks should also escape the shared grammar, and which stay for scannability? The panel leans: Indeed, A-to-Z, Curbside escape; Classroom and Many Hats stay.

## Inspection limits (round 2)

- Every homepage-linked case and slideshow was opened at desktop and 390 px; no page failed to load or mount its demos, and no console errors were observed on the sampled pages.
- The reviewing model cannot read images, so settled-frame pixel judgments (color, spacing, and the *feel* of motion) were inferred from choreography scripts and CSS rather than observed. Claims about motion are labeled and kept conservative.
- The resume, writing page, utility pages, external links, and live production products were not re-critiqued this round.
- Uncommitted state means the "latest version" reviewed here may differ from the last commit; findings are against the working tree at review time.

---

## 12. Visual Review Addendum (Round 3 -- rendered pixel inspection)

This addendum was produced under a vision-capable model, after round 2 was written under a text-only model that explicitly could not read images (see the retracted finding at S2-MH-05 above for a concrete case of what that limitation cost). The method, findings, corrections, and new recommendation register below are additive: round 2's text-grounded findings stand except where corrected here by name.

### Method

A headless Chrome session loaded the same live dev-server.js build at 127.0.0.1:4173. Full-page screenshots were captured at 1440 px (and 390 px for two targeted checks) while scrolling each page in increments, and selected demo stages were scrolled into view and held for 1.5-4 seconds to capture both mid-animation and settled frames. Inspected in full or in substantial part: the homepage (every scroll position, including all ten project tiles and the "More work" list), Green Loom's entire case page, Shapes' case page through Act III, Orbit's entire case page (hero through close), Many Hats' hero and decision grid plus the full 13-person roster at 390 px, and the hero sections of Price, Curbside, A-to-Z, and Indeed. The Orbit slideshow was navigated by keyboard from slide 1 to slide 14 (its last).

Not inspected at pixel level in this pass: Classroom, UX MEOW, and the remainder of Indeed, A-to-Z, and Curbside beyond their hero sections; the Price, Green Loom, Shapes, Classroom, Many Hats, A-to-Z, Indeed, Curbside, and UX MEOW slideshows beyond the one frame of Orbit's; and any slideshow played at full, real-time speed rather than navigated by discrete keypresses. These remain open for a further visual pass and are not claimed as verified below.

### What round 2 got right without seeing pixels

The text-only round correctly predicted, and this pass visually confirms:

- The stale Green Loom and Shapes homepage tiles and cross-links (G2-01). Screenshots show the Green Loom tile reading "One system to run a regulated hemp store" and the Shapes tile reading "One design system, from business and user objectives to delivered code," both directly beneath or beside demo tiles for the current Green Loom and Shapes cases. The Green Loom case page's own "Next case" banner reproduces the stale Shapes line in large dark-card type -- the single most visually obvious instance of the drift, now screenshot-confirmed rather than grep-confirmed.
- The repeated pale-card, medium-distance visual grammar across Classroom, Green Loom's AI-draft tile, and Shapes' homepage demo tile. Scrolling the homepage top to bottom, three consecutive project tiles (Green Loom's "Add with AI" panel, Shapes' object-attribute explorer, Classroom's assignment list) use near-identical framing: a pale rounded card, small sans type, a settings-panel composition. Seen in sequence on one scroll, they are genuinely easy to mistake for screens from the same product -- the clearest first-hand confirmation of round 2's "same camera" critique.
- Orbit's four-rule-screen feature tour (C-OR-01). The section "Each rule has a place on the screen" renders exactly as the source suggested: four independently framed, differently colored tiles in a bento-style grid, each internally polished (a convincing countdown-timer flip digit, a warm "red moose" invite card with a genuine personality line, "loves to cook and do yoga") but visually parallel rather than sequential. The individual craft is higher than text inference alone would suggest; the structural critique still holds.

### Corrections to round 2

**Retracted -- C-PA-01, C-CP-01, C-AZ-02 (already resolved in the checked-out build).** Direct source inspection (not just rendering) shows three round-2 "not yet addressed" items are in fact already done: Price's deck slide `#language` already combines "Use their word" and "Make every markdown reversible" into one paired-beat slide with a connecting arrow, exactly as C-PA-01 asked; Curbside's case page and deck already state the positive pilot results before the app-download caveat, with the caveat isolated in its own "Looking back" reflection block, matching C-CP-01; and A-to-Z's case page and deck no longer contain "Nobody argued against it" anywhere -- both now lead with "The main concern was fraud and abuse," matching C-AZ-02. Round 2's registers (the Price/Curbside/A-to-Z rows in §4/§5, and roadmap order 7) were written against a reading that missed this; no further action is needed on these three.

**Retracted -- S2-MH-05 (Many Hats roster legibility at 390 px).** Round 2 inferred mobile crowding risk from "thirteen roles in a dense grid" in the source. The rendered page at 390 px shows a clean two-column grid of 56 px illustrated avatars (each wearing a distinct, characterful hat -- beret, hard hat, goggles, bandana) with name labels at a comfortable size and role labels legibly smaller beneath them; the thirteenth entry (Allie) centers alone on its own row with no awkward wrap. This is one of the more charming illustrated moments in the portfolio, not a legibility risk. No action item remains.

**Sharpened -- C-OR-02 (Orbit's ending).** Round 2 treated Orbit's ending as a single unresolved problem: "still closes on 'fewer than 1,000 people... then ended.'" Visual inspection shows the picture is split by surface:

- The slideshow's final slide (14/14) already uses almost exactly the ending structure round 2 recommended: a labeled "WHAT THE NEXT TEST NEEDS TO ANSWER" eyebrow over "One city showed Orbit could run. The next test is whether people with a full orbit still invite, and whether they come back after the reset." That is a result stated first, followed by a specific, answerable frontier question -- the deck's close is already fixed.
- The long-form case page, by contrast, ends its prose mid-register: "...It didn't show whether the five-person limit and the daily reset make dating better," followed by two short paragraphs on the Next.js/Supabase rewrite, trailing off on the plain sentence "It hasn't launched." There is no dark card, no typographic emphasis, no frontier question -- just a quiet stop on absence.

The fix is therefore narrower and cheaper than C-OR-02 implied: port the slideshow's already-good closing beat back into the case page's final paragraph, rather than inventing a new ending from scratch.

### New finding -- the limitation is stated three times before the Orbit story starts

Round 2 discussed Orbit's ending as the site of the limitation problem. Visual inspection surfaces an earlier and more visible instance that round 2's text-only read did not catch, because it is a framing device, not a sentence: Orbit's case-page eyebrow reads "ORBIT - SIDE PROJECT - PUBLIC BETA ENDED," the snapshot panel's "Status" field reads "The beta has ended. No public launch," and the slideshow's own slide 1 repeats the identical eyebrow. A visitor encounters "the beta ended" as the third credential on the page, again in the fact panel, and again on the first slide of the deck -- three times before any product idea, screen, or voice line has been introduced. This compounds with, rather than duplicates, the ending problem: the project is bracketed by absence on both sides.

### New finding -- a placeholder image reads as a broken asset in Green Loom

Green Loom's "product anatomy" figure and its "one order, five scenes" walkthrough both render the sample product "Coastal Haze" with a plain green-gradient circle where a product photo belongs, rather than any photographic or illustrated image. Next to the same page's otherwise highly convincing real-screen crops (the dispatch board, the products table, the unfinished-checkouts list), this reads less like deliberate "this is sample data" styling and more like a missing or broken image -- it is the one moment on the page where the "real product" illusion breaks, and it happens twice.

### New finding -- a demo entrance animation has a visible 6-7 second empty-to-full arc

Green Loom's "expanding problem" diagram (gl-map, the radial node map under "How hard could it be to open a store?") is, once settled, one of the strongest pieces of information design in the portfolio: eleven labeled nodes radiate from "I want to open a store" into "OPENING" and "OPERATING" columns, with two dotted arcs showing cross-connections (Licensing to Reporting, Regulations to Age verification). But the entrance is slow enough to catch mid-animation on an ordinary scroll: at first view only the root label is visible; several seconds later roughly half the nodes have resolved; full resolution took close to 6-7 seconds of continuous dwell time in this test. A viewer who scrolls at a normal reading pace is likely to pass this diagram while it still looks sparse or incomplete, which risks reading as a loading failure rather than a deliberate reveal.

### New finding -- a demo button label is briefly illegible mid-interaction

Green Loom's regulatory-closure demo (gl-closure) was caught, in one captured frame, with its confirm button showing only "...sed" -- the word "Closed" partially obscured by a semi-transparent cursor click-ripple overlapping the text at the exact moment of the simulated click. This is a genuine transient legibility gap in an otherwise well-built scene (the four-surface "one rule, four experiences" payoff that follows is clean and effective); it is the kind of frame a real user's eye could land on if they pause a scroll at the wrong instant.

### Positive findings not previously documented with this specificity

- **Shapes has no hero image at all**, unlike every other case. Immediately after the snapshot dl, the page cuts straight to the dark "Act I" card. This is consistent with round 2's observation that Shapes "escaped the shared grammar," but it is a more complete escape than the source read suggested -- even the hero-image convention that all nine other cases share is gone. The tradeoff: the homepage tile promises an app-screenshot-style visual that the case page itself never delivers in the same register.
- **Shapes' hand-drawn illustrations are a genuine, distinctive strength.** A single continuous ink-blue squiggle connects hand-labeled nodes "Question, Explore, Model, Prototype" in a loose, confident line -- the most purely editorial, least "software demo" image in the entire portfolio. The "two rooms" section's warm yellow sticky-note cards (with a sketchy dashed-outline wireframe reading "step + timer?") achieve the same effect with a completely different device. Both should be treated as a template for how Shapes-style abstraction can be made tactile without becoming another UI card.
- **The four-specimen capture ("Four products first. Then the kit.") is the strongest single piece of visual evidence of craft range anywhere in the portfolio.** Harbourlight (cool blue-gray ferry ops table), Fennel (warm cream recipe card with a bowl illustration), The Cooperage (coral-accented venue booking flow), and Backbeat (dark DAW-style beat sequencer with a colorful note grid) are four genuinely distinct, fully resolved interface styles sitting in one 2x2 grid. If a hiring manager remembers one image from the portfolio, round 3's visual pass suggests this is the strongest candidate -- stronger, as a single frame, than any individual case's hero.
- **Green Loom's three-panel object-to-registry-to-UI trace diagrams** (the YAML snippet, the registry entry, and the resulting staff inventory card, connected by curved lines highlighting the one attribute that travels through all three) are clean, code-literate, and legible without being dry. They are a strong candidate for the "forensic close-up" camera mode round 2 asked the rest of the portfolio to borrow.

### Round 3 recommendation register

| ID | Location | Observation | Recommendation | Rationale | Priority | Effort |
|---|---|---|---|---|---|---|
| V-01 | Orbit case page close | The case page's prose ending trails off on "It hasn't launched," while the slideshow's close already states a result and a frontier question. | Port the slideshow's closing beat ("One city showed Orbit could run. The next test is whether people with a full orbit still invite, and whether they come back after the reset") into the case page's final section. | The better ending already exists and is proven; this is a copy move, not a rewrite. | P0 | Small |
| V-02 | Orbit eyebrow (case page + slide 1) and snapshot "Status" field | "Public beta ended" / "no public launch" appears three times before the product itself is introduced. | Move the beta-ended fact out of the eyebrow credential line; state it once, in the snapshot panel, in neutral language (e.g. "Ran June 2025 to March 2026") without "ended" / "no public launch" doing double duty as the project's introduction. | A reader should meet the idea before the absence. | P1 | Small |
| V-03 | Green Loom product anatomy figure and "one order, five scenes" step 2 | The "Coastal Haze" product photo is a plain gradient circle, not an image, in two places. | Replace with a simple flat product illustration (consistent with the site's existing illustration style) or a captioned placeholder ("sample photo"), rather than an unlabeled color circle. | Currently reads as a broken image next to otherwise convincing real-screen crops. | P2 | Small |
| V-04 | Green Loom gl-map diagram entrance | Full resolution of the 11-node radial diagram takes 6-7 seconds; a normal scroll speed can pass it mid-build. | Either shorten the entrance to resolve within about 2 seconds, or trigger it only once fully in view with a brief pause before animating, so a passing scroll doesn't catch a sparse state. | Protects one of the portfolio's best diagrams from looking unfinished. | P2 | Small |
| V-05 | Green Loom gl-closure confirm button | A cursor click-ripple can overlap and obscure the button's text ("Closed") at the moment of the simulated click. | Offset the click-ripple effect from the button label, or sequence the label change to complete just after the ripple fades. | A legible label through the entire interaction, including the click frame itself. | P3 | Small |
| V-06 | Shapes case page hero | No hero image at all, unlike all nine other cases; the page jumps from the snapshot panel straight to the dark Act I card. | Decide deliberately whether Shapes should gain a hero visual (for consistency with the homepage tile's promise) or whether the absence is the intended, bespoke opening for this one case. Either is defensible; leaving it unexamined is not. | Currently reads as an omission rather than a choice. | P2 | Small |

### Round 3 inspection limits

- This pass used a vision-capable model; round 2's text-only model could not read images at all (confirmed via tool output noting unsupported image input), which is the direct cause of the S2-MH-05 retraction above.
- Screenshot coverage was broad but not exhaustive: see "Method" above for the explicit list of pages and slideshows not yet inspected at pixel level (notably Classroom, UX MEOW, and most slideshows beyond Orbit's).
- No slideshow was watched at real, continuous playback speed in this pass; Orbit was navigated by discrete keypresses, which can produce slightly different transient states than organic autoplay timing would.
- Color accuracy, exact contrast ratios, and sub-pixel alignment were judged by eye from compressed JPEG screenshots (quality 65-75), not measured; any claim implying a precise measurement should be re-verified with an accessibility/contrast tool rather than taken from this addendum alone.

---

## Final creative direction

This build proves the round-1 thesis: the portfolio did not need more polish, it needed more particular evidence, and the two rewrites delivered exactly that for Green Loom and Shapes, while the re-authored demos delivered it for A-to-Z, UX MEOW, Classroom and Many Hats.

The next step is the reverse of what most portfolios need next: **stop adding structure and re-attach the voice and the routing.** Re-sync the site's front doors to the new cases, put one memorable inciting line back in Green Loom, give every story an ending that is a result or a frontier rather than a caveat, and let Orbit live its single finite day. Then the shared system can do what it is for — make ten particular stories easy to navigate — instead of making them look like one story, or, now, like two stories and eight.