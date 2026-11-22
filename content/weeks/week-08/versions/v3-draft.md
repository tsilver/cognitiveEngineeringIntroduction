---
week: 8
module: 3
version: v3
status: draft
generatedBy: Claude Opus 5.5 from prompts/03-generation-prompt.md
date: 2026-11-22
note: First draft of the 2026-draft-2 redesign. Versions v1-v2 (geopolitics-centered) are retired and kept in versions/ and retired/.
---

# Week 8: Right-Sizing the Model: Evaluations for Proportional Choice

## Session title options

**Primary (syllabus):** Right-Sizing the Model: Evaluations for Proportional Choice

**Alternatives:**

- Seminar: How Do You Know It's Good Enough?
- LMS module: Week 8: Evaluations and Model Selection
- Discussion-led: The Leaderboard Is Someone Else's Exam
- Short form: Prove "Adequate"

## Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | The committee's two questions from Week 7; the three deployment options as a choice to be made by evidence |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | Leaderboards vs. task evaluations; building a small test set; model-as-judge and its biases; model origin as a selection constraint |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three model-selection decisions (15 min), then a Model Selection Evaluation Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | An evaluation plan for a real task; preview Week 9 |

## Detailed instructor guide

### Block 1. Continuity, Framing & Norms (10 minutes)

- Read the bridge: how would you show that a smaller model is good enough for your task? Recall the committee member's two questions (4 min).
- Recall Week 4's three options: a small open-weights model on your own machine; an open-weights model on a cloud host; a large commercial model from a major provider. Week 7 added cost. Today adds evidence of quality (3 min).
- Close Module 3: proportionality means choosing the smallest option that is good enough, and "good enough" has to be shown, not assumed (3 min).

### Block 2. Conceptual Framing: Evidence for "Adequate" (15 minutes)

**Part A. Leaderboards and task evaluations (4 min)**

- Public benchmarks and leaderboards rank models on fixed test sets. They are useful for a shortlist but have known problems: test sets leak into training data (contamination), developers report favorable results selectively, and a benchmark measures someone else's task.
- A **task evaluation** tests models on examples from your own material, scored against your own standard.

**Part B. Building a small evaluation (6 min)**

1. Collect 20–50 real examples, including the hardest cases.
2. Write the correct answer or a rubric for each.
3. Run each candidate model with the same harness (Week 3).
4. Score. Ideally two people score independently and compare.
5. Compare scores with cost (Week 7) and constraints (Week 4).

Models can also be used as judges to score other models' outputs. Research shows judge models have biases: they favor the answer shown first (position bias), longer answers (verbosity bias), and answers in their own style (self-preference).

**Part C. Origin as a constraint (5 min)**

- Many of the best small open-weights models in 2026 come from Chinese labs; US policy encourages open-weight releases, while the frontier models of US companies are mostly offered through their own clouds.
- Both governments treat AI as a strategic priority. China's 2025 "AI+" policy sets adoption targets across the economy; the 2025 US Action Plan emphasizes leadership, infrastructure and deregulation.
- Practical point: some institutions restrict models by origin or require data to stay in a jurisdiction. Running an open-weights model locally sends no data to its developer; using any developer's hosted service sends data to that host.

### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Setup (2 min).** Pairs. "Each student chose a model. Decide whether the evidence supports the choice."

#### Lab handout (constructed for teaching)

**Case 1. The Leaderboard Pick**

> A legal history student is summarizing 300 transcribed 1850s county court records of estate disputes. She chooses the model at the top of a popular leaderboard, with extended reasoning. The summaries are fluent. Checking ten, she finds that terms of art such as "dower" and "administrator de bonis non" have been paraphrased into modern language that changes their legal meaning.

**Case 2. The Agreeable Judge**

> A women's history student compares a small local model and a large commercial model on summaries of 60 suffrage pamphlets. She asks the large model to score every summary from 1 to 10. It prefers the large model's summaries 52 times out of 60. Before paying for the large model, she and a classmate score 15 pairs blind and find the two models equally accurate. The large model's summaries are about twice as long.

**Case 3. The Excavation Evaluation**

> An archaeology student must classify 2,000 pottery descriptions from excavation notebooks into the site's typology. The excavation agreement does not allow notebook contents to leave the project's computers. She builds a 40-item test set; she and the site director score answers independently and agree on 37. Results: small local model 90%, hosted open model 92%, large commercial model 94%. She chooses the local model and records the cost, energy estimate and the data restriction in a decision table. A spot check of notebooks from the 1970s, which use older type names, finds the local model correct on only 7 of 10. Her test set came entirely from the 2019 season.

**Instructor key (not on the handout)**

- **Case 1.** The leaderboard measured someone else's task.
- **Case 2.** Verbosity and self-preference bias; the blind human check was the real evaluation.
- **Case 3.** Strong method; the test set did not cover the full range of material.

#### Pair discussion (13 min)

1. **Case 1:** What should she have done before choosing?
2. **Case 2:** Why did the judge favor the large model?
3. **Case 3:** What did the evaluation get right, and what did it miss?

#### Whole-class synthesis: Model Selection Evaluation Checklist (10 min)

1. **Your task, your data.**
2. **Leaderboards shortlist; they don't decide.**
3. **Judge the judge.**
4. **Decide on the whole table.**

### Block 4. Exit Ticket & Week 9 Bridge (10 minutes)

**Exit ticket (7 min).**

1. **Test items:** which examples?
2. **Scorer:** who scores, and how?
3. **Threshold and constraints:** what is good enough, and what else limits the choice?

**Bridge (3 min).** Next week: what happens when several models work together in a chain.
