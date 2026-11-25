# Decision-tile brief (shared by all four cases)

The designer wants each case study's "Key decisions" shown like Sketch's feature bento: a grid of tiles, each with a headline + 1–2 lines of copy (already in the HTML, NOT in your component) and a subtle looping product moment underneath that illustrates that ONE decision.

Read first: ~/.claude/skills/stageshow/references/bento.md, and the gold examples `bento`, `staggered-bento`, `opposite-corners`, `close-up`, `corner-chip` in ~/.claude/skills/stageshow/examples/.

## Slots
Each tile has `<div class="tile-stage" data-stage="NAME">` at the bottom of the tile. Build one demo per slot at `stage/src/demos/NAME/index.tsx` (default export), same mount system as before.
- Wide tile stage: **700 × 300** design size. Narrow tile stage: **340 × 300**.
- On phones every tile is full width: provide a `compact` design at **342** wide (≈300 tall).
- The tile supplies the ground (tinted gradient, white, or near-black #15161a) and rounded corners with overflow hidden. So: transparent stage background, NO plate, NO window floating with air on four sides. The product surface should hang off the bottom (and optionally one side) edge of the tile — crop like a feature card, the eye on the one control that tells the decision.
- Tile ground per slot is listed in your message; on dark tiles use the product's surface (light card on dark is fine) or the product's dark mode.

## Motion
Subtle, ambient, 6–10s loops: one small thing happens and resets with a cause. Cursor optional (use it where a press is the point). Keep it calmer than the hero demos. Poster = the decision's payoff state. Respect reduced motion (kit handles poster).

## Look
Use the SAME product look you built for this case's hero demo (reuse its CSS/tokens/parts by importing from your hero demo folder rather than duplicating where practical). Real words only on the focal element (≤4 strings per tile).

## Rules
Edit only your own new demo folders (and, if needed, export shared bits from your existing hero demo folder without changing its behavior). Preview with `npx vite --port <yours> --strictPort` from stage/ at `/?demo=NAME`; to preview at tile size wrap is fine as-is — the preview container sets width via `--w` (use `/?demo=NAME` and film with `--select '#example'`; set the stage's design width so it reads at 1:1). Film each with `--gate` at the shown width and at `--width 390` (outside sandbox for film only). Kill vite when done. Don't run `npm run build`. Reply with gate results per tile and one contact-sheet/poster path per tile.
