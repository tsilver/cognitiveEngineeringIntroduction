---
week: 3
turn: 2
prompt: prompts/02-audit-prompt.md
reviewed: versions/v1-draft.md
produced: lesson.md (v2)
date: 2026-11-16
---

# Week 3 stress-test audit of draft v1

## Accuracy

1. **"Deterministic" is wrong.** v1 says a structured output "makes the output deterministic." Week 2 taught that generation is probabilistic; a required format makes outputs more consistent in shape, not fixed in content. The syllabus phrase "deterministic constraints" invites the same misreading. **Fix:** say "consistent in shape," and add a sentence in Block 2 that explicitly corrects the word.

## Pacing realism

2. **Part A lists seven terms in seven minutes with no demonstration.** **Fix:** group the components into three (standing instructions, examples, required output with a validation step) and add a 3-minute live rewrite of Week 2's archive request as a harness, which also serves continuity.
3. **Block 3 has no debrief plan or instructor key.** The Week 1 exemplar and Week 2 both split the synthesis 5/5 with listening cues. **Fix:** add the key and the split.

## Prerequisite leaks

4. None found. JSON-style schemas and tags are this week's subject; no tool calling, agents or local models are required. Keep the exit ticket explicitly code-free.

## Liberal arts depth

5. **Case 3's 1938–1946 gap is presented without its significance.** Ownership gaps in those years are the central problem of Nazi-era provenance research, which museums address under the 1998 Washington Conference Principles. **Fix:** give the instructor that context in the key, so the gap reads as the most consequential line rather than a technicality.
6. **The "standardized form" analogy is undeveloped.** Historians and sociologists have long examined how forms and census categories shape what can be recorded. Case 2's schema does the same thing. **Fix:** make this connection in Block 2 and in the Case 2 key.

## Overly obvious examples

7. **Case 3 is flawless.** A perfect example teaches that a validation step guarantees accuracy. **Fix:** one of the two citations she checks points to the wrong page; the evidence list is itself model output.
8. **Case 2's quote failure needs a design cause.** As written, the paraphrased quotes look like random error. **Fix:** make the cause visible in the key: the schema asked for a "supporting_quote" but never required verbatim text with a location, so the field could be filled with anything quote-shaped.

## Bridge

9. **The bridge is generic.** **Fix:** add a detail to Case 3 (two letters from a private family archive, shared under a confidentiality agreement, pasted into a commercial chatbot) and close on the question it raises: where did those letters go, and does the model have to run on someone else's computer?
