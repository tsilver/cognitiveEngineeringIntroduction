---
week: 2
turn: 2
prompt: prompts/02-audit-prompt.md
reviewed: versions/v1-draft.md
produced: lesson.md (v2)
date: 2026-11-16
---

# Week 2 stress-test audit of draft v1

## Pacing realism

1. **Block 2 is overloaded.** v1 introduces seven ideas in 15 minutes (tokens, prediction, temperature, attention, context window, degradation, two kinds of scale) plus a five-row, three-column table. Temperature is not needed for any lab case. **Fix:** cut temperature; reduce the table to four rows; give each part an explicit minute budget and one board demonstration.
2. **Block 3 has no debrief plan.** Week 1 splits the synthesis into a 5-minute case debrief and 5 minutes of checklist building, with listening cues. v1 jumps straight to a finished checklist. **Fix:** add the 5/5 split, an instructor key and "listen for" notes for each case.
3. **Reading load is uneven.** Case 3 is twice the length of Cases 1 and 2. **Fix:** tighten Case 3 to the decisions that matter and move narrative detail to the instructor key.

## Prerequisite leaks

4. **Case 3 edges into Week 3.** Asking for numbered premises with a source sentence for each is a structured-output request, which Week 3 teaches formally. Week 1's Case 3 already asked for a table, so a conversational version is acceptable, but the lesson should not present it as a technique. **Fix:** keep the request in plain conversational form and use the bridge to name structured instructions as next week's subject.
5. **"Extended reasoning mode" assumes a specific product feature.** Not every student will have access to one. **Fix:** describe it generically ("a setting that lets the model reason at length before answering") and allow "no AI" as an exit-ticket answer.

## Liberal arts depth

6. **No reconciliation with Week 1 vocabulary.** Week 1's Conflict vs. Structure criterion says organizing bounded text is a good use of computation. Case 1 shows that a bound of 120 pages is not much of a bound. **Fix:** add an explicit reconciliation in Block 2: Week 2 refines "bounded" to mean bounded in size and position, not just in topic.
7. **A cross-disciplinary connection is missing.** The position effect in long contexts resembles the primacy and recency effects in human serial-recall research, which psychology and education students will know. **Fix:** add it as an analogy, with a caveat that the mechanisms differ.
8. **The historical setting of Case 2 is inaccurate.** Quaker settlement in what became Clinton County, Ohio, dates from the early 1800s, after statehood, not the 1790s. **Fix:** redate the constructed letter to the 1810s and keep it labeled as constructed.

## Overly obvious examples

9. **Case 3 makes extended reasoning look like a fix.** In v1 the extended answer simply wins. That teaches the opposite of the checklist's fourth point. **Fix:** the extended answer catches the equivocation but also cites the wrong sentence for one premise, which the student finds only by checking the text.
10. **Case 2's name change is the only error.** One substitution is easy to spot once you look for it. **Fix:** keep the name change and add two quieter shifts ("are minded to" becoming "intend to", and the place name "Center" becoming "the Center"), so pairs have to read closely.

## Bridge

11. **The bridge is generic.** It should come from an unresolved problem in today's lab. **Fix:** close on Case 1: the student could not see which transcripts the model had actually checked. What if the instructions required the model to show that before answering?
