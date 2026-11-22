---
week: 4
turn: 2
prompt: prompts/02-audit-prompt.md
reviewed: versions/v1-draft.md
produced: lesson.md (v2)
date: 2026-11-16
---

# Week 4 stress-test audit of draft v1

## Sourcing and prerequisite leaks

1. **Part C previews Week 8 and is unsourced.** v1 states that Chinese labs release most top-ranked open models, which is a national-strategy observation scheduled for Week 8, and gives no sources for any 2026 capability claim, violating the sourcing rule. **Fix:** keep one hedged, sourced sentence on the narrowing gap; mention which labs lead only as a fact to return to in Week 8, without analysis; add a Sources section.

## Pacing realism

2. **Part A is six definitions with nothing to look at.** **Fix:** add a one-minute board calculation that makes quantization concrete: at 4-bit precision a weight takes half a byte, so an 8-billion-parameter model needs roughly 4–5 GB of memory and fits on a laptop, while a 120-billion-parameter model needs about 60 GB and does not.
3. **Block 1 does not reconcile with Week 3.** **Fix:** add one line: a harness still applies wherever the model runs; today changes the machine, not the instructions.

## Liberal arts depth

4. **"Open" is treated only technically.** Humanities students know "open access" and "open archives," which promise availability to readers. Open weights promise availability of the model, not of the training data and not privacy for users. **Fix:** add this distinction to Part A as a short discussion prompt.
5. **The research-ethics stakes are implicit.** Case 1 involves a review-board protocol and Case 2 letters naming living people. **Fix:** in the key, connect Case 1 to informed consent (participants agreed to specific handling of their words) and Case 2 to archival privacy practice for third parties named in donated papers.

## Overly obvious examples

6. **Case 2's argument is a strawman.** "It's open, so nothing is hidden" is easy to reject. **Fix:** make the club diligent in the wrong place: they read and documented the model's open license in their project plan, but the hosting service's retention terms were on a separate page nobody read.

## Bridge

7. **The bridge is not drawn from the lab.** **Fix:** extend Case 3: the department now wants the tagging pipeline to run every night on newly scanned charters and email results to faculty without anyone pressing enter. Close on what changes when a model no longer waits for a person.
