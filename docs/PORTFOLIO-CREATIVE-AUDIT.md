# Portfolio creative direction and experience audit

November 26, 2026. This audit plans changes and implements none of them.

**Method.** I rendered every page at 1440px and 390px, captured five frames (about 1.8s apart) of all 50 vignettes, and read `index.html`, `work/*.html`, `site.css` and `stage/kit`. Four reviewers ran on different models, one per lens:

- Creative director and editorial designer
- Narrative editor
- Senior product design hiring manager
- Interaction designer

A fifth reviewer then argued against all four, checked their claims against the HTML and frames, and named any recommendation that drifts back toward the redesign that was reverted on November 26 (`c19cdc4`). This document is the result after that argument.

**Labels.** **Verified** means seen in a screenshot, frame or source line. **Proposal** means a recommendation. **Ask Aaron** means it depends on a fact that isn't on the site, and nothing in that group gets written into the site on a guess.

---

## 1. Executive summary

**The boldest recommendation is not to redesign.** The portfolio already has a distinct direction: plain, specific copy; live, faux-product vignettes that show real behaviour; an outlined cartoon set with a personal mascot; and case studies that name the options that lost. That combination is rare. It reads as someone who has shipped hard things and can explain them. The reverted redesign showed what happens when you trade those for abstraction: illustrated thumbnails, slogans and "evidence" labels. It got more generic and less credible at the same time.

What holds the portfolio back is smaller and more fixable. Five problems:

1. **The signature asset is weakest where it's seen most.** On a phone, the first home-page vignette shows as an empty grey box with a card cut off at the bottom. That happens because every mobile card crops its vignette to the header. On desktop, the first vignette rests on a frame that is about 77% empty, and no vignette is visible in the first viewport at 1440×900.
2. **A few numbers overclaim, and one overclaim makes a reader doubt every other number.**
   - The Green Loom card's "60% fewer usability issues" is a vision-model probe score.
   - Shapes' "2 minutes, down from 11" comes from six people.
   - The Many Hats numbers have no denominator.
   - The Price figure captioned "Early explorations of the four patterns" is an illustrated composite with a poster headline baked in.
3. **Nine pages share one skeleton and three verbal tics.** The tics: a "wasn't X, it was Y" pull line on seven of nine pages, "Three ways to…" headings on six, and a maxim ending on all nine. A hiring manager opens two or three cases, so the skeleton itself is fine. It reassures: role, options, decisions and numbers are always in the same place. The tics are what make the pages sound alike, and they're cheap to fix.
4. **The best stories are buried.** Each case already contains a better opening than its hero dek, usually in paragraph three:
   - Green Loom's own audit: "'COA verified' meant four numbers had been typed."
   - MEOW's "Let us know if you need help."
   - Classroom's "The team, me included, expected that to be enough."

   On Price, Green Loom and Shapes, the hero dek repeats the home card almost word for word.
5. **Personality is present but parked.** The 404 page ("No receipt either."), the thirteen hats, the cat in the Home Depot cap and the espresso portrait are the warmest things on the site. Most visitors won't reach any of them. The places they would reach (the hero and case openings) are the most careful and least personal.

**Plan in one line:** fix the mobile and rest states of the vignettes, make every number say who measured it, open each case on the scene it already contains, and give personality a few earned places. Everything else is P2 or lower.

---

## 2. First-impression assessment

### First 30 seconds (verified)

**Desktop, 1440×900** (`docs/audit/desktop-first-viewport.png`). The first screen holds:

- The wordmark and nav.
- A 92px H1, "I make complicated products *easier to use* and easier to build."
- A five-line lede, then "Currently open to Staff and Principal IC roles" with the email.
- The logo strip: Renaissance, Indeed, Redfin, Home Depot, Snap! Raise, Amazon, HP, AT&T, Pyramid.

"Selected work" starts around y=1190 and the first vignette around y=1345.

What a hiring manager concludes: senior, calm, real employers. The H1 is clean but is the sentence many Staff designers would write. The one thing that sets this site apart, the vignettes, isn't on screen. **I learn what he says before I see what he makes.**

**Mobile, 390px** (`docs/audit/mobile-first-card.png`). The H1 and lede, the logo strip cut mid-word ("Redf"), then the first vignette: a grey rectangle with "SKU 1006 217 524" peeking from the bottom edge. It reads as "still loading" or "broken". The header also drops "About" (`hide-sm`).

### First two minutes

A hiring manager clicks Price Adjustments first: lead position, a concrete problem ("printing receipts and rebuilding orders in a second app"), and a number worth repeating (32%, 2,300 stores). Classroom comes second, because "I pushed back on the MVP" is the influence signal a Staff hire is judged on.

They skim past Green Loom (unknown company, "launching soon") and the two side projects. They skim the tag pills ("Influence", "Trust", "Systems thinking") and never reach More work. That means they never see Curbside's "fewer than 10% called to change pickup method, down from about 30%", the best-baselined number on the site. They also miss MEOW's "6 → 16 project teams", the leadership evidence a Principal-track reader wants.

Once a vignette is in view, they stop scrolling. The markdown fly-out and the grouped assignment list look like the real product, move with purpose, and are unlike any template.

### Deep read

**Price Adjustments** is the best page. Role, team, timeline and outcome sit above the fold. It covers 12-store research, a real constraint list, four patterns with the reason each one lost, and an interactive prototype.

Interview pokes it invites:
- "32% faster than the receipt workaround": measured how, across how many sessions?
- "18% less unexplained shrink in pilot stores" is the most valuable number on the page and the least sourced.
- How was the research split between Aaron and the field research partner?

These are good pokes. They lead to conversations, not doubts.

**Green Loom** is the riskiest page. The writing in "The interface may only say what's true" is the most honest on the site. But the home card's number is a model score, the status is "launching soon", and the Process section ("139 commits", "326 commits", "40-task plan") reads like a build log.

### Claims vs. what the site demonstrates

| Claim | Demonstrated? |
|---|---|
| "I make complicated products easier to use" | **Yes.** The 7 steps / 2 apps → 3 steps / 1 app strip, the vignettes and the prototype. |
| "Stay with engineering until it ships" | **Yes** on Classroom ("Change the API, not just the screen") and Price. Not applicable to Green Loom, Shapes or Many Hats. |
| "Staff product designer", "15 years" | **Partly.** "Staff" appears only on the Home Depot pages, there is no timeline anywhere, and the current Renaissance title isn't stated. |
| "AI-assisted work that stays accountable to a person" | **Asserted** in the hero, the About principles and two cases. Demonstrated by Green Loom's review gates and the Library Holds example only. |
| "Five projects, each with… what changed" | The structure, yes. "What changed" is thin for the three projects with no external users yet. |

