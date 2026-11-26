# Demo critique and refactor direction (round 3)

Reviewed on the real pages (white site, Inter) from filmed contact sheets of every hero loop and three time samples of every decision tile. Bar: Sketch's feature bento and the Stageshow gold examples. Each agent fixes the **global rules** in all of its demos, then the **per-demo notes** for its case.

## Global rules (apply to every hero and tile)

1. **Readable at the size people see.** Most UI text renders at 9–11px on the page. At design size, use body/row text ≥ 14px and titles ≥ 16px in heroes, and ≥ 13px in tiles. If that doesn't fit, crop tighter and show less product. Don't shrink text.
2. **The start frame and resting state must already tell the story.** Several loops spend most of their time on an empty or neutral state: blank thread tops, a closed menu, an empty field, a one-line JSON. The meaningful state should be on screen for at least 60% of the loop, and the first frame should never be mostly empty.
3. **Filler at the edges, never at the focus.** Gray placeholder bars are everywhere: whole cart rows, layer rows, object cards. Heroes get real but muted content (real product names and thumbnails, real assignment titles) with at most one filler row at a cropped edge. Tiles get at most one filler element.
4. **No muddy crossfades.** Never show two layers of text half-transparent on top of each other. This currently happens in the Home Depot fly-out/summary swap, the Shapes morph midpoint, and the Many Hats reset wash. Fade out fully (~120ms), then fade in, or mask or slide.
5. **No dead time, no parked cursor.** Cap payoff holds at about 2.5s. The cursor moves with intent, clicks, then leaves or moves to the next target. It never idles on a header or in a corner for seconds. Loop length: heroes 10–12s, tiles 6–8s.
6. **Composition:** the product surface fills at least two-thirds of the stage, anchored to and bleeding off one or two edges. No small cards floating in a big tinted field and no isolated card stuck in a corner. One focal point per frame.
7. **Motion language:** one ease, `cubic-bezier(0.23, 1, 0.32, 1)`. UI transitions take 200–350ms and layout moves 400–600ms. Stagger 40–60ms. Reorders use FLIP, so items travel and never swap. Height changes animate in one move with no intermediate jumps.
8. **The motion must show the decision in the tile title.** If someone muted the copy, the animation alone should say it.
9. Re-film with `--gate` at the shown width and 390. Then review the result **on the real page**: `http://127.0.0.1:4180/work/<case>.html` (static server already running), both the hero and `.bento`, before replying. Run `npx vite build` in `stage/` first so the page picks up your changes. Builds are fast, and only one agent should build at a time: if the build output errors because of another agent's half-written demo, wait 30s and retry.

## Home Depot (price-markdown, hd-*)

**Hero (price-markdown)**
- **Story contradiction:** while the fly-out is open it *replaces* the Order summary column, so the totals vanish during the edit. That is the opposite of the case's thesis, "keep the calculation next to the conversation." The fly-out must anchor beside the bulb row and overlay the item list area (lower rows). The Order summary stays visible the whole time, and its Adjustments line updates live as the amount is typed (or shows a ghost preview).
- At ~7s the fly-out fades out while the summary fades in, and their text overlaps. This goes away once the summary never leaves.
- Remove the black "Item stays in view" tooltip and its leader line pointing into filler. Use the orange left-edge highlight on the active row instead, as the tile does.
- Four of the five cart rows are gray bars and the bulb thumbnail is an outline glyph, so it reads as a wireframe. Use the real product photos the old case already has: `/newsite/assets/img/folio/project--price-adjustments/responsive/product-{bulb,thermostat,speaker,bridge,doorbell}-transparent.png-480.webp`. Import them by URL or copy them into the demo folder. Use real muted names and prices.
- Crop to three rows plus the summary and raise the text size.
- Timing target ~11s: menu 0–1s → fly-out 1.2s → reason 2.2s → amount 3.4s → Apply 4.6s → row and summary update 5.2s → hold to 7.5s → Remove via menu 8.5s → reset 10s.

**Tiles**
- **hd-anchor:** at rest there's one small row in the left 40% and the right 60% is empty tint. Make the row large and bleeding off the left edge. Keep the fly-out open for about 70% of the loop, close it briefly, and reopen it. Include the fly-out's item-preview line with the green "$5.00 discount (Damaged)". That is the actual design.
- **hd-language:** two of three samples are almost empty, just a gray bar and ⋮. Keep the menu open nearly the whole loop. The beat is "Apply ~~adjustment~~" turning into "Apply **markdown**" in place: strike, then roll. Show the real row name, not filler.
- **hd-rules:** the resting state is an empty "$ 0.00" field over filler bars. Start at "$45.00" and type "60.00" so the threshold crossing is the event. The notice and "Send for approval" should be visible for at least half the loop. Replace the "D" dot with a named chip, "Dana · Store manager". Delete the filler bars.
- **hd-reversible:** the concept works. Enlarge the row and summary, drop the second filler card, and let the ⋮ → "Remove markdown" menu be visible in one beat.

## Renaissance (assignment-hub, ra-*)

