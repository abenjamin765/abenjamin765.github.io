# Rehearsal: price-markdown (round 7, the hero moment)

Gold: `payout-flow` (choreography with no cursor, a payoff that holds), `table-edit` (a value changes, then the total it feeds), `subscriptions` (one thing becomes a row, numbers follow).

One line of six $50.00 bulbs becomes five at $50.00 and one at $40.00 without leaving the order. Sample data; the order is only the bulbs, and tax is left out, so the totals read 300 − 10 = 290.

**Composition.** The order is one column, centered: cart header, its lines, the summary (6 items, Markdown, Order total, Place order). Wide (960×480): the order steps 192px left and the Apply markdown fly-out opens beside it, its pointer on the line. Compact (358×666): lines and summary are two panels and the fly-out opens between them, under the line. Everything that changes height is inside the centered column, so it grows from its middle.

**Loops** (about 14s; `seen={0.6}`: the first run waits until 60% of it is above the fold). No cursor: presses show on the control.

| t | Beat |
|---|---|
| 0 | Six at $50.00, Order total $300.00 |
| 1.2 | ⋮ pressed; the line takes the orange edge; the order steps aside, the fly-out opens |
| 2.4 | Qty (of 6) rolls 6 → 1 |
| 3.4 | "20" typed in Percent off; Dollars off $10.00 and New price $40.00 resolve together |
| 5.3 | Apply pressed; the unit slides out from under its line as a line of its own (qty 1), the line it left rolls 6 → 5, the pointer follows the unit |
| 6.0 | The new line strikes $50.00, takes $40.00 and "$10.00 discount (Damaged)" |
| 6.4 | Markdown −$10.00, then Order total $290.00 |
| 8.1 | The fly-out closes; the order returns to the middle and holds (about 2.8s) |
| 10.9 | Caused reset: the new line's ⋮ menu, Remove markdown. The price and totals roll back, the unit slides back under its line, 5 → 6 |

**Approval.** A $10.00 markdown is under the $50 threshold, so no approval step appears (the over-$50 hand-off is the `hd-rules` tile).

**Reduced motion / poster:** the resolved order (5 at $50.00, 1 at $40.00, −$10.00, $290.00). The stage carries a text description (`role="img"`).

**Elsewhere.** Home page card: on phones that card crops to 2:1, so inside a link the compact design hangs from the top. Slide deck title slide: compact design, `--ar-l: .5375`.

Gate: `rehearsal passed` at 1280 and 390 over a full loop and its seam, `--every 100`. Lines left, all looked at: `hard edge` on the new line (it comes out from under the line above, which is the layer on top, by design); `jump`/`settle snap`/`appears with no entrance`/`touching` on `ss-count` strips (the kit's digit columns, clipped by their windows); `jump` on the typed "20".

Not checked: Safari and Firefox, a real phone, dark theme.