**What the site shows without saying it:** he goes to the stores; he writes down the options he rejected; he changes data models, not just screens; he's funny when he isn't trying (404, the hats, the cat). These should get more room. The places where the site says it instead (About principles, "Frame before you draw") are the weakest part of the first impression.

---

## 3. Creative direction recommendations

**Keep the direction. Sharpen its execution.** Four principles for every change below:

1. **Product behaviour is the imagery.** Vignettes carry the visual story. Illustrations carry personality. Nothing else needs to be added. No new illustration style, mockup photography, gradients or "evidence" chrome.
2. **Plain sentences that name a thing someone did or saw.** The house voice is "Associates were printing receipts and rebuilding orders in a second app to apply one markdown." Rewrites move these sentences or cut around them. They don't paraphrase them into concepts.
3. **Fix the line, don't add a system.** A number that misleads gets a corrected sentence, not a new label type. One disclosure per page is enough; Price already has "Interactive reconstruction · sample data". No "Shipped result", "Built on my own" or "Reconstruction" badges.
4. **Tighter, never thinner.** Nothing that signals competence leaves a page: the role, team and timeline block, options with reasons, the numbers row, constraints, the logo strip and card detail. Cut a sentence only if it appears twice.

### Keep, don't touch

- Every `data-stage` vignette and the 6-column bento grid.
- The logo strip (`index.html:45-50`) and its pause button.
- The home case-card detail: eyebrow, problem sentence, `outcome-line`, tags.
- All nine H1s.
- The Role / Team / Timeline / Outcome block on every case.
- The "Options explored" rows with their one-line reasons.
- The Price constraints list, the 7 → 3 step strip and the markdown prototype.
- The classroom before/after comparison and the Green Loom product video.
- The cartoon set, the espresso portrait, the 404 page, the thirteen hats and the MEOW cat.
- The kit's reduced-motion posters and offscreen pausing (`stage/kit/stage.tsx`).
- These sentences, verbatim:
  - "Managers trusted associates to make the call. The software didn't." (`price-adjustments.html:68`)
  - "The team, me included, expected that to be enough." (`classroom-assignments.html:60`)
  - "The software made it easy to sell something you weren't allowed to sell." (`green-loom.html:62`)
  - "'COA verified' meant four numbers had been typed." (`green-loom.html:127`)
  - "The wait was short. The uncertainty was not." (`curbside-pickup.html:62`)
  - "The quietest teams got the least help." (`home-depot-design-leadership.html:73`)
  - "Making email pickup easier could reduce the incentive to download the app, and I said so up front." (`curbside-pickup.html:79`)
  - "In a future evaluation I would separate the effects of the notification from the effects of coverage." (`a-to-z-first-claim.html:108`)
  - "A useful design system shouldn't stop at the parts. It should explain the product they make up." (`shapes.html:62`)

---

## 4. Global visual and interaction improvements

### G-01 · Mobile vignette framing · P0 · M
- **Location:** `.case-card .media { aspect-ratio: 2/1 }` at ≤860px, and every case `hero-stage` at 390px.
- **Problem (verified):** the media box is about 175px tall at 390px, and stages anchor to the top. Every vignette shows only its header:
  - Price: an empty grey box and a SKU sliver.
  - Classroom: two group headers.
  - Green Loom: "Add with AI / Files".
  - Shapes: a breadcrumb.
- **Proposal:** at ≤860px use `aspect-ratio: 4/3`. Have each stage scale its design width to the frame and anchor on a per-demo focal region (add a `focal` prop or a CSS custom property on the slot). Focal regions:
  - Price: the fly-out and Apply button.
  - Classroom: the expanded student rows.
  - Green Loom: the step list.
  - Shapes: the card → table morph.
  - Many Hats: the roster rows.

  Never swap in a static image.
- **Rationale:** this is the first image a phone visitor sees.
- **Acceptance:** at 390px, each home vignette shows its decision state inside the frame at some point in its loop. No rendered UI text is under 11px.

### G-02 · Vignettes are noise to screen readers · P1 · M
- **Problem (verified):** `.ss-stage` has no role, label or `aria-hidden`. Faux-UI strings ("Over $50, manager approval required", table rows) are exposed as page content. On the home page they become part of each `<a class="case-card">` link name.
- **Proposal:**
  - Give each `[data-stage]` slot `role="img"` and an `aria-label` of one concrete sentence, written in HTML beside the slot and read by `mount.tsx` from `data-label`. Example for `az-coverage`: "Two orders. A $58.00 refund shows 'Over the $50 limit'; a $32.40 refund shows 'Covered by Amazon'."
  - Mark the inner `.ss-stage` `aria-hidden="true"`.
  - Give case-card anchors `aria-labelledby` pointing at their h3.
- **Acceptance:** VoiceOver reads one sentence per vignette. Each card link's name equals its h3.

### G-03 · Pause control on vignettes; fix the marquee toggle · P1 · S
- **Problem (verified):** the stages loop indefinitely and can't be paused (WCAG 2.2.2). The marquee button sets both `aria-pressed` and a changing `aria-label`, so it announces "Play logo animation, toggle button, pressed". The marquee doesn't pause on hover or focus.
- **Proposal:**
  - Add a 24px pause/play `<button aria-pressed>` in each stage's corner. It shows on hover or focus and always on touch. When paused, the stage holds its poster frame.
  - Marquee: use a fixed label ("Pause logo scrolling") plus `aria-pressed`.
  - Add `.logos:hover .logos-track, .logos:focus-within .logos-track { animation-play-state: paused }`.
  - On the home cards, hovering the media freezes the loop on its poster, so a visitor can read it before it resets.
- **Acceptance:** keyboard-reachable control, one correct announcement per toggle, and hover pauses both the marquee and the card vignettes.

### G-04 · Ending stack: one display headline, a filled slab · P2 · S
- **Problem (verified):** every case page ends with three heavy blocks: the metrics row, then a black reflection slab whose text stops at 34ch (about 45% of it empty), then a 56px "Next case" title directly above a 64px "Working on something complicated? Let's talk." The generic line wins.
- **Proposal:**
  - On case pages, set the footer h2 to 28px so "Next case" is the last display moment. Keep the contact links.
  - Keep the slab on every page, but lay it out in two columns: eyebrow and label left, text right at `max-width: 28ch; font-size: 34–36px`.
- **Acceptance:** one display-size headline in the last viewport of each case page, and no slab more than 30% empty.

