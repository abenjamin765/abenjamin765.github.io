# Asset provenance inventory

**Date:** November 26, 2026
**Purpose:** Record the provenance status of every image asset used on the redesigned portfolio. This inventory is not a production deployment record; it is a reference for future edits to ensure any new asset introduced into the site carries a clear provenance label.

---

## Provenance labels used in this inventory

| Label | Meaning |
|---|---|
| **Original project artifact, [year].** | Sourced directly from the project's design files, production code, or archived deliverables. |
| **Portfolio reconstruction from original design; sample data.** | Recreated from the original design for portfolio purposes; data shown is not production data. |
| **Conceptual diagram created for this case study from verified project facts.** | New visual made for the case study; based on verified facts, not an original project artifact. |
| **Current working prototype; not a shipped customer interface.** | Screenshot from a current working prototype or staging environment. |
| **Demo store data.** | Interface shown with sample data that does not represent real customer data. |

---

## Labeled assets (provenance stated in figcaption)

| Asset | Page | Label | Verification |
|---|---|---|---|
| `/newsite/assets/img/folio/project--price-adjustments/markdown-iterations.png` | Price Adjustments | Portfolio reconstruction from original design; sample data | ✅ Labeled in figcaption |
| `/newsite/assets/img/folio/project--price-adjustments/responsive/product-*.webp` (6 files) | Price Adjustments | Portfolio reconstruction from original design; sample data | ✅ Labeled in figcaption |
| `/newsite/assets/img/folio/project--assignment-management/responsive/teacher-current-state-storyboard-v1.png-1536.webp` | Classroom Assignments | Portfolio reconstruction from original design; sample data | ✅ Labeled in figcaption |
| `/newsite/assets/img/folio/project--assignment-management/comparison-icons/*.svg` (4 files) | Classroom Assignments | Portfolio reconstruction from original design | ✅ Labeled in figcaption |
| `/newsite/assets/img/folio/project--assignment-management/demo-icons/*.svg` (7 files) | Classroom Assignments | Portfolio reconstruction from original design | ✅ Labeled in figcaption |
| `/newsite/assets/img/folio/project--curbside-pickup/responsive/app-pickup-notifications.jpg-1100.webp` | Curbside Pickup | Portfolio reconstruction from original design; sample order data | ✅ Labeled in figcaption |
| `/newsite/assets/img/folio/project--curbside-pickup/responsive/hero-curbside.png-1100.webp` | Curbside Pickup | Portfolio reconstruction from original design; sample order data | ✅ Labeled in figcaption |
| `/newsite/assets/img/folio/project--curbside-pickup/responsive/two-sides-of-the-same-wait-v3.png-1100.webp` | Curbside Pickup | Conceptual service timeline created for this case study from the verified field-research sequence | ✅ Labeled in figcaption |
| `/newsite/assets/img/folio/project--job-refresh/responsive/screen-refresh.png-1600.webp` | Indeed Job Refresh | Portfolio reconstruction from original design; sample job data | ✅ Labeled in figcaption |
| `/assets/img/greenloom/product-tour.mp4` | Green Loom | Current working product · demo store data · not yet a customer outcome | ✅ Labeled in figcaption |
| `/newsite/img/work/illustrated/green-loom-hero-v2.webp` | Green Loom | Conceptual diagram from pre-release audit | ✅ Labeled in figcaption |

---

## Assets needing provenance review (no figcaption label)

### Spot illustrations

| Asset | Pages | Classification | Action needed |
|---|---|---|---|
| `/assets/img/spots/aaron.webp` | index.html | Illustrated portrait | Review: is this an original commissioned illustration? Label as "Commissioned illustration; not a project artifact" if so. |
| `/assets/img/spots/many-hats.webp` | index.html; many-hats.html | Illustration: designer with hat rack | Review: original or reconstructed? If original, add "Original project illustration, [year]." If reconstructed, add reconstruction label. |
| `/assets/img/spots/price-adjustments.webp` | 404.html | Illustration: associate with receipt | Review: original or reconstructed? If original, label accordingly. |
| `/assets/img/spots/shapes.webp` | index.html | Illustration: switch card connected to product rows | Review: original or reconstructed? If original, label accordingly. |
| `/assets/img/spots/thumb-a-to-z-first-claim.webp` | index.html | Case thumbnail | Review: original or reconstructed? |
| `/assets/img/spots/thumb-curbside-pickup.webp` | index.html | Case thumbnail | Review: original or reconstructed? |
| `/assets/img/spots/thumb-home-depot-design-leadership.webp` | index.html | Case thumbnail | Review: original or reconstructed? |
| `/assets/img/spots/thumb-indeed-job-refresh.webp` | index.html | Case thumbnail | Review: original or reconstructed? |

### Case study thumbnails

| Asset | Page | Classification | Action needed |
|---|---|---|---|
| `/newsite/img/work/illustrated/classroom-thumbnail-v1.webp` | index.html | Case thumbnail | Review provenance. |
| `/newsite/img/work/illustrated/green-loom-thumbnail-v2.webp` | index.html | Case thumbnail | Review provenance. |
| `/newsite/img/work/illustrated/price-adjustments-thumbnail-v1.webp` | index.html | Case thumbnail | Review provenance. |

### Character roster (Many Hats)

| Asset | Page | Classification | Action needed |
|---|---|---|---|
| `/assets/hats/allie.png` through `/assets/hats/sentry.png` (13 files) | many-hats.html | Character illustrations | Review: are these original commissioned illustrations or portfolio reconstructions? Label accordingly. |

### Program imagery

| Asset | Page | Classification | Action needed |
|---|---|---|---|
| `/newsite/img/story/responsive/ux-meow.png-1600.webp` | home-depot-design-leadership.html | UX MEOW cat logo illustration | Review: original program asset or portfolio recreation? Label accordingly. |

---

## Summary

| Category | Count | Status |
|---|---|---|
| Labeled assets (provenance stated in figcaption) | 27 | ✅ Accepted |
| Spot illustrations needing review | 8 | ⚠️ Deferred |
| Case thumbnails needing review | 3 | ⚠️ Deferred |
| Character illustrations (Many Hats) | 13 | ⚠️ Deferred |
| Program imagery | 1 | ⚠️ Deferred |
| **Total assets needing review** | **25** | |

---

## Resolution protocol

When these assets are reviewed, update the relevant HTML figcaption elements with one of the provenance labels defined above. If the provenance is unknown, apply the default:

> "Portfolio reconstruction from original design; sample data."

Do not label any asset as "Original project artifact" unless the original source file or production deliverable can be verified.

---

## Deferred: Résumé/source reconciliation

The final review requires that the home page title, specialty, project chronology, status labels, and all public metrics be checked against the current résumé (`/newsite/assets/Aaron-Benjamin-Resume.pdf`). This reconciliation has not been documented. It should be completed before publication to ensure the portfolio does not introduce a stronger claim than the résumé or source evidence supports.

**Action:** Compare the following résumé elements against the portfolio implementation:
- Title: "Staff product designer for complex systems"
- Specialty: complex systems, AI-assisted design, operational workflows
- Role targets: Staff and Principal IC
- Project chronology (organizations, roles, timeframes)
- Status labels (shipped, pre-launch, prototype, etc.)
- All public metrics (32%, 41%, 18%, 90%, etc.)

Record findings in a reconciliation note.
