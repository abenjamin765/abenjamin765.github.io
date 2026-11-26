# Rehearsal: price-markdown (round 5, one fixed composition)

Gold: `close-up` (one control large), `corner-chip` / `overlap` (chip on the form's corner), `table-edit` (edit, then totals roll).

One fixed composition, nothing moves, resizes or unmounts for the whole loop: the bulb row card bleeding off the left (orange active edge), the Apply markdown form anchored to it by the caret, the Adjustments / Order total chip on the form's lower-right corner. Only content changes in place, and every changing line (the $45.00 slot, the green discount line, the Applied label) has its space reserved from frame 0.

Loop (~8.5s): 0.6 click Amount and type 5.00 (value box has a fixed width, tabular figures: no per-character shift); 1.5 preview strikes $50.00 left to right, "each" hands over to "$45.00 each" with no overlap, green discount line reveals; chip Adjustments rolls to ($30.00), Order total 250ms later; 3.0 cursor presses Apply, the same button morphs to "Applied ✓" and the row updates in place (poster state); cursor rests off to the side; 6.3 caused reset in place: click Amount, select-all highlight, Delete, everything rolls back, button back to "Apply". The last frame equals the first.

Compact (358x716): the same fixed stack (row, form, chip).

Gate: `rehearsal passed` at 960 and 390, also filmed at --every 100: no jump, settle-snap or lands-on-a-transform lines.

The kit's own `.ss-phone` CSS (stage/kit/phone.css, messages.css, parts/Row.css) is outside this demo; the demo folders contain none.