### G-05 · Spot illustrations off the grey box · P2 · S
- **Problem (verified):** in 8 of 9 cases a cartoon sits centered in a `paper-2` box capped at 260px, which makes it look like a placeholder. The 404 page shows the same art at its best, on white.
- **Proposal:** `.spot { background: none; padding: 0 }`. Place each spot next to the thing it depicts where that's obvious. For example, on Price, float the receipt tangle right at about 40% beside the "Before" strip. Keep every spot.
- **Acceptance:** no spot sits on a grey box, and spots appear in at least two different placements across the site.

### G-06 · Type scale and measure · P3 · S
- **Verified:** display sizes 92/76/64/56/48/40 are too close to read as distinct levels. Body text is 17px at 720px, about 86 characters a line.
- **Proposal:**
  - Steps: display 92/76, H2 44 (section, chapter and next-case), H3 22, pull 28, deck 22, body 18, caption 14, label 12.
  - `--col: 680px`, giving 65–75 characters a line.
  - Delete the dead `--serif`, `--text` and `.decision h3::before` rules (`site.css:13, 17, 161-163`).
- **Acceptance:** at most 8 sizes site-wide and body lines of 65–75 characters at 1440px.

### G-07 · Two rhythm gears · P3 · S
- **Verified:** every section break is about 144px. The Decisions h2 floats about 110px above its bento.
- **Proposal:** act breaks (problem → options → decisions → outcome) get 112–128px plus a hairline. Sub-sections get 48px. No h2 sits more than 32px above what it introduces.

### G-08 · Hover, focus and current-page states · P2 · S
- **Verified:** `.case-card:hover` only recolours the h3. The nav `[aria-current]` is shown by colour only.
- **Proposal:** match card `:hover` and `:focus-visible`, using an inset 2px accent ring on `.media` and no scale change. Underline the `[aria-current]` nav link.

### G-09 · Copy tics · P2 · S
- **Verified:** seven of nine cases have a "wasn't X / was Y" reframe line, six have a count heading ("Three ways to…"), and all nine end on a maxim under "What I took forward".
- **Proposal:**
  - Keep at most one reframe per page, and only where it reports something. Keep price `:68`, green-loom `:62` and curbside `:62`. Cut:
    - "The real problem wasn't a missing button." (price `:69`)
    - "The real design question was about trust and accountability." (many-hats `:63`)
    - "The design problem was bigger than a nicer admin." (green-loom `:63`)
    - "The issue was more than tone:" (a-to-z `:62`)
  - Retitle count headings where a plain one exists.
  - Rename the A-to-z closing label to "What I'd do differently", since that is its content. Other endings wait for Aaron's answers (see §12).
- **Acceptance:** `grep -c "The real \|wasn't a"` across `work/` returns at most 1, and at most two h2s on the site start with a number word.

---

## 5. Page-by-page audit

### Home (`index.html`)

- **Strengths (verified):**
  - The H1 and its accent phrase.
  - The logo strip.
  - Five cards with concrete problem sentences and live vignettes.
  - The More work list with cartoon thumbnails.
  - About with the portrait.
- **Weaknesses:**
  - No vignette in the first viewport.
  - The first vignette rests on an empty frame (`docs/audit/home-price-markdown-rest.png`).
  - Mobile crops (G-01).
  - "Five projects, each with the problem, the options I weighed, the decisions, and what changed." announces the template before the reader finds it.
  - Shipped and side work aren't told apart beyond the eyebrow.
  - The best-baselined numbers and the leadership evidence sit in More work without their outcomes.
  - About is the only place the person appears, at the very end, and it has no current role.
- **Intended attention flow:** H1 → the top edge of a moving vignette in the first screen → card headline → outcome line → click.

**H-01 · First vignette visible at 1440×900 · P1 · S.** Set `.intro` padding-bottom to `clamp(40px, 6vw, 72px)` and `#work` padding-top to 64px. Set the section-head sentence under the h2 instead of right-aligned 400px away. Don't move the logo strip.
- **Acceptance:** the top edge of the first card's media is visible without scrolling at 1440×900.

**H-02 · Replace the template sentence with a plain map · P1 · S.** Swap `index.html:55` for one plain sentence, e.g. "Two shipped at The Home Depot and Renaissance. Green Loom is a company I co-founded. Shapes and Many Hats are side projects."
- **Rules:** no second section heading, no reordering, no shrinking cards. The eyebrows already say "Side project" and "Co-founder". This sentence plus the corrected outcome lines (H-03) does the separating.

**H-03 · Every card metric says who or what measured it · P0 · S.**
- **Green Loom:** "60% fewer issues flagged by a usability probe on the dispatch board · in staging". The current wording reads as user testing (`index.html:97`; the case page says "vision-model usability probe… 118 → 47").
- **Shapes:** "Change-impact questions answered in 2 minutes instead of 11, in sessions with six designers and engineers".
- **Many Hats:** see C-MH.
- **Acceptance:** no card metric needs the case page to explain its method.
- **Ask Aaron:** is a probe *score* a count of *issues*? If not, say "probe score down 60%".

**H-04 · Outcomes on the More work rows · P2 · S.** Add one outcome line per row, in the card's `outcome-line` style at a smaller size:
- Curbside: "Calls to change pickup method under 10%, down from about 30%".
- MEOW: "6 → 16 project teams".
- Amazon: "14% drop in A-to-z support calls".
- Indeed: keep it plain ("Offered to a segment of free posts; feedback was qualitative"), or no line.

Change "Shorter case studies from earlier roles." to "Earlier work at Indeed, The Home Depot and Amazon."

**H-05 · About gets a current-role line · P2 · S · Ask Aaron.** After the first sentence: "Now: [title] at Renaissance, since [year]. Before that, Staff UX Designer at The Home Depot until 2022." (The 2022 is on the MEOW page.) Fill in the real titles and dates. If every logo in the strip is an employer, change its label from "Teams I've designed with" to "Where I've worked".

**H-06 · Restore "About" in the mobile nav · P3 · S.** Four short items fit at 390px. If not, replace "Work", which is the page itself.

### Case pages: page-level notes

Story-level refactors are in §6. Vignette fixes are in §7.

