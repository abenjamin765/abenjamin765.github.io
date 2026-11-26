# Brief: bring one older case study to full parity

You own ONE case study. Bring it from the old design (`/newsite/<slug>.html`) to the new portfolio design at `/work/<slug>.html`, with the same structure, voice and motion quality as the four featured cases.

## Read first
1. `work/price-adjustments.html` and `work/classroom-assignments.html`, which are the template. Copy their exact structure, classes and head/footer: snapshot `dl.snapshot`, `section.chapter` blocks with `.label`, `.options` list, `.bento` of 4 `article.tile` with `data-stage`, `.metrics`, `.reflection`, `a.next-case`, plus the `og:*` meta tags.
2. Your old page `newsite/<slug>.html`. It is the **source of facts**. Keep every real fact: names, numbers, research methods, scope, what you shipped. Don't invent employers, people or outcomes beyond the rules below.
3. `stage/CRITIQUE.md` (global rules 1–9) and `stage/BENTO-BRIEF.md` (tile sizes, slots, rules). Both are binding.
4. Stageshow: `/Users/aaron/.claude/skills/stageshow/SKILL.md`, plus `references/craft.md`, `framing.md` and `motion.md`.

## Page rules
- **Sections, in order:** case hero (eyebrow · h1 as a plain-language outcome · deck) → `.hero-stage` with `data-stage="<prefix>-hero"` → snapshot (Role / Team / Timeline / Outcome) → The problem (open with the existing illustration from `newsite/img/work/illustrated/<slug>-hero-*.webp` as a `figure.spot`, or an existing research artifact) → Options explored (`.options`, 3 options, one `.chosen`) → Key decisions (`h2` + `.bento` of 4 tiles: wide, narrow, narrow, wide; grounds rotate `tint-blue`/`paper`/`dark`/`tint-sand`/`tint-orange`) → optional evidence section with an existing artifact image (storyboard, wireframe) → Outcome (`.metrics`, 3) → `.reflection` → `.next-case`.
- **Copy voice:** first person, plain, specific, no clichés, short sentences. Say what *you* did as opposed to the team. Each tile gets an h3 of 3–6 words and 1–2 sentences.
- **Metrics:** if the old page has real figures, use them. Otherwise use reasonable placeholders with no disclaimers. The designer will replace them.
- **Images:** reuse existing assets under `/newsite/assets/img/...` and `/newsite/img/...` with absolute paths. Use `loading="lazy"` with width and height set.
- **Next-case chain** across the five older cases: indeed-job-refresh → curbside-pickup → a-to-z-first-claim → green-loom → home-depot-design-leadership → indeed-job-refresh.
- Add the og/twitter meta like the template, pointing `og:image` at `/assets/og/<slug>.png`. I'll render those images.
- Don't edit `site.css`, `index.html`, other cases, or anything outside your own files. If you need a page-specific style, add a small `<style>` block in your page's `<head>`.

## Demo rules (hero + 4 tiles)
- **Folders:** each demo is its own folder `stage/src/demos/<prefix>-<name>/index.tsx`. Use your prefix for every folder. Shared bits for your case go in `<prefix>-hero/shared.tsx`.
- **Sizes:** the hero is 960×480 with a compact version at 358. Tiles follow BENTO-BRIEF (wide 700×300, narrow 340×300, compact 342).
- **Look:** use the real product's look, derived from your old page's screenshots and artifacts. Read those images. Keep content fictional where it's personal (customer names) and avoid real third-party logos other than the employer's own product context.
- **One focal object per frame.** Keep composition fixed: elements change in place and never relocate mid-loop or teleport at the seam. No muddy crossfades, and no floating cards with air on all four sides unless it's a single centered object. Use real muted content instead of gray filler where the eye lands. Text is ≥14px in the hero and ≥13px in tiles.
- **Loops:** hero 9–12s; tiles 6–8s. Use one ease, `cubic-bezier(0.23,1,0.32,1)`. Every reset needs a cause. The poster frame is the payoff state.
- **Preview and film:** run `npx vite --port <your port> --strictPort` in `stage/` and open `/?demo=<name>`. Film with `CHROME_PATH="$HOME/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing" node scripts/film.mjs "<url>" --select '#example' --gate --every 100`. Chrome needs `dangerouslyDisableSandbox: true` for film commands only. Gate at the shown width and at `--width 390`. Fix every `jump` line, then read the key frames yourself at full size.
- **Do NOT run `npx vite build`.** Five agents share `assets/stage`, so I'll build and review on the real page. Kill your vite server when done.

## Reply with
The page path; gate results per demo; the poster paths, one per demo; any facts you couldn't verify from the old page; and any placeholders you introduced.
