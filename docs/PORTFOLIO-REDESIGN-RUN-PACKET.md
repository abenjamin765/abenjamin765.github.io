---
id: run-packet-portfolio-redesign
type: run-packet
status: accepted
date: 2026-11-26
owner: liza
related_objects: [portfolio, case-study, evidence-asset, job-target]
related_evidence: [portfolio-creative-audit, applied-job-description-corpus]
related_decisions: [operability-field-guide-direction, tiered-story-hierarchy]
expected_artifacts: [direction, interface-direction, challenge, slice-report, quality-strategy]
---

# Portfolio redesign run packet

## Outcome

Implement the high-impact recommendations in `docs/PORTFOLIO-CREATIVE-AUDIT.md` so the portfolio distinguishes Aaron as a Staff/Principal designer who makes complex, rule-heavy work operable. Preserve factual project history, evidence limits, accessibility, responsive behavior, and internal-link integrity. Re-review the completed rendered experience at desktop and mobile widths.

## Risk classification

- **Uncertainty:** medium; the audit sets direction, but new story forms must be composed in code.
- **Reach:** entire production portfolio.
- **Reversibility:** high; static-site changes remain version controlled.
- **Data sensitivity:** low, with strict prohibition on inventing historical artifacts, quotes, research, or outcomes.
- **Operational risk:** low; no deployment is authorized.

## Owners and sequence

| Order | Owner | Artifact or decision | Depends on |
| --- | --- | --- | --- |
| 1 | Liza / Echo | Direction: story hierarchy, positioning, and case-specific narrative rules | Creative audit and job corpus |
| 2 | Allie | Independent challenge: overclaiming, template drift, and hiring-signal gaps | Audit and direction |
| 3 | Iris | Interface direction: tokens, home composition, evidence labels, responsive modules | Direction and challenge |
| 4 | Finn | Slice report: implement global shell, home, case hierarchy, narrative modules, and diagrams | Accepted direction/interface direction |
| 5 | Sentry | Quality strategy and rendered verification | Implemented site |
| 6 | Liza / Allie | Final reconciliation and re-review | Verification evidence |

## Human gates

- Deployment, publication, external messaging, commits, and pull requests require separate authorization.
- New historical imagery, quotes, collaborator names, or evidence claims require verified source material or explicit user confirmation.

## Expected artifacts

- `direction`
- `interface-direction`
- `challenge`
- `slice-report`
- `quality-strategy`

## Completion evidence

- Production home and nine case-study routes render at 390 px and 1440 px without page-level overflow.
- Internal production links and résumé resolve.
- Shipped/current/prototype status and evidence provenance are explicit.
- Home uses a tiered story hierarchy and a specific operability thesis.
- Flagship stories no longer share one complete narrative sequence.
- Dense demonstrations retain keyboard access and reduced-motion behavior.
- A final audit records remaining evidence debt and any recommendations intentionally deferred.
