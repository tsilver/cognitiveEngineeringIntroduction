---
week: 8
turn: 4
prompt: prompts/04-audit-prompt.md
reviewed: versions/v3-draft.md
produced: lesson.md (v4)
date: 2026-11-22
note: Audit of the 2026-draft-2 redesign. The audit of the retired geopolitics version is in retired/v1-audit.md.
---

# Week 8 stress-test audit of draft v3

## Sourcing

1. **No Sources section.** Claims about benchmark contamination, selective reporting and judge-model biases come from specific research, and Part C's policy statements need the same sources the retired version used. **Fix:** cite Zheng et al. (2023) for position, verbosity and self-enhancement bias; Panickssery et al. (2024) for self-preference; a 2025 critique of benchmarking practice for contamination and selective reporting; and the US Action Plan, the AI+ Opinions and the 2026 open-weights landscape for Part C.

## Balance and the instructor's request

2. **Part C is too thin to do what the instructor asked.** The instructor asked to keep about five minutes on how the US and Chinese approaches are similar and different and how they relate to each country's political, economic and social context. v3 lists facts without context. **Fix:** within five minutes, give one sentence each on similarities (both treat AI as a strategic priority and support compute and energy buildout) and differences (state-guided planning with adoption targets and a large manufacturing base; private capital, large cloud businesses and a deregulatory federal stance), and say plainly that open-weights release serves adoption strategies in both countries. Frame it as context for a selection decision, with no verdict on either government.
3. **The data-jurisdiction point should be symmetric and precise.** **Fix:** state that running any open-weights model locally sends nothing to its developer, while any hosted service, American or Chinese, sends data to that host under its terms and jurisdiction (Week 4's "host, not license"). Add that institutional rules on origin vary and students should check their own institution's policy.

## Pacing realism

4. **No block objectives, no debrief split, a thin key, and checklist items without descriptors.** **Fix:** add them, matching earlier weeks.
5. **Part B lists judge biases but not mitigations.** **Fix:** add the standard mitigations: randomize order, control for length, use a judge from a different model family, and check the judge against a blind human sample.

## Liberal arts depth

6. **Evaluation is presented as a technical procedure.** It is an old humanities problem: teachers write rubrics, check whether two graders agree, and ask whether a test measures what they care about (validity). Researchers in fairness and technology studies now study benchmarking as a culture with its own incentives. **Fix:** add these connections to Part B.
7. **Case 3's numbers invite a statistical-literacy point the draft misses.** With 40 items, 90% and 94% differ by fewer than two answers; a small test set cannot distinguish small differences. **Fix:** add to the key: a small evaluation is good at catching unacceptable options and coverage gaps, not at ranking close ones.

## Prerequisite leaks

8. None. The chained pipeline appears only in the bridge.

## Overly obvious examples

9. **Case 1's choice looks careless.** **Fix:** make it look task-matched: she chose the model that ranked first on the leaderboard's "legal reasoning" category, which tests modern bar-exam questions, not 19th-century terms of art.
10. **Case 2 shows two biases; make all three visible.** **Fix:** the large model's summary was always shown first.

## Bridge

11. **The bridge is a single line.** **Fix:** extend Case 3: she plans a chain of three steps (classify, write catalog descriptions, cross-reference to the site database), each of which passed its own evaluation. Close on the Week 9 question: how do errors still travel between steps or agents, and where should you look to find where one began?