| Page | Strengths | Weaknesses (verified) | Layout and visual refinements |
|---|---|---|---|
| **Price Adjustments** | Most complete page. 7 → 3 strip, constraints, four patterns, prototype. | Duplicate heading: chapter h2 "Try the markdown flow." over demo h3 "Try a markdown without leaving the order", with two captions saying the same thing and the h2 at x=360 while the demo starts at x=188. "Explorations" figure (C-PA). The hero vignette floats on bare white with about 220px above and below. | Delete the chapter h2 and let the demo intro be the heading. Keep one caption. Give `.hero-stage .stage-slot` the same `paper-2`, 14px-radius, 2:1 frame as the home card, so clicking through keeps the visual thread. |
| **Classroom** | Before/after comparison. `ra-api` ("change the API, not just the screen"). Clear role line. | The thesis tile (`ra-notstarted`, "which students need help today") sits in a narrow slot. Hero/body sequence (C-CA). | Swap `ra-notstarted` into the wide slot of the existing grid. No new tile classes. |
| **Green Loom** | Product video. "The interface may only say what's true." The AI bullets. | Longest page and least momentum. The Process section reads as a build log. The headline metric is a model score. | Move the video up, directly after the hero. Move `gl-board` beside "The dispatch board scored worst" if it fits the existing grid. Otherwise leave it. |
| **Shapes** | Best hero dek on the site. Most visual bento. | Two domains: "Song"/"Playlist" in the vignettes vs. a "sample retail domain" and a Product Card in the copy (`:52, :85, :104`). | Pick one domain (Ask Aaron). The vignettes carry "Song", so the domain sets the copy and the stage data together. |
| **Many Hats** | The thirteen-hat roster. The Library Holds disagreement. | Least-sourced numbers. The lead claim tile (`mh-approval`, "Agreement isn't approval") sits in a narrow slot. | Swap `mh-approval` into the wide slot. Put the roster directly after the bento, so the hats you just watched get names. |
| **A-to-z** | `az-hero` (Before/After) is the best opener on the site. `az-coverage`. | The most résumé-like copy: "I championed…". `az-odr` is low-contrast grey. | Raise `az-odr` contrast. Keep all three metrics, including the 14% call-volume drop. |
| **Curbside** | "Stay in the car. The store knows you're here." `cp-method` BEFORE/AFTER. Best-baselined metric. | `:63` and `:78` repeat a sentence. The three-phone image repeats `cp-notify`. The tilted email image can't be read, in the section about the email. | Dedupe `:78`. Replace the email image only if a straight-on capture of the real email exists (Ask Aaron). Otherwise keep it. |
| **Indeed** | The bump-button row. The storyboard. "The feedback was qualitative." | The origin paragraph (`:104`, "It started with the Monetization team…") is orphaned under "The screen", after the solution. The stat row ("6 mo", "3 kinds", "1 post") sits under an "Outcome" label but holds design facts. The refresh banner appears three times. | Move the origin's first sentence to the top. Retitle the stat row ("The rules", or similar) so the label doesn't promise results. Start `in-message` from the "Refreshed: today / Undo" state so it differs from `in-hero`. |
| **MEOW (Leadership)** | The shared-credit paragraph (best contribution language on the site). The cat. 6 → 16 teams and three hires. | The options table reads as retrofitted. The four-part slogan heading "Protect learning. Ask first. Let mentors return and scale it." The page never explains "MEOW" or the cat. | Retitle the heading "Ask first." Set the cat image larger, beside "How it ran". |
| **404** | Best single composition on the site. | none | Use as the reference for how spots should sit (G-05). |

---

## 6. Case-study storytelling reviews

**How the hooks were built.** Every hook below is lifted from facts already on that page. Shape names are working notes; never put them in the HTML as eyebrows or labels. That is how "field report" happened.

**Hero dek rule (from the adversarial ruling).** Two sentences, about 45 words:
1. The scene, from the page.
2. What Aaron did and the result. Keep the existing sentence where there is one.

The Staff signal stays in the first screen, and the dek stops repeating the card. The rule applies first to the three pages that repeat their card: Price, Green Loom and Shapes.

**No case loses a section.** These pages are already 560–1,050 words. The four "shorter" cases (A-to-z 560, MEOW 613, Indeed 623, Curbside 656) are already short. Variation comes from where each story starts and what it puts first, not from deleting role, options or numbers.

