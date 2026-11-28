# Slideshow: Curbside pickup — outline and design notes

Deck: `/work/slides/curbside-pickup.html` (+ `curbside-pickup.css`). Source of truth: `/work/curbside-pickup.html`. System: `compositions.md`.

## 1. Intent

| | |
|---|---|
| Audience | Hiring managers and design leads skimming a portfolio |
| Mode | Reading deck, no presenter |
| Desired change | Believe Aaron finds the real problem in the field (feedback, not speed), argues a tradeoff honestly, proves it in a pilot, and is candid about what the numbers can't show |
| Central claim | Customers waited without knowing if the store knew they were there. Arrival timing in the pickup email and check-in feedback in the app, tested in a 50-store pilot, meant fewer calls to change pickup |
| Evidence | Only the case page: 50 stores, 60 days, three qualitative pilot results, the downloads caveat, the reflection |

## 2. Argument (as built: 10 slides)

| # | Job | Headline | Visual | Composition |
|---|---|---|---|---|
| 1 | Orient | Stay in the car. The store knows you’re here. | `cp-hero` (the email on a phone) | c-title |
| 2 | Problem | An uncertain customer became extra work in the store. | House cartoon: associate waiting by the car as the customer walks in | c-art (copy variant) |
| 3 | Diagnosis | The wait was short. The uncertainty was not. | Drawn two-lane diagram: customer (park → wait → go inside) over store (see arrival → prepare → move the order); arrival signal down (app · login · Wi-Fi); the confirmation back drawn, then struck out | c-wide |
| 4 | Options | Three ways to close the feedback gap. | Three option cards, stamped Dropped, Dropped, Chosen; the chosen card carries the tradeoff stated up front | c-stack |
| 5 | Decision 1 | Ask for arrival time by email. | `cp-email` (blue) | c-side |
| 6 | Decision 2 | Show one pickup method. | `cp-method` before/after (paper) | c-mirror |
| 7 | Evidence | Pickup, without the guesswork. | The real email capture, "from the only capture I still have" | c-wide |
| 8 | Decision 3 | Answer every check-in. | `cp-notify` (dark) | c-mirror |
| 9 | Outcome | Clearer expectations in a 50-store pilot. | `cp-pilot` (sand) + three results; caveats as a note | c-split |
| 10 | Close | We leaned on app downloads because they were easy to count… | Links (next: A-to-Z case page until its deck exists) | dark, c-close |

## 3. Critique passes

- **Audience.** The snapshot facts live in the title byline. The case's fourth decision ("Prove it in a pilot") is folded into the outcome, because the pilot demo is outcome evidence; a separate slide would say the same thing twice.
- **Editor.** The case's pull line is the strongest headline in the case, so it heads the diagnosis slide. The "one method" decision and the email chapter repeat the same sentence on the page. The deck says it once (decision 2) and lets the capture slide be pure evidence with its honest caption.
- **Evidence.** Results stay qualitative, as on the page: "most customers said…", "fewer… than at baseline", "shorter when the customer had given an ETA". The note keeps "The pilot combined communication and operational changes" and the downloads caveat. "A fulfillment change *could* send associates…" keeps its hedge. The diagram's store steps come from the case's own journey artifact. The arrival-signal requirements (app, login, Wi-Fi) are from the case text.
- **Design.** A visual on every slide; no two neighbours share a composition. A planned dark "tradeoff" slide was cut in the editor pass: it restated the chosen option (the repetition flagged on Price's "Use their word"), so the tradeoff now sits on the Chosen card. One dark slide, the close.

## 4. Visual notes

- The journey image (`two-sides-of-the-same-wait-v3.png`) has painted lettering, so it's redrawn as an SVG diagram (16:9: lanes left to right; 9:16: lanes as two columns running down). The confirmation arrow draws, then is struck through.
- Demo tints follow the case page: email blue, method paper, notify dark, pilot sand.
- Demo sizes: cp-hero 960×480 (compact 358×470 below 640); cp-email and cp-pilot 700×300 (held wide); cp-method and cp-notify 340×300.

## 5. QA (2026-11-28)

- `deck-qa.mjs curbside-pickup`: all 10 slides at the six sizes, no overflow, no console errors; keys, ends, hash links, full screen pass.
- Fixed in render: `.only-p` lost to `.dg { display: block }` (now `.stage .only-p`); option-card text inherited the page's 17px (now `--t-body`), which overflowed small stages; feedback-gap slide moved to c-wide to give the diagram height; portrait diagram redrawn with a wider gap so its labels clear the curves.
- Sequences checked mid-flight: the lanes build in story order and the stamps land one by one.
- The Price deck still matches its post-refactor stills (78 renders) after the shared-CSS additions.
- Not checked: Safari, Firefox, real phones, screen readers.
