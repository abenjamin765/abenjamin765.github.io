# Rehearsal: price-markdown (round 3)

Gold copied: `table-edit` (an edit, then the total rolls), `share` (anchored popover + menu + Field + Roll), `hero-demo` (active-row highlight idea). Layout: wide hero, app frame a gutter in, bleeding off the bottom, no plate.

Round 3 changes (CRITIQUE.md): the Order summary never leaves; the form anchors under the bulb row and overlays the lower rows, and Adjustments rolls live as 5.00 is typed. The black "Item stays in view" tooltip is gone, replaced by the orange active-row edge. Real product photos (bulb, thermostat, speaker, bridge from the old case) and real muted rows, no filler bars. Text raised (rows 14.5-15px, titles 20-22px). Timing about 11s: menu 0-1s, form 1.2s, reason 2.2s, amount 3.4s, Apply 4.6s, hold, Remove via menu 8.5s, reset. One ease (0.23, 1, 0.32, 1). Compact (358x640): single column, summary becomes a sticky bottom bar that stays visible under the form.

Tiles share `hd-anchor/shared.tsx`: hd-anchor (row bleeding left, form open ~70% with the preview and green discount line, title row dropped to fit the tile), hd-language (menu open nearly all loop, the real row, "adjustment" struck then rolling to "markdown"), hd-rules (starts at $45.00, typing 60.00 opens the notice and "Send for approval" with the "Dana · Store manager" chip, no filler), hd-reversible (large row and summary, one row, Remove markdown then Apply markdown as the cause).

Gate: `rehearsal passed` for all five at the shown width and at 390. Non-gating lines remain: kit Field typing jump/settle snap; hd-rules "hard edge" on the chip text while its Collapse opens.

Not checked: dark theme, real device, long soak. hd-anchor compact is 342x450 (taller than the ~300 guide, the form needs the room); hd-reversible compact is 342x330.