**Hero (assignment-hub)**
- **Layout glitch at ~11.7s:** collapsing leaves a tall empty white card and pushes "Overdue (2)" to the bottom of the stage. Animate the collapse height to the row height in one move.
- After expanding, nothing happens: the cursor parks on "Score" for 4+ seconds and the table is already sorted. Add the decision beat. The table opens in default order with mixed statuses. The cursor clicks the **Status** header, the "Not started" rows rise to the top via FLIP, and they get a brief soft tint that fades. Then hold.
- The table runs off the bottom with the last row cut mid-height. Crop on a row boundary or use a soft fade mask.
- The Overdue group is all filler. Give it real muted titles, like "Math Challenge: Area & Perimeter" and "Reading Activity: Bud, Not Buddy, Ch. 8", with due pills.
- Raise the text size. Consider cropping out the Skill Practice row in favor of a larger expanded card.

**Tiles**
- **ra-urgency:** it's driven by an invented toggle switch. Teachers don't flip a "group" switch, so remove it. Every row is a gray bar, so you can't see what is grouping. Use real short titles and due pills (Overdue in red, Due soon in amber). Rows travel into labeled groups with headers growing in, then dissolve back to the flat list. This is ambient, with no cursor needed.
- **ra-notstarted:** good. Have the cursor actually click the Status header; it currently sits at the bottom-right edge. Make the sort arrow visible.
- **ra-model:** the motion is almost invisible (a faint tint). Make alignment the beat. The cards start offset horizontally, like three products that don't match, then snap into a shared column grid. A small "Shared" label appears over Assigned/Due and "Product-specific" over the last column.
- **ra-api:** two-thirds of the loop is a one-line JSON next to an empty card showing "11/16". Keep the expanded state on screen most of the loop. The JSON grows line by line, inserting `students: [...]`, and each student object's row drops into the table as its line appears. Highlight the matching id/status pair.

## Shapes (shapes-trace, sh-*)

**Hero (shapes-trace)**
- The opening holds a small panel floating in a large white field for about 3s, with air on all four sides. Start larger and left-anchored, bleeding off the bottom, so it grows to the right into the window.
- **Morph midpoint is muddy:** both layers are half-transparent over gray. Run it in sequence: modeling content fades out fully in the first ~35% of the geometry move, and styling content fades in during the last ~35%. Only the surface color and size tween in between.
- The Explicit → "E" badge cause and effect is invisible, because the badge is already present when the list appears. After the morph, ring or pulse the "E" on Lanterns for ~600ms as the first beat.
- M → L is barely perceptible. Make L clearly larger (titles roughly 15 → 20px) and animate it.
- In List view about 60% of the white pane is empty (a void under the list). Add two muted rows or crop the window shorter.
- The cursor wanders to the bottom-right corner and idles. Keep it near the next target. Target ~12s.

**Tiles**
- **sh-types:** the three "representations" read as one stacked list. Make them visibly different shapes, side by side or staggered: a **Card** (art on top), a **List row**, and a **Table row**, with tiny labels. When song.Duration is turned on, the duration field should grow in visibly in each one, staggered with its connector pulse.
- **sh-boundaries:** good. Make the $28 → $32 change unmistakable: roll it plus a brief highlight. Draw a dashed "not linked" break between Product price and Line price, and pulse the lock when the catalog price changes.
- **sh-standards:** the Standard band is empty. Put an existing standard in it (e.g. "Button") so the ladder has context. The Song Card should travel up smoothly, and the Adopt → Adopted change happens on the same button. Remove the abrupt jumps.
- **sh-review:** pins 1 and 2 float outside the screenshot, and the screenshot card is mostly empty. Crop the screenshot to the song row. Place pins exactly on the title (1), the row's click area (2), "⋯" (3) and the "E" badge (4). When an interpretation is accepted, highlight its pin and list row as a pair.

## Many Hats (many-hats, mh-*)

**Hero (many-hats)**
- For the first ~3s the window is mostly empty, because the thread is anchored to the bottom with a huge blank top. Anchor the thread to the top, or crop the window to the content.
- The PR satellite is visible (dimmed) from frame one, which is clutter. Slide it in from the right on the build beat.
- The text is around 9px, which is far too small. Cut the word count: keep the artifact chips, shorten specialist descriptions to two or three words, and drop the scope-chip duplication. Then enlarge to at least 14px.
- **Reset:** the whole-window gray wash is muddy. Use a caused cut: click "New thread" in a sidebar, or scroll the thread up and out.

**Tiles**
- **mh-layers:** at rest the correction card sits clipped in the bottom-left corner, and the Skills and Knowledge layers are filler bars. Give each layer two or three real chips: Skills gets `map-product-flows` and `critique-product-decision`; Knowledge gets `Hold` and `Patron`. Animate the correction card's trip and its landing in Project. Make the lock gate read clearly as a gate the "Practice change" card stops at.
- **mh-critic:** in a third of the samples Allie's hat floats alone with no card. Keep the challenge card on screen for at least 70% of the loop.
- **mh-approval:** the hats are tiny (~20px). Enlarge them to 32px. Close the big gap between the copy and the list. The white card on the white tile needs a 1px border. Hold "Awaiting you" visibly while all three agree, then the cursor approves.
- **mh-objects:** the object cards contain filler bars. Give each one a real attribute line (Hold: `expires_at`, Pickup window: `48 h`) and raise the text size.
