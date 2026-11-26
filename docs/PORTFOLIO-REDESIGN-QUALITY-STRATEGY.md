# Portfolio redesign quality strategy

## Acceptance targets

1. A recruiter can identify the designer's specialty and open three proof paths from the first viewport.
2. Every case declares status and evidence type without relying on visual implication.
3. Flagships, working papers and briefs have meaningfully different pacing.
4. Quantitative claims sit beside their scope or attribution limit.
5. The home page requires no stage JavaScript.
6. Static content remains readable if case-study JavaScript fails.
7. All internal file and fragment targets resolve.
8. Pages have no duplicate IDs or horizontal viewport overflow at 390 px.
9. Focusable controls remain keyboard-reachable and labeled.
10. Price and Classroom interactive proofs still change state and can reset.
11. Images load without broken resources and include intrinsic dimensions where used on the redesigned home.
12. Desktop and mobile render review covers the home, all nine cases and the not-found route.

## Verification passes

- Source: HTML5 parsing, duplicate IDs, fragment targets, local assets, CSS balance and `git diff --check`.
- Render: 1440 × 900 and 390 × 844, overflow, headings, image failures, console errors and representative screenshots.
- Interaction: price markdown apply/reset; classroom before/after comparison.
- Performance proxy: home script inventory and image loading behavior.
- Independent critique: final review against the direction and the twelve acceptance tests.

## Evidence policy

- **Direct:** a measured product or study outcome with stated scope.
- **Combined:** a program or service result that cannot be attributed to interface work alone.
- **Qualitative:** observed or reported behavior without an invented magnitude.
- **Directional:** a probe used to prioritize work, not to claim customer or business validation.

## Recorded result · 2026-11-26

- All 11 routes returned successfully at 1440 × 900 and 390 × 844.
- No tested route had horizontal viewport overflow or a broken rendered image.
- Home loaded with 0 scripts and 0 stage mounts.
- Price loaded only its demo script; a $15 markdown updated the discount and order total, then reset to $0.
- Classroom loaded only its two demo scripts; the comparison changed from After to Before and exposed the correct panel.
- Green Loom and Shapes retained their bounded explanatory stages; the other seven case studies are static-first.
- Representative home, flagship, working-paper and brief screenshots were visually inspected.
- A deep-link clearance issue under the sticky header was found during review and fixed with an 88 px scroll margin.
- Source checks passed after the fix: HTML parsing, duplicate IDs, fragment targets, local files, balanced CSS and `git diff --check`.

The only observed HTTP miss was the browser's implicit `/favicon.ico` request; the site has no root ICO declaration. It does not affect page content, navigation or the portfolio acceptance tests.
