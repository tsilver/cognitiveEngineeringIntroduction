---
week: 7
turn: 2
prompt: prompts/02-audit-prompt.md
reviewed: versions/v1-draft.md
produced: lesson.md (v2)
date: 2026-11-16
---

# Week 7 stress-test audit of draft v1

## Sourcing and accuracy

1. **No Sources section, and two figures rest on secondary summaries.** The Microsoft Research *Joule* figures and the data center demand trend were taken from summaries, not the papers. **Fix:** add sources, mark secondary ones, and flag them for checking against the originals before teaching.
2. **The Google figure needs its boundary.** Google's 0.24 Wh counts the full serving system (idle machines, cooling, overhead); counting only active accelerators gives about 0.10 Wh. Without this, students cannot see why published numbers differ. **Fix:** add the two figures side by side. This is also the best illustration of the SCI idea that a number depends on what is counted.

## Pacing realism

3. **Blocks 2 and 3 have no stated objectives, and the synthesis has no debrief split.** **Fix:** add objectives and the 5/5 split.
4. **The Case 2 calculation needs time protected.** **Fix:** tell the instructor to allow three minutes of the pair time for arithmetic and put the answer on the board during the debrief.

## Prerequisite leaks

5. None. The rebound pattern is previewed only by name, with Week 10 named as the place it is examined.

## Liberal arts depth

6. **Costs are treated only as kilowatt-hours.** Water use and where data centers are sited fall on particular communities, a point that environmental humanities and policy students will raise. **Fix:** add one line on local costs, citing the water figure, without previewing Week 8's national strategies.
7. **The measurement question is philosophical as well as technical.** What counts inside a boundary is a choice with consequences, familiar from carbon accounting and from historiography of statistics. **Fix:** frame Part C's formula as a set of choices: which energy, which grid, which hardware, per what unit.

## Overly obvious examples

8. **Case 1 is too easy to dismiss.** A student using the biggest model to alphabetize looks careless. **Fix:** give her a reasonable motive drawn from Week 2: the titles include archaic spellings and about 40 Latin titles, and she feared the pull of the probable. The key then shows a proportionate design that addresses the real risk: a script for sorting and merging, and a human check of the Latin and archaic titles.

## Bridge

9. **The bridge is generic.** **Fix:** extend Case 3: the small local model in her pipeline is an open-weights model from a Chinese lab, and a committee member asks whether she should be using it. Close on whether it matters who built a model, and what different national strategies say AI is for.