### C-PA · Price Adjustments · P1
- **Current shape:** problem → constraints → options → decisions → prototype → outcome → maxim. This is the template in its fullest form, and it works.
- **Story already there:** four patterns tested in live stores "with real interruptions happening around us" (`:90`), and each lost for a reason associates showed him. Second thread: one word ("markdown", the associates' word) made it into training (`:112`).
- **Hook (dek):** "In 12 stores, associates applied a discount by printing a receipt, cancelling the order and rebuilding it in another app. I redesigned the workflow so they could do it in the order itself, and it went from a 50-store pilot to every store."
- **Structure:** unchanged. The prototype and Constraints stay where they are. The hero film already shows the fix.
- **Cut:** "The real problem wasn't a missing button." (`:69`)
- **Visual fix (P0):** the figure at `:99` is captioned "Early explorations of the four patterns." It is an illustrated composite: a painted associate, script annotations and a baked-in serif headline, "Explore. Test. Keep the order in view." Crop it to the four UI panels and caption it truthfully, e.g. "The four patterns we tested in stores, redrawn for this page." Drop the baked-in headline either way; it is poster copy on the best page.
- **Ask Aaron:**
  - Are the four panels original mocks or redrawn?
  - One specific interruption from a test session.
  - Who argued for keeping the cheaper modal?
  - What changed between the 30- and 60-day check-ins?
  - How was 32% measured?
  - What else changed in the pilot stores during the shrink period?
- **Closing:** keep the current reflection until Aaron supplies something he'd do differently. Don't write a new aphorism.

### C-CA · Classroom Assignments · P1
- **Shape: a bet the team got wrong, corrected.**
- **Story already there:** V1 collected all assignments into one table, and "the team, me included, expected that to be enough. It wasn't." The designer's obvious fix, a student-first dashboard, lost in testing because teachers "plan by assignment, not by student roster" (`:78`).
- **Credibility fix (verified):** the hero says "I pushed back on that MVP". The body describes a sequence: V1 was built, the exits showed it failed, then he argued the fix belonged in the core experience. Make the hero match: "When Version 1 sent teachers back out to product reports, I argued the fix belonged in the core release, not a later phase."
- **Hook (dek, sentence 1):** "Assignments was the most-visited page in the app, and the one that sent the most teachers away. A cell said '11/16'. To learn which five students that left out, a teacher had to open a report in another product."
- **Structure:** move the dashboard-that-lost to the top of the options. It is the surprise, and it shows he tests his own favourite idea.
- **Cut or fix:** "the hub met its adoption goal" (`:53`). State the goal or cut it.
- **Ask Aaron:**
  - Was V1 live when he objected?
  - Who had to be convinced, and what did they say?
  - What did a teacher do in a session that settled it?
  - Did the held-back performance summary ever ship?
- **Closing candidate (needs the answer):** end on what was held back and what happened to it.

### C-GL · Green Loom · P1
- **Shape: an audit of my own work.**
- **Story already there:** in "Quality", sixth of seven sections, he audits his own product and finds the interface claiming things it can't know: "'Quick publish' only made a draft. 'COA verified' meant four numbers had been typed. A recalled batch still showed 'In stock.'"
- **Dek:** must still say what the product is. Keep sentence 1 as the product. Make sentence 2: "Before launch I audited it and found the interface claiming things it couldn't know."
- **Structure:**
  1. Product video directly after the hero.
  2. Why a false claim matters here (`:60-62`).
  3. The audit section, moved up to second.
  4. The gates (tiles).
  5. AI that refuses to guess (keep the four bullets).
  6. Probe and dispatch.
  7. Status.
- **Cut:**
  - The heading "Three generations, each one earned." (the only true slogan on the site).
  - Fold the Process list into one sentence in Status: "This is the third version: a design dash in August, a prototype that proved the model, and a clean rebuild in November."
  - The commit counts and "40-task plan".
  - "The design problem was bigger than a nicer admin."
- **Retitle:** "Measurably clearer before the first customer." becomes "Probe scores before launch."
- **Numbers row:** "481 findings triaged" is an input. Move it into the audit prose. Don't delete it.
- **Ask Aaron:**
  - Who is the Georgia retailer, and what is his relationship to it?
  - Has anyone outside the founders used it?
  - What did the co-founder disagree with?
  - Which of the 481 findings was most embarrassing?
- **Closing:** "Each claim either became true or changed its wording." That is Aaron's sentence. End there.

### C-SH · Shapes · P2
- **Shape: follow one change through a product.**
- **Story already there:** the hero asks the right question (a product becomes unavailable: what changes?) and then drops the example.
- **Hook:** keep the existing dek, which is the best on the site, but tighten its wind-up: "A product becomes unavailable. Which screens change, which actions are blocked, and what happens to checkout? A component library can't tell you."
- **Structure:** walk that same change through the four tiles, then the six-person test of that change, then what isn't built yet.
- **Keep:** the thesis sentence (`:62`). It is the opinion behind the project.
- **Fix:** one domain across copy and vignettes (Ask Aaron which one).
- **Ask Aaron:**
  - A real case from a past job where a rule changed and a screen was missed.
  - What participants found confusing.
  - What maintaining the links costs.
- **Closing:** what one participant couldn't do with it.

### C-MH · Many Hats · P1 (numbers) / P2 (story)
- **Shape: one disagreement, replayed.**
- **Story already there:** the hero dek is already a scene, so keep it. The one concrete disagreement is in section five (`:105`): the product lead proposes branch transfers, waitlist incentives and a preference centre, and the critic argues patrons only need to know when a book is ready.
- **Structure:**
  1. Hero.
  2. The Library Holds exchange, moved directly after the hero stage.
  3. Tiles.
  4. The thirteen hats.
  5. The real-project example.
  6. Status.
- **Credibility (P1):** "3 to 8 per project", "2.7×" and "40% less time" have no sample, period or definition. Add one sentence under the numbers: "My own tracking across [N] projects, [period]; a 'substantive issue' is [definition]." If that's not available, take the numbers off the card and the hero row and keep them in the body as a personal observation. Move "13 role contracts" from the numbers row into prose.
- **Cut:** "The real design question was about trust and accountability…" (`:63`).
- **Ask Aaron:**
  - The denominators.
  - Is Renaissance comfortable being named as a daily user?
  - A time the critic was wrong.
  - A time he overrode her.
  - The footer says "Built by hand in HTML and CSS", while Many Hats says it was used on this portfolio and the vignettes are React. Reword the footer to something true.
- **Closing:** keep `:126`.

### C-AZ · A-to-z First Claim · P1
- **Shape: the brief got bigger.**
- **Story already there:** work on a notification turned into a proposal that Amazon cover the claim. It hinges on one fact buried at `:70`: investigating a first claim could cost as much as the claim itself.
- **Hook (dek):** "Investigating a seller's first A-to-z claim could cost Amazon as much as the claim. So instead of only rewriting the email, I proposed covering eligible first claims under $50 and using the email to show sellers how to avoid the next one."
- **Structure:** what sellers received and what 250 support contacts showed → the cost fact → the options table (it is the story here; keep it) → tiles → 60-day results with the caveat.
- **Cut:**
  - "I championed…" (`:42`).
  - "The issue was more than tone:".
  - "accounted for a substantial share… many as preventable" (`:61`): use numbers or cut.
- **Numbers row:** "250 contacts reviewed" is an input. Move it to prose. Keep 88% and 14%.
- **Ask Aaron:**
  - How did a UX Designer II get a coverage proposal in front of legal and finance?
  - Who said no first?
  - One paraphrased thing a seller said.
  - Was 88% compared with anything?
- **Closing:** the existing "future evaluation" sentence, under the renamed label "What I'd do differently".

### C-CP · Curbside Pickup · P2
- **Shape: two sides of the door.**
- **Story already there:** he argued against the running strategy (push the app) and wrote down the cost of his own option.
- **Hook (dek, sentence 1):** "During store visits I kept seeing customers park, wait, then walk in and switch to in-store pickup, while an associate carried the order from one end of the store to the other."
- **Structure:** the customer's wait and the store's work side by side (the figure at `:66` already does this) → the strategy on the table and his proposal against it, with the trade-off sentence → tiles → email → pilot. Keep the options table; dedupe the repeated sentence at `:63`/`:78`.
- **Ask Aaron:**
  - "Early 2020": was this the pandemic curbside rollout? The page never says, and it changes the stakes.
  - Who owned the app-adoption strategy, and how did his proposal land?
  - Did email pickup reduce app downloads, as he warned?
- **Closing:** end on 3.8 vs 4.5 minutes and the "combined changes" caveat. That is already honest and specific.

### C-IN · Indeed Job Refresh · P2
- **Shape: a side-finding.**
- **Story already there:** he was testing something else when the finding showed up, and another team was already treating the symptom.
- **Hook (dek, sentence 1):** "I was testing applicant-management concepts with employers when the same thing kept coming up: they copied stale job posts to make the job look active again, and usually left the original open."
- **Structure:** what I was there for (the origin line moved up from `:104`) → what kept coming up → the other team's merge effort and why I proposed a different path → the bump-button row → tiles → trial.
- **Cut:** "A strategy deck compared seven freemium models." and the Kano clause.
- **Ask Aaron:** "we paused over potential hiring bias" is the most interesting clause on the page and gets half a sentence. What was the concern, and who raised it?
- **Closing:** the tile's plain "1 post per opening, because Refresh keeps the original."

### C-HL · MEOW / Design Leadership · P2
- **Shape: how it ran.** A program, not a product. Stop forcing it through options and decisions.
- **Hook (dek, sentence 1):** "Mentors used to say 'Let us know if you need help.' That put the burden on the intern, and the quietest teams got the least help. I trained mentors to ask first."
- **Structure:** the sentence → the three groups and what each needed (`:61`) → how a cohort ran (`:97-98`, moved up) → tiles → who came back and who got hired.
- **Options table:** keep it, but at the end, as "What we tried first", only if Aaron confirms those options were really weighed. If they weren't, remove it. That is the one exception to "no section removed", because a retrofitted options table is a credibility risk.
- **Ask Aaron:**
  - What does MEOW stand for, and who drew the cat? The page never explains its funniest asset.
  - The actual prompts, in words.
  - One moment a mentor slowed a team down.
- **Closing:** "Three participants from non-technical backgrounds accepted full-time UX roles." Stop there.

---

## 7. Imagery and visual asset recommendations

### Vignettes: choreography pass (P1 for home heroes, P2 for the rest)

**Rule** (from `stage/CRITIQUE.md`, and still right): the product surface fills at least two-thirds of the stage, the first meaningful state appears within about 1 second, the point lands by about 3 seconds, and no sampled frame shows overlapping text or a blank card.

| Vignette | Verified issue | Fix |
|---|---|---|
| `price-markdown` (home #1, Price hero) | Rests on one card in a frame about 77% empty (`docs/audit/home-price-markdown-rest.png`). Idle first second. | Rest on three cart rows plus the order summary, bleeding off the bottom edge. Cursor enters from the edge in the first 400ms. |
| `shapes-trace` (home #4, Shapes hero) | Opens small with the right 60% empty. Mid-loop near-black frame with only a breadcrumb. | Anchor left and bleed off the bottom. Start with the row-and-card state already present. |
| `many-hats` (home #5) | Bottom ~40% of the window is empty. | Anchor the thread to the top, or crop the window to the content. |
| `hl-prompts` | Opens on an empty card with three dots. The faded prompt is struck through only at the end. | Open on "Let us know if you need help" already visible, then strike it and type "Where is the work stuck?" over it, so the change is the event. |
| `ra-notstarted` | Mid-sort frames show rows overlapping ("Elena Voss" over "Amara Okafor"). | Use FLIP with opaque row backgrounds. |
| `sh-standards` | Blank tile during reset. "Up next" collides with "Keep as variation". | Crossfade the reset and fix the spacing. |
| `cp-notify` | Captured frame shows "Check-in failed" over an empty notification body. | Fill the failure-state message. Confirm the poster is complete. |
| `mh-layers` | Table clipped right and note clipped left; reads as a layout bug. | Crop deliberately to one row at ≥14px, or fit to the tile. |
| `mh-objects`, `sh-review` | Text under 10px. Half-finished poster states. | Scale key rows to ≥13px and make the all-accepted state the poster. |
| `az-prevent` | Poster and load state are "0 of 3", which reads as a blank checklist. | Poster = "3 of 3 done". |
| `az-odr` | Low-contrast grey. | Raise contrast. Keep it. |
| `hd-reversible` | Totals reconcile (the fifth reviewer refuted the "contradiction"), but "$5.00 discount" sits beside "($30.00)" with no quantity shown. | Show "Qty 6". |
| `hl-scale` | Cursor parked in the corner for the whole loop. | Click the "Cohort 1 / Latest" switch the numbers respond to, or hide the cursor. |
| `mh-critic` | Grey skeleton bars at the focal point under "Waitlist incentives". | Real lines, using items already on the Many Hats page. |
| `az-tone` | Wide tile with two lines of copy, about 73% empty. | Enlarge the card to fill the tile. |

**Strongest, leave alone:** `gl-gate`, `az-coverage`, `az-hero`, `price-markdown` (after the rest-state fix), `in-update`, `ra-api`, `cp-method`, `hd-rules`, `sh-boundaries`, `in-duplicate`.

**Scale (P3):** narrow-tile stages render type about 1.3× larger than wide-tile stages in the same bento (`hd-language` about 19px vs `hd-anchor` about 14px). Normalize UI text to 14–16px.

**Duplicates inside a page (P3):** differentiate rather than cut:
- `in-hero`/`in-message` (see Indeed above).
- `cp-hero` end / `cp-method`.
- `sh-types` / `shapes-trace`.
- `hd-anchor` replays the hero's first three seconds. Its copy should point at what changed ("Apply adjustment" → "Apply markdown").

### Hero captions (P2)
Add one `.demo-caption` line under each case hero stage that says what to watch. Example for Price: "The markdown opens beside the bulb, the total updates, then it's removed." Don't add a reconstruction disclaimer to every page. The one on the Price prototype is the model; add one only where a page has none and the vignette could be mistaken for a screenshot.

### Static images

| Asset | Verdict |
|---|---|
| `markdown-iterations.png` (Price) | **P0.** Crop to the UI panels, remove the baked-in headline, caption truthfully (C-PA). |
| Classroom and Indeed storyboards | Keep; they show behaviour. Remove the baked-in "USER: / SCENARIO:" headers and caption in HTML. On mobile, wrap them in a horizontal scroller at 1.6× width. **Ask Aaron:** original or made for the portfolio? |
| `two-sides-of-the-same-wait-v3.png` (Curbside) | Keep the idea; it's the page's structure. Same lettering and mobile treatment as the storyboards. |
| Curbside three-phone notification image | Same three states as `cp-notify`, with the identical 2:34 lock screen three times. Keep for now. Replace only with a real shipped capture if one exists. |
| Curbside tilted email image | Can't be read, in the section about the email. Replace only with a straight-on capture of the real email (Ask Aaron). |
| `screen-refresh.png` (Indeed) | If it's the shipped UI, caption it "The shipped prompt". It's the most credible image on the page. |
| MEOW cat | Bigger. And explain it (C-HL). |
| Thirteen hats | Keep. Move it next to the bento (Many Hats row in §5). |

**No new imagery is recommended.** The site has enough assets. The gains come from crops, captions, placement and choreography.

---

## 8. Content to remove or consolidate

Everything here is a sentence-level cut or move. No sections, vignettes, metrics or card detail are removed.

| Location | Action |
|---|---|
| `index.html:55` "Five projects, each with…" | Replace (H-02). |
| `index.html:137` "Shorter case studies from earlier roles." | Replace (H-04). |
| Hero decks of Price, Green Loom, Shapes | Rewrite per the §6 dek rule. They currently repeat the card. |
| Reframe lines (G-09 list) | Cut four. |
| `price-adjustments.html` prototype chapter h2 and duplicate caption | Cut. |
| `green-loom.html` "Three generations, each one earned.", Process list, commit counts, "40-task plan" | Fold into one sentence in Status. |
| `a-to-z-first-claim.html:42` "I championed…" | Rewrite (C-AZ). |
| Role cells listing nouns (`a-to-z:49`, `indeed:49`) | One sentence with a verb, modelled on `price-adjustments.html:50`. |
| `indeed-job-refresh.html:92` "I owned the flow, messaging and prototypes." | Cut from the tile; the role cell already says it. |
| `curbside-pickup.html:78` | Cut the repeat of `:63`. |
| Input stats in numbers rows (481 findings, 250 contacts, 12 + 12, 13 role contracts) | Move to prose or the meta block, not off the page. |
| "the hub met its adoption goal" (`classroom:53`) | State the goal or cut. |
| MEOW heading "Protect learning. Ask first. Let mentors return and scale it." | "Ask first." |
| About principles ("Frame before you draw." etc.) | Keep, but they're the most self-describing copy on the site. Experiment E-03 offers a way to show them instead. |

---

## 9. Adversarial review findings

The fifth reviewer's job was to argue. These are the disagreements that shaped this document, with the ruling for each.

**Regression risk.** Three of the reverted audit's six "highest-impact moves" came back under new IDs:
- Tier and shorten the cases.
- De-template every case.
- Label everything by provenance.

Each looks reasonable alone. Together they rebuild the reverted redesign. Applied together, the four reports would have taken seven things off Curbside, a 656-word page. **Ruling:** tighter, never thinner (§3, principle 4). No word-count targets. No section removed. No new label type.

**Shorten the short cases vs. competence signals.**
- Narrative editor: four pages wear the full template for about 600 words.
- Hiring manager: role, options with reasons, and numbers are how I grade, and on a short page they're most of it.
- **Ruling: hiring manager.** Dedupe only.

**Scene hook vs. role and result in the dek.**
- Narrative editor: open on the scene.
- Hiring manager: I clicked Classroom *because* the dek said "I pushed back". A 60-word scene that drops "I redesigned… every store" loses the Staff signal.
- **Ruling: both,** in two sentences (§6 dek rule).

**Interactive vignettes vs. legible films.**
- Interaction designer: six vignettes are a rule with two states, so let the visitor flip them.
- Creative director: fix the empty rest states first.
- Hiring manager: I spend 20 seconds per tile, and Price already has a full prototype.
- **Ruling:** two (`az-coverage`, `az-tone`), after the rest-state pass, as E-01. The others wait.

**Separate the side projects vs. don't shrink them.**
- Hiring manager: equal cards make me discount the row.
- Creative director: use a 2-up.
- Interaction designer: a 2-up halves the media, and stage text is already 8px at full width.
- **Ruling:** no shrinking, no second heading, no reordering. One plain map sentence (H-02) and honest outcome lines (H-03).

**Vary the layouts vs. a coherent system.** The "no two cases share a section sequence" criterion is a quota aimed at a reader who opens all nine. **Ruling:** fix the verbal tics (G-09), and swap a thesis tile into the wide slot where it's in a narrow one. No `tile--full`/`tile--half` relayout.

**Redundant images: cut vs. differentiate. Ruling:** nothing is cut unless a better real asset replaces it.

**Rejected outright:**
- **Company tint per bento.** Renaissance and Indeed both came out blue, and the Green Loom and Amazon colours were invented.
- **Cross-document view transitions.** Stages mount client-side, so the destination snapshot is likely an empty slot, a flash on the signature asset. Revisit as an experiment only (E-04).
- **Six interactive vignettes.**
- **Hover-scale on media.**
- **Moving the Price prototype up and dissolving Constraints.**
- **Reviewer-written closings** such as "'Adjustment' was our word. 'Markdown' was theirs." and "A check that won't let you sell what you can't…". These are aphorisms in a voice that isn't Aaron's.
- **Copy that asserts unverified facts:**
  - "Most recently: … Home Depot" (Renaissance is current).
  - "Two shipped at scale, three I built myself" (Green Loom has a co-founder).
  - "Four patterns and a phone call" (the page says "an interruption").

**Reviewer claims refuted on checking:**
- The `hd-reversible` totals "contradiction" was a mid-transition frame.
- The "empty `hl-learning`" observation was really `hl-prompts`.
- The Classroom hero/body tension is a compressed sequence, not a contradiction. It's fixable from facts on the page.

---

## 10. Prioritized implementation roadmap

**Complexity:** S < half a day, M ≈ 1–2 days, L > 2 days. **Blocked** means it needs an Ask Aaron answer first.

| # | ID | Change | Pri | Cx | Depends on |
|---|---|---|---|---|---|
| 1 | G-01 | Mobile vignette framing with focal regions | P0 | M | `stage/` rebuild |
| 2 | H-03 | Card metrics name their method (Green Loom, Shapes, Many Hats) | P0 | S | Green Loom score-vs-issues; Many Hats denominators |
| 3 | C-PA | Crop and recaption the Price "explorations" figure | P0 | S | Blocked: are the panels original? |
| 4 | §7 rows 1–4 | Rest states: `price-markdown`, `shapes-trace`, `many-hats`, `hl-prompts` | P1 | M | `stage/` rebuild |
| 5 | G-02 | Vignette labels, `aria-hidden` internals, card link names | P1 | M | Label copy (can be written from the frames) |
| 6 | G-03 | Stage pause control, marquee ARIA fix, hover-freeze on cards | P1 | S | none |
| 7 | C-CA | Classroom hero matches the body sequence | P1 | S | Whether V1 was live |
| 8 | C-MH | Many Hats numbers get a denominator or come off the card | P1 | S | Blocked |
| 9 | §6 dek rule | New hero decks: Price, Green Loom, Shapes first, then the rest | P1 | S | none for the first three |
| 10 | H-01 | First vignette visible at 1440×900 | P1 | S | none |
| 11 | H-02, H-04, H-05 | Map sentence, More work outcomes, About current role | P2 | S | H-05 blocked on titles and dates |
| 12 | G-09, §8 | Copy tics and sentence-level dedupe | P2 | S | none |
| 13 | §8 numbers rows | Inputs moved to prose; Indeed row retitled; Green Loom heading names the probe | P2 | S | none |
| 14 | §7 table | Remaining vignette cleanup | P2 | M | `stage/` rebuild |
| 15 | G-04, G-05 | Ending stack, spots off the grey box | P2 | S | none |
| 16 | §5 | Per-page layout swaps (thesis tiles to the wide slot, Green Loom video up, Price hero frame) | P2 | S | none |
| 17 | §6 | Story restructures: Green Loom, Classroom, A-to-z, Many Hats, Curbside, Indeed, MEOW | P2 | M each | Mostly blocked on Ask Aaron |
| 18 | G-06, G-07, G-08, H-06 | Type scale, rhythm, hover and focus, mobile nav | P3 | S | none |
| 19 | E-01 to E-05 | Experiments (§12) | P3 | M–L | After 1–16 |

**Suggested sequence:**
1. Unblocked text fixes: 2 (partly), 7, 9, 10, 12, 13. One sitting, no build.
2. One `stage/` pass: 1, 4, 5, 6, 14. One rebuild, one round of screenshots.
3. Aaron answers the questions in §12.
4. Story restructures: 3, 8, 11, 17.
5. Polish: 15, 16, 18.

---

## 11. Acceptance criteria

Site-wide checks to run after each phase, on top of the per-item criteria above:

1. **Nothing lost.** Every `data-stage` slot from `c844811` still exists. The logo strip, card eyebrow, problem sentence, outcome line and tags are on every home card. Every case keeps its Role/Team/Timeline/Outcome block, options with reasons, and numbers row.
2. **Voice.** No new sentence describes Aaron's qualities ("I'm curious", "thoughtful", "rule hidden in…"). No new label type ("Shipped result", "Built on my own", "Field report"). Every new sentence names a person, an action, an object or a number from the page.
3. **Facts.** Every number on the home page names who or what measured it, or comes from shipped work whose case page gives the baseline. No new fact enters the site unless Aaron supplied it.
4. **Vignettes.**
   - **Mobile:** at 390px, every home vignette shows its decision state inside the frame.
   - **Frames:** no sampled frame is more than 85% background, shows overlapping text, or shows a blank card.
   - **Controls:** every stage can be paused and has one accessible sentence.
5. **First screen.** At 1440×900, the top edge of a moving vignette is visible.
6. **Accessibility.** Link names equal their visible headings. One correct announcement per toggle. Reduced motion still gives designed poster frames.
7. **Regression screenshot.** Re-run the full-page captures at 1440 and 390 and compare them side by side with `c844811`. Any page that looks sparser than before is a failure, even if every individual change passed.

---

## 12. Open questions and creative experiments

> **Update, November 26, 2026:** Aaron's interview answers came back, and the copy and evidence revisions were applied (see git history). Answered: 1, 2 (ranges only), 3 (panels are original; method only), 4, 5, 6, 7, 8, 10 (partly), 11, 12, 13, 14 (name, artist, themes; the prompts themselves weren't kept), 15. Still open: the Green Loom complexity-score calculation, the exact Many Hats project count and period, the sample and protocol behind Price's 32%, data behind the curbside download increase, and any specific research moments for Price and Classroom.

### Questions for Aaron (these unblock most of the P1/P2 story work)

**Credibility**
1. Green Loom: is the probe's 118 → 47 a count of issues or a score? Who is the Georgia retailer to you? Has anyone outside the founders used it?
2. Many Hats: how many projects, over what period, and how was a "substantive issue" defined for 3 → 8, 2.7× and 40%? Is Renaissance comfortable being named as a daily user?
3. Price: are the four panels in `markdown-iterations.png` original mocks or redrawn? How was 32% measured?
4. Classroom: was Version 1 live when you argued for the fix?
5. Your current title at Renaissance and start year. Your Home Depot title and dates. Are all nine logos employers?
6. Is `screen-refresh.png` (Indeed) the shipped UI? Do you have a straight-on capture of the real curbside email?
7. Shapes: which sample domain, Song or retail?
8. The footer says "Built by hand in HTML and CSS". The vignettes are React and Many Hats helped build the site. What's the true, short version?

**Story**
9. Price: one specific interruption from a store test, and who argued for the modal.
10. Classroom: what a teacher did in a session that settled it, and what happened to the held-back performance summary.
11. Curbside: was "early 2020" the pandemic rollout? Did email pickup cut app downloads, as you warned?
12. Indeed: the hiring-bias pause. What was the concern, and who raised it?
13. A-to-z: how a UX Designer II got a coverage proposal in front of legal and finance, and who said no first.
14. MEOW: what it stands for, who drew the cat, and the actual mentor prompts.
15. For any case: one thing you'd do differently. Today only A-to-z says this, and it's the most human ending on the site.

### Creative experiments (P3, only after the roadmap)

**E-01 · Two vignettes you can drive.** In `az-coverage` and `az-tone` the controls (Order 2096 / Order 4417, Warning / Guidance) are already real DOM. The loop runs until the first pointer-down, then stops, and a small "Replay" appears. A-to-z has no prototype, so this gives it a hands-on moment without building one.
- **Acceptance:** tabs respond to click and Space/Enter, the film stops on first interaction, and a reduced-motion user gets static tabs that work.

**E-02 · Let the 404 set the tone for one more page.** The 404 joke ("No receipt either.") works because it's specific to the work. Use it as a test for the one or two places where a single dry line could fit, such as a More work row or the MEOW cat caption. Only use a line that comes out of the project itself. Never write one just to add a joke.

**E-03 · Show the About principles instead of stating them.** Each principle could link to the exact moment on a case page that demonstrates it:
- "Show the options you didn't pick" → Price's four patterns.
- "A person owns the decision" → Green Loom's review gates or Many Hats' approval tile.
- "Frame before you draw" → Classroom's shared data model (`ra-model`).

The copy stays. A small "See it in Price adjustments →" link follows each principle.

**E-04 · Card-to-hero continuity.** Prototype a cross-document view transition from the home card media to the case hero, only after G-01 and the Price hero frame (§5) are done. Test whether the destination stage is mounted before the snapshot. If it flashes, drop the idea.

**E-05 · A "what I'd do differently" thread.** If Aaron answers question 15 for several cases, those endings become the most personal part of the site. They'd show judgment after the fact, which no template portfolio has. Don't write them until he answers.
