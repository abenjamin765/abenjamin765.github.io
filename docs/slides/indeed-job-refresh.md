# Slideshow: Indeed · Job Refresh — outline and design notes

Deck: `/work/slides/indeed-job-refresh.html` (+ `indeed-job-refresh.css`). Source of truth: `/work/indeed-job-refresh.html`. System: `compositions.md`.

## 1. Intent

| | |
|---|---|
| Audience | Hiring managers and design leads |
| Mode | Reading deck, no presenter |
| Desired change | Believe Aaron learns from failed tests instead of hiding them, notices what users do unprompted, and turns a workaround into a product that changes behaviour rather than cleaning up after it |
| Central claim | A/B tests on the Sponsored Jobs funnel showed that friction on the free path didn’t make employers sponsor; value did (the sponsor-step redesign raised the sponsored-job rate by 15%). The same lesson turned a duplicate-and-repost workaround into Job Refresh: renew the original post with a real update |
| Evidence | Only the case page: the four areas tested, the three friction tactics that didn’t work, +15% after the sponsor-step redesign, the bias pause on applicant search, the three options, three kinds of update, six-month free trial on a segment of free posts, qualitative feedback |

## 2. Argument (14 slides)

| # | Job | Headline | Visual | Composition |
|---|---|---|---|---|
| 1 | Orient | Renew a job post without posting it twice. | `in-hero` (compact, the stale post refreshed with a pay update) | c-title |
| 2 | Context | We tested the Sponsored Jobs funnel, and many tests failed. | Four cards with drawn diagrams: the funnel UI, the value proposition, contextual entry points, freemium models (no pass/fail per card: the case doesn’t say which failed) | c-stack |
| 3 | Lesson | We couldn’t annoy employers into sponsoring a job. | The real “pressure” concept (`sponsor-step-gate`), cropped to the budget, the upsell and the sponsor-to-show-in-search notice, which is ringed | c-mirror |
| 4 | Result | The redesign showed what sponsoring gets, beside the budget. | The real comparison concept (`sponsor-step-comparison`); +15% as a stat; the case’s “one direction… placeholder content” caveat as a note | c-side |
| 5 | Honesty | Ranking candidates raised a harder question. | Flow: feature inventory → Kano look at expectations → three prototype directions → applicant search and filtering (the consequence step); note: stayed explorations, and Aaron’s own admission | c-stack |
| 6 | Finding | The workaround revealed a different product need. | The duplication storyboard, its USER/SCENARIO header cropped | c-wide |
| 7 | Turn (pause) | The duplicates were a symptom. The employer wanted the job to look current. | Statement; taking it to the product owner and lead engineer as the lede | dark |
| 8 | Options | Change the behavior before cleaning up the records. | Stamped cards: Dropped, Dropped, Chosen | c-stack |
| 9 | Decision 1 | Renew the post, skip the copy. | Before/after flow: the workaround (stale → duplicate → original left open → two active posts) vs Refresh (stale → real update → refresh the same post → one post) | c-wide |
| 10 | Decision 2 | Require a real update. | `in-update` (paper) | c-mirror |
| 11 | Decision 3 | Put the action on the post. | The shipped screen (`screen-refresh`, a capture of the real interface) | c-wide |
| 12 | Decision 4 | Trial it, then fold it in. | `in-trial` (sand) | c-side |
| 13 | Outcome | Less effort for employers, with the limits stated. | Three cards with drawn diagrams: 6 months on a segment of free posts, 3 kinds of update, 1 post per opening; “The feedback was qualitative.” | c-stack |
| 14 | Close | Employers sponsor for value, not friction. | Links | dark, c-close |

## 3. Critique passes

