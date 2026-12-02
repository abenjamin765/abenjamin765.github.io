# Rehearsal: gl-closure (the second hero moment: one decision, the business follows)

Gold: `payout-flow` (choreography with no cursor), `subscriptions` (a consequence lands somewhere else), `controls` (a Camera push-in).

**Scenario.** A legal (regulatory) closure of one store, the strongest implemented case of one decision reaching every part of the business. Every consequence is `activateClosure` in greenLoomv2 (`src/server/commands/storefront/manage-interruptions.ts`), one transaction; file references for each surface's copy are at the top of `index.tsx`.

| Shown | True because |
|---|---|
| Status pill Store open → Closed; red callout with reason, notice, starter, "Approvals to reopen: 0 of 2" | `shellStatus`, `interruptions-panel.tsx` |
| Storefront sign OPEN → CLOSED, amber banner with the store's notice, "Ordering is not available right now.", products still listed | `openSign`, `InterruptionBanner`, `storefront-view.tsx` |
| Cart: Check out → "Ordering is paused right now. Your cart is saved." | `cart.ts` (`blocked`), cart page |
| Inventory: "N reserved" lines go, Available rises, On hand unchanged | active StockReservations set to `released`; Available is calculated |
| Order card: "Needs review" + hold countdown → "Flagged by closure", action turns solid | `flagged_by_interruption_id`, `order-words.tsx`, `card.tsx` |
| Audit event `regulatory_close` with the five counts | the `audit(...)` call in `activateClosure` |
| Toast "Store closed. 3 stock holds released, 4 open orders flagged." | `storefront/actions.tsx` |

**Deliberately not shown:** cancelled orders (they are flagged, not cancelled), changed on-hand stock, a fulfilment flag (written, never displayed), a one-click reopen (two people, each with an authenticator code; flags and released holds stay after reopening). So the loop restarts on a cut.

**Liberties.** The app's first dialog (reason and shopper notice) is skipped: the film goes from "Start a legal closure" to the typed confirmation. The app has no screen that lists audit events, so the event is drawn as its stored record. The catch-up is staggered for reading. Panels are crops of the real screens (Pauses & closures, storefront, cart summary, one board card, the narrow stock list), sample data, fictional store.

**Composition.** Wide 960×620: the view starts pushed in (Camera, about 1.5×) on the admin panel, then pulls back to three columns: shoppers left, the decision in the middle with the audit event under it, operations right. The side panels come out from behind the decision. Each panel wears the closure's red ring for a beat as the closure reaches it. Compact 358×770: one column; the decision shrinks to its status and toast as the storefront, stock, order and audit event open beneath it (no cart, one stock row, the order card's head and signal only).

**Loop** (about 17s, `seen={0.6}`): 0 store open · 1.4 Start a legal closure, confirm dialog · 2.9 name typed · 4.3 Close: pill, callout, toast · 6.2 pull back · 8.1 storefront · 9.0 cart · 9.9 inventory · 10.8 order · 11.7 audit event · hold 3.4s · cut.

Gate: `rehearsal passed` at 1280 and 390. Lines left, looked at: `hard edge` on the "N reserved" lines as they fold away; `layout` on the scene inside the Camera view; `ss-count` strip lines (the kit's digit columns).

Not checked: Safari and Firefox, a real phone, dark theme.
