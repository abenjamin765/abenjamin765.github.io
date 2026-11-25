# Senior / Staff Product Design Portfolios: Best Practices (2025-2026)

Research for a senior-to-staff UX/product designer portfolio. Word budgets are my synthesis, not sourced numbers; sources do not give word counts.

## 1) Homepage / first screen

- **Audience first.** Reviewers are design managers, heads of design, or VPs who may spend seconds per portfolio. Put the most relevant work for the target role up front. [Dribbble/Figma recruiter Korin Harris]
- **Few, strong projects.** 3-5 detailed case studies. "Three strong, relevant projects beat twelve weaker or tangential ones." [NN/g; muz.li; Dribbble]
- **Work within one click.** Do not bury projects behind an "about me" section or a choose-a-project gate. [Dribbble]
- **Consistent preview tiles.** Equal-size project cards, each labelled with company, role, and medium. [Dribbble]
- **Identity and contact visible at top.** Title, positioning line, contact, resume. Reviewers should not hunt. [muz.li; Figma resource library]
- **Position the person, not just the work.** A one-line statement of what you do and for whom (e.g., Gabriel Valdivia's "Fractional Head of Design" intro with a four-point approach block, then five featured case cards, each with a one-line descriptor and a client testimonial). [gabrielvaldivia.com]
- **Skip gimmicks that slow scanning.** Avoid loaders, horizontal scroll, auto-advancing carousels. [Dribbble; creativelivesinprogress]

## 2) Case-study structure (recommended outline)

Built from NN/g's seven-part structure and the Dribbble and Figma guidance. Total target: roughly 1,000-1,500 words plus visuals for a senior piece; the homepage skim should take under 30 seconds.

| # | Section | Purpose | Word budget |
|---|---|---|---|
| 0 | Snapshot header | Company, your role, team, duration, medium, 1-line outcome | 40-60 |
| 1 | Problem / hypothesis | Why this mattered to the business and users; the stakes | 120-180 |
| 2 | Your role and ownership | What you personally decided vs. executed; who you partnered with (use "I" honestly) | 60-100 |
| 3 | Constraints and ambiguity | Technical, political, data gaps. Senior signal: messy problems | 100-150 |
| 4 | Options explored (incl. dropped) | 2-3 directions, why each was rejected. Show scraps and iteration | 250-400 |
| 5 | Solution and key decisions | The 2-4 pivotal decisions, each with a reason. Visuals lead | 150-250 |
| 6 | Outcome and impact | Behaviour, metric, or team/process change; qualitative is acceptable if honest | 100-150 |
| 7 | What you'd do differently | Short reflection; shows judgment | 40-80 |

Notes:
- Lead with impact and keep process high-level, with a few pivotal decisions. [LinkedIn-practitioner consensus; treat as heuristic]
- Explain why you did something more than what you did. [Figma guide, quoting Tammy Taabassum]
- For a deeper version, link a PDF rather than lengthening the page. [Dribbble]
- Under NDA: show process artifacts, redact identifiers, or recreate work in generic styling. [NN/g]

## 3) Visuals

**What works**
- **Process artifacts:** early sketches, whiteboard photos, research synthesis, option grids, decision matrices. NN/g: "the final screenshots only tell part of the story." [NN/g]
- **Annotated key screens** tied to a specific decision, not a sequence of every screen.
- **Before/after** comparisons, flows, or journey maps that show the change. [Dribbble; NN/g]
- **Short video or animated GIF** for interaction and motion work; document well-lit, high-res, not phone snaps. [muz.li]
- **One or two top-line context slides** before a video. [muz.li]

**Faux / stylized product UI vs. raw screenshots**
- Raw screenshots show what shipped but leak confidential data, carry visual noise, and hide the decision. Use them when the product is public and the screen is the point.
- Faux UI (recreated in generic or house styling, with the decision-relevant elements emphasized) is the NDA-safe fallback NN/g endorses ("recreate designs in generic styling") and lets you control focus, state, and motion.
- Process artifacts beat both for showing judgment. Use faux UI for the solution, process boards for the thinking.
- See the Stageshow section below for a concrete mechanism.

**What Stageshow is (benji.org/stageshow)**
- An agent skill (author appears to be Benji Taylor, from the `benjitaylor/skills` install reference; not stated outright on the page) for generating polished faux product UI: static or animated demos that look like real software.
- Workflow: pick medium and look, define the story, start from a gold example, build, film, check. Rules cover detail level, framing, hierarchy, and motion; every motion needs a cause.
- Kit: React components for stages, browser and Mac windows, phones, cursors, a push-in camera, and number/card motion. Scripts check frames (contact sheets), one-frame jumps, and text fit.
- Rendering: demos are drawn from state, a script advances one beat at a time, the cursor targets elements by name, most text is placeholder, and design tokens from a real product can set colours and type. Output is editable React.

**Stageshow-style approach (applied)**
- Build a stylised, cropped stage around one flow: a browser or app frame, placeholder text except the words that carry the story, a cursor that walks the decision path, and annotations.
- Use it for a 10-20 second loop per case study (hero) and a still for each key decision.
- Keep it honest: label recreations as illustrative, and keep motion caused by a user action.

## 4) Common mistakes

1. **Too many projects, or off-target ones.** Mixed industries and uneven quality signal lack of focus. [muz.li; Dribbble]
2. **Gallery, not story.** Big hero images and long screen sequences with no context. [muz.li]
3. **No ownership.** Overuse of "we"; reviewers cannot tell what you did. [creativelivesinprogress; Figma guide]
4. **Final-only.** No options, no dropped ideas, no iteration. [NN/g; Dribbble]
5. **No outcome.** Activity without change. Hard metrics help; honest qualitative outcomes are acceptable. [muz.li; Figma guide]
6. **Case studies too long.** Walls of text or stage-by-stage detail. [Dribbble; creativelivesinprogress]
7. **Portfolio not a design artifact.** Typos, poor type, broken mobile layout, slow load, hidden contact. [Dribbble; muz.li]
8. **Old work kept.** Drop years-old projects; use the résumé for history. [Dribbble]
9. **Wrong medium for role.** If strongest work is in another medium, make a labelled mockup in the target medium. [Dribbble]

## 5) Five exemplary portfolios (verified or Figma-curated)

1. **Gabriel Valdivia**, https://www.gabrielvaldivia.com/ - Steal: a clear positioning statement and approach block at the top, then five featured case cards each with a testimonial. Strong senior/fractional signal.
2. **Perry Wang**, https://perryw-2023.webflow.io/ - Steal: restrained "Selected Work" grid with client and year on every card, one-line summaries, and a visible resume link. Case-study page is detailed per Figma's curation (not verified by me).
3. **Conor O'Hollaren**, https://www.dotconor.com/ - Steal: case studies organized into named project phases, which makes process scannable. Featured in Figma's resource library.
4. **Marco Cornacchia**, https://www.marco.fyi/ - Steal: clickable prototypes embedded in case studies so the reviewer can test the decision flow. (Per Figma resource library; not fetched.)
5. **Pratibha Joshi**, https://www.pratibhajoshi.com/ - Steal: separating case studies from personal experiments in distinct card sections, with strong hierarchy. (Per Figma resource library; not fetched.)

Caveat: several of these are visual-led. Use them for layout and navigation ideas, not as a model for case-study depth. For depth, NN/g and the Figma guide are better guides.

## 6) Sources

- NN/g, UX Design Portfolios: https://www.nngroup.com/articles/ux-design-portfolios/ (fetched; primary)
- Dribbble, What Design Recruiters Look For in Your UI/UX Portfolio (Korin Harris, Figma recruiter): https://dribbble.com/resources/career/design-recruiter-portfolio-tips (fetched)
- Figma, Breaking in: A guide to landing your first product design role: https://www.figma.com/blog/breaking-in-a-guide-to-landing-your-first-product-design-role/ (fetched; framed for early career, applies to structure and depth)
- muz.li, Portfolio Mistakes Designers Still Make in 2026: https://muz.li/blog/portfolio-mistakes-designers-still-make-in-2026/ (fetched)
- UX Planet, Reviewing 50+ Portfolios: https://uxplanet.org/reviewing-50-portfolios-heres-what-i-ve-learned-31900451a645 (fetch returned 403; summary from search snippets only, not used for claims)
- Creative Lives in Progress, Six common portfolio mistakes (Feb 2026): https://creativelivesinprogress.com/articles/portfolio-mistakes-and-how-to-fix-them (fetch returned 403 or equivalent; snippet-level only)
- Figma resource library, portfolio website examples: https://www.figma.com/resource-library/portfolio-website-examples/ (fetched)
- Benji Taylor, Stageshow: https://benji.org/stageshow (fetched)
- Gabriel Valdivia portfolio: https://www.gabrielvaldivia.com/ (fetched)
- Perry Wang portfolio: https://perryw-2023.webflow.io/ (fetched)
- Lenny's Newsletter, "The design process is dead": https://www.lennysnewsletter.com/p/the-design-process-is-dead-heres-whats-replacing-it (paywalled; not used for claims)

Not verified: Simon Pan's site (404 on fetch); Lenny's portfolio-specific advice (none found).
