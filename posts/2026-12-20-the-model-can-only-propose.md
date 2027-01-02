---
title: The model can only propose
description: Green Loom reads lab reports with a language model. How I designed the reader so a wrong value can’t arrive looking right.
date: 2026-12-20
image: /assets/og/green-loom.jpg
---

A lab report is the reason a hemp product can be sold. It says which batch was tested, when, and how much THC it holds. When [Green Loom](/work/green-loom/) turns that report into a listing, the store is making a claim to its customers. So before asking how accurate the model is, I wanted to ask a different question: what happens when it’s wrong?

## The dangerous mistake is the one that looks right.

Every value the model reads goes to a person before it’s used. That person will catch anything the software tells them to look at. What they can miss, late on a long shift, is a wrong value that arrives looking right.

So the number I care about most is confident errors: values that are wrong or made up and weren’t flagged. The goal is zero. A value the model leaves blank costs someone a minute of typing. A wrong value marked as certain can end up on a shelf.

## The model quotes its source, and the software checks it.

For each field, the model returns the value, the page, the words it read the value from and (if it wasn’t sure) one sentence saying why: “Two batch numbers are printed; this one is under Sample.” That sentence is written for the person reviewing, not as a confidence score.

Then the software checks the model, the same way a careful colleague would.

- Are the quoted words really on that page of the report?
- Does the value appear in those words, or did a decimal slip on the way?
- Is the expiry after the test date, and could a lab have printed these THC figures?
- Is a per-serving figure being passed off as the whole package?

If any check fails, the field is marked for review, with a sentence saying what didn’t match. If a value doesn’t parse at all, it’s dropped and the reviewer types it. The model never gets to fill a gap with a guess.

## Design choices I made along the way

**The model reads text, not the PDF.** A model can look at a PDF directly, but then nothing it quotes can be checked. Giving it the same page text the software checks against means every quote can be traced.

**It never does arithmetic.** Gummies are often tested per serving. Multiplying by servings per package needs the label, not the report, so the model reports what’s printed and says so.

**It can’t publish.** This was true before the model arrived. A reading becomes a proposal, a person with publishing rights approves it, and the system checks the rules again when they do.

## What’s next

Next I’m running it on real reports from flower, concentrates and gummies, and putting the review screen in front of the people who will use it.

I’ll write up what it gets wrong, too.
