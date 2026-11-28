# Brief for a deck agent

You are building one case-study slideshow for Aaron Benjamin's UX portfolio. The bar is **an exemplary UX portfolio**: a hiring manager should feel that every slide was art-directed, every pixel checked, every claim true. Obsess over details. Four decks are done and reviewed by Aaron; match or beat them.

## Read first (in this order)

1. `docs/slides/PLAN.md` — the overall plan and your deck's sketch (section 3).
2. `docs/slides/compositions.md` — the system: stage, compositions, primitives, demo sizes, QA.
3. Your case page `work/<slug>.html` — the **only** source of truth for facts.
4. The reviewed decks, as references for quality and for how problems were solved:
   - `work/slides/price-adjustments.html` + `.css`, `docs/slides/price-adjustments.md`
   - `work/slides/curbside-pickup.html` + `.css`, `docs/slides/curbside-pickup.md`
   - `work/slides/classroom-assignments.html` + `.css`, `docs/slides/classroom-assignments.md` (read its review tables: they record what Aaron caught)
   - `work/slides/a-to-z-first-claim.html` + `.css`, `docs/slides/a-to-z-first-claim.md`
5. `slides.css` and `slides.js` (the shared system), and `docs/PORTFOLIO-CREATIVE-AUDIT.md` (house rules on imagery and claims).
6. If it helps you, the presentation-design skill at `~/.claude/skills/presentation-design/SKILL.md` (the process below follows it).

## What Aaron has taught us in review (do not repeat these)

- **Every slide has a visual**: a demo, a redrawn mockup, the house cartoon, or a diagram you draw in HTML/SVG. No text-only slides except at most two dark "pause"/close slides.
- **Demos must fit their canvas.** Several demos had content that overflowed their design height, so a state was never visible (`cp-notify`'s third row, `ra-urgency`'s third group). Watch each demo through a full loop and confirm every state is fully visible inside its card. Fix the demo source if not (a taller canvas is fine; update the deck's `--ar-l/--ar-p` and check the case page tile).
- **Even padding and breathing room inside demos.** Compact layouts tend to run edge to edge; inset them (look at the assignment-hub and az-tone fixes). Text must never touch a panel edge.
- **Nothing cropped at odd places; nothing clipped; no overlaps.** Shadows must not be clipped (use `.demo--bare` for untinted cards). Illustrations must not overlap copy.
- **The circle cursor** everywhere (kit default). Phone-context demos use `touch`.
- **Small UI must render correctly**: icons at their real size (a shared flex rule once squeezed sort icons to 8px), labels not truncated.
- **No repetition between a slide's text and its visual.** (A strikethrough "adjustment → markdown" headline next to a demo showing the same swap was rejected.)
- **Balanced layouts, nothing squished.** If copy is long, use a composition that gives the visual the room (c-wide puts headline and lede in one row). Headlines should set in 2 lines where possible; use a non-breaking hyphen (‑) to keep compounds whole.
- **Icons in cards align top-left.** Grid alignment must be exact (connector lines must land on box centres; use geometry that guarantees it, e.g. equal columns at 25%/75%).
- **Meaningful motion**: each slide's entrance plays in reading order and replays on every visit; sequences that explain something (flows, stamps, spreads, routing) step at a slower beat; respect reduced motion.
- **No adjacent slides with the same composition.**
- **Evidence**: every number, quote and claim must match the case page word for word in meaning. Keep hedges ("could", "most", "many"). No invented figures, categories, proportions or mappings. If a chart needs data the case doesn't give, don't make the chart. Caveats on the case page (combined effects, small samples, "I don't have the data") stay in the deck.
- **Imagery rules** (creative audit): product behaviour is the imagery; illustrations only from the house cartoon set (`/newsite/img/work/illustrated/`, `/assets/img/spots/`), on white, never on grey boxes; no painted composites with baked-in lettering (crop or redraw as a diagram instead).
- **Type tokens on every text element** (`--t-*`); a bare `span` inherits the page's 17px and won't scale.

## Process (per the presentation-design skill)

1. **Intent + outline + critique** → `docs/slides/<slug>.md` (same structure as the reference docs: intent table, argument table with job/headline/visual/composition per slide, critique passes for audience, editor, evidence and design, visual notes). Do this before building.
2. **Inventory visuals**: capture every demo of your case at two moments (see `stage/scripts` and the QA harness) and every image on the case page; note design sizes (table in `compositions.md`; read the demo source to confirm).
3. **Build** with `node stage/scripts/new-deck.mjs <slug> "<Title>" "<description>"`, then write the slides. 16:9 first, then design the 9:16 portrait version on purpose (portrait rules live in the deck CSS's portrait media query).
4. **Render and look**, at every size, as contact sheets and up close at 2× (`deviceScaleFactor: 2`), including a 1026×933 viewport (Aaron's browser), mid-animation frames, and each demo through a full loop. Fix, re-render, repeat until you'd be proud to show it. Read the screenshots with the Read tool; don't trust the harness alone (it can't see overlaps or ugliness).
5. **Evidence pass** against the case page.
6. Add the "View as a slideshow" button to `work/<slug>.html` (copy the exact `<a class="deck-link">` line from `work/price-adjustments.html`, change the href), placed after the hero `.deck` paragraph.

## Boundaries (you are one of six agents working in parallel, each in its own git worktree)

- **Do not edit** `slides.css`, `slides.js`, `stage/kit/**`, `stage/scripts/**`, `site.css`, other decks, or other cases' demos. Put everything your deck needs in `work/slides/<slug>.css` (scope rules to your slides if needed). If you believe a shared change is needed, implement it locally in your deck CSS and list it under "Proposed shared changes" in your report.
- **Demo fixes**: only your case's demos (prefix given in your task). Keep them faithful to the case page's purpose; check the case page tile still looks right after a change.
- **Building demos**: `cd stage && npx vite build` (rebuilds `assets/stage/` in your worktree and rewrites the loader filename in pages). That's fine for rendering, but **don't commit** `assets/stage/**` or loader-filename changes. Before committing: `git checkout -- assets/stage && git clean -fdq assets/stage`, then restore the loader name in any HTML you touched to the one on your base commit (`git diff` will show `mount-XXXX.js` changes; revert those lines, keep your own edits).
- **Setup in your worktree**: `ln -s /Users/aaron/Sites/abenjamin765.github.io/stage/node_modules stage/node_modules` (dependencies aren't in git). Serve the worktree on your assigned port: `python3 -m http.server <PORT> --bind 127.0.0.1` (run in the background from the worktree root). QA: `node stage/scripts/deck-qa.mjs <slug> --base http://127.0.0.1:<PORT>`. Headless Chrome needs the sandbox disabled for those commands.
- Commit only: `work/slides/<slug>.html`, `work/slides/<slug>.css`, `docs/slides/<slug>.md`, your demos' source under `stage/src/demos/`, and the deck-link edit in `work/<slug>.html`. One commit (or a few), message ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- The close slide's "Next case" links to the next case's **case page** (the coordinator relinks to slideshows later).

## Report back

- Slide list (headline, visual, composition), what you changed in demos and why, the evidence decisions, anything you deliberately left out, proposed shared changes, open questions for Aaron, QA results, and your commit hash.
