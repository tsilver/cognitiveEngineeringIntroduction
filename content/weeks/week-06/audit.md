---
week: 6
turn: 2
prompt: prompts/02-audit-prompt.md
reviewed: versions/v1-draft.md
produced: lesson.md (v2)
date: 2026-11-16
---

# Week 6 stress-test audit of draft v1

## Sourcing and accuracy

1. **Research findings are cited inline with no Sources section.** **Fix:** add full references for Self-Refine (Madaan et al., NeurIPS 2023), Reflexion (Shinn et al., NeurIPS 2023), the self-correction study (Huang et al., ICLR 2024) and RLAIF.
2. **The Goodhart quotation is misattributed.** The familiar line "when a measure becomes a target, it ceases to be a good measure" is the anthropologist Marilyn Strathern's 1997 generalization of the economist Charles Goodhart's 1975 observation about monetary targets. **Fix:** attribute correctly. The history is itself a useful humanities point: a principle that traveled from economics to anthropology to AI.

## Pacing realism

3. **Block 1 has no objective, and Block 3 has no debrief split.** **Fix:** add an objective and the 5/5 debrief and checklist split used in earlier weeks.
4. **Part C carries an extra concept (RLAIF) with no time.** It is in the original syllabus focus, so it stays, as one sentence that links training-time and run-time feedback.

## Prerequisite leaks

5. None. Tool calls and execution environments are this week's subject; the multi-agent material is held for Week 9; energy appears only in the bridge.

## Liberal arts depth

6. **The writing-pedagogy connection is asserted, not developed.** Composition research distinguishes surface editing from revision of ideas: Nancy Sommers (1980) found that student writers revised mostly at the level of words while experienced writers revised arguments and structure. Case 1's loop edited sentences five times and never revised its reading of Montaigne. **Fix:** add this to Block 1 and the Case 1 key.

## Overly obvious examples

7. **Case 2's fabricated citations are a familiar failure.** Students may spot it from the premise alone. **Fix:** make it harder: the two missing studies list real researchers and real journals with plausible titles, and one DOI resolves to a different, real article, so a quick click appears to confirm it. The lesson becomes about what counts as checking.

## Bridge

8. **The bridge states a cost without making it countable.** **Fix:** make it concrete: five rounds across 40 passages is at least 400 model calls (generator plus critic per round) to raise a fluency score. Ask whether the computation was proportional to the gain, which opens Module 3 and connects to Week 1's proportionality.