- **Audience.** The case opens on failure, which is rare and credible; the deck keeps that order (tests before Refresh) instead of leading with the shipped feature. The bias pause is kept as its own slide: it shows a designer who stops to ask whether to rank, which a hiring manager remembers.
- **Editor.** The “tests” chapter has three ideas (what we tested, what didn’t work, what did); each gets a slide with its own visual. The case’s “The screen” chapter is folded into Decision 3, since the shipped capture *is* the evidence for putting the action on the post; `in-message` (the demo of the same idea) stays on the case page. `in-duplicate` is replaced in the deck by the before/after flow, which carries the workaround-versus-Refresh comparison the plan asked for without showing the same 2 → 1 twice. The “seven freemium models” strategy deck is left out: it adds breadth but no step to the argument.
- **Evidence.**
  - No test ledger with results: the case lists four areas tested and three friction tactics that didn’t work, but not which tests failed or how many. The four cards carry no verdict; the three tactics are named only in the lede of slide 3.
  - +15% is stated as the case states it (“Sponsored-job rate up 15% after the sponsor-step redesign”). The comparison image is captioned as the case captions it: one direction, a concept, placeholder budgets and estimates. The deck never calls it the shipped screen.
  - The gate image is “a direction built on pressure”; the deck says pressure like this didn’t move employers, not that this screen was tested.
  - Bias: “Our product manager was the first to point out…”; “Search and filtering stayed explorations.”; the admission is quoted from the case. The other two prototype directions are not named (the case names only one).
  - Refresh outcome: qualitative only, “The feedback was qualitative” kept on the slide. Trial: “a segment of free posts”, no proportion drawn.
  - Close: “Employers sponsor for value, not friction” is the case’s own summary (its description line).
- **Design.** Two dark slides (the turn, the close). No neighbouring slides share a composition. Product colour is Indeed blue (`#2557a7`) and the demos’ consequence red (`#b3261e`) only in product context; the shared flow’s Home Depot orange is overridden for this deck.

## 4. Visual notes

- Tints follow the case page: update paper, trial sand; the hero bare.
- Sizes: in-hero 960×480 (compact 358×470 below 640, kept compact in the title column); in-trial 700×300 (held wide; compact 342×300); in-update 340×300.
- Images: the storyboard is cropped to its panels and captions (the hand-lettered USER/SCENARIO header goes, as on Classroom); the gate concept is cropped to its lower half (its painted header illustration and title go; the note names it); the comparison and the shipped capture are shown whole.

## 5. Demo changes (shared with the case page; checked there at 1440 and 390)

- `in-trial`: the card's lower 110px were empty above its bleed. It now states the trial's limit under the chips, “Free to a segment of free posts”, which rolls to “Now a Sponsored Jobs feature” at month 6 (short enough for one line in the 342px compact card).
- `in-update`: the cursor rested on the centre of “Refresh this job” for 2.8s, covering a letter; it now rests near the button’s right end.
- `in-message` (case page only): its card was 360px wide on a 340px canvas, so the copy ran into the right edge. Now 308px, with even 16px margins; every state fits.

## 6. QA (2026-11-28)

- `deck-qa.mjs indeed-job-refresh`: all 14 slides at the six sizes, no overflow, no console errors or failed requests; keys, ends, hash links, full screen pass.
- Inspected by eye: contact sheets at every size; 2× close-ups at 1440×900 and Aaron’s 1026×933; entrance frames at 150–1400ms; `in-hero`, `in-update` and `in-trial` through full loops in place on the 16:9 and 9:16 stages; the case page hero and bento after the demo changes.
- Fixed in render: the tests and outcome headlines set in four lines and collided with the cards (now headline and lede in one row, two-line headlines); id selectors written as `.stage #id` never matched (the id is on the section); the shared compare flow’s Home Depot orange replaced with Indeed blue; the gate crop counted as overflowing the stage (now `object-fit`, not a negative margin); the storyboard’s cream paper showed as an unintended box with uneven margins (now cropped symmetrically and shown as a card); on phones the tests slide overflowed (lede dropped there, compact card rows) and the compare flow lost its two columns.
- Not checked: Safari, Firefox, real phones, screen readers.
