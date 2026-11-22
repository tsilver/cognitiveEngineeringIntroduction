---
week: 8
module: 3
version: v4
status: pilot-review
generatedBy: Claude Opus 5.5 (v3 from prompts/03-generation-prompt.md, revised per audit.md)
date: 2026-11-22
note: 2026-draft-2 redesign. Versions v1-v2 (geopolitics-centered) are retired and appear only in the version history.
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

**Objective:** Turn "the smallest adequate tool" from Week 7 into a question that needs evidence, and close Module 3.

- Read the bridge: how would you show that a smaller model is good enough for your task? Recall the committee member's two questions (4 min).
- Recall Week 4's three options: a small open-weights model on your own machine; an open-weights model on a cloud host; a large commercial model from a major provider. Week 7 added cost. Today adds evidence of quality (3 min).
- Close Module 3: proportionality means choosing the smallest option that is good enough, and "good enough" has to be shown, not assumed (3 min).

### Block 2. Conceptual Framing: Evidence for "Adequate" (15 minutes)

**Objective:** Give students a method for showing that a model is good enough for a task, an understanding of where common shortcuts mislead, and a short, balanced account of why model origin can matter.

**Part A. Leaderboards and task evaluations (4 min)**

- Public benchmarks and leaderboards rank models on fixed test sets. They are useful for building a shortlist, but critics of current practice point to known problems: test sets leak into training data (contamination), developers report favorable results selectively, and every benchmark measures someone else's task. Week 6's lesson applies: a measure that becomes a target stops measuring well.
- A **task evaluation** tests candidate models on examples drawn from your own material and scores them against your own standard. It answers the question a leaderboard cannot: is this model good enough for *this* work?

**Part B. Building a small evaluation (6 min)**

1. **Collect** 20–50 real examples from across the full range of your material, deliberately including the hardest cases (Week 2's rare names and period language; Week 4's code-switching).
2. **Define correct.** Write the answer, or a short rubric, for each item.
3. **Run** every candidate with the same harness (Week 3), so differences come from the model and not the instructions.
4. **Score**, ideally with two people working independently, and check how often they agree. If they rarely agree, the rubric needs work before the models do.
5. **Compare** scores against cost and energy (Week 7) and against the constraints of where the model runs (Week 4).

**Humanities connection.** None of this is new to teachers. Writing a rubric, checking whether two graders agree, and asking whether a test measures what we actually care about (what psychometricians call validity) are the problems of grading essays. Researchers who study technology and society now examine benchmarking itself as a culture with its own incentives.

**Models as judges.** A model can score other models' outputs, which saves time. Research on judge models has found three recurring biases: they tend to favor the answer shown first (position bias), longer answers (verbosity bias), and answers resembling their own (self-preference). Mitigations: randomize the order, control for length, use a judge from a different model family, and check the judge against a small blind sample scored by people.

**Part C. Origin as a selection constraint (5 min)**

- **Context, briefly.** Both the United States and China treat AI as a strategic priority and support the buildout of computing and energy for it. They differ in how. The 2025 US Action Plan emphasizes private investment, infrastructure, deregulation and exporting American AI, and it encourages open-weight models, while the leading US frontier models are mostly offered through their developers' own cloud services. China's 2025 "AI+" policy sets dated adoption targets across the economy, reflecting state-guided planning and a large manufacturing base, and many of the strongest open-weights models in 2026 come from Chinese labs. In both countries, releasing open weights also serves a strategy of wide adoption. Treat these as characterizations to test, not verdicts on either government.
- **What it means for a choice.** Running any open-weights model on your own computer sends nothing to its developer. Using any hosted service, American or Chinese, sends your text to that host under its terms and its country's laws (Week 4: host, not license). Some universities, agencies and companies restrict which models or hosts may be used, citing security or data-jurisdiction rules. Check your institution's policy, and record origin, license and host as columns in the decision, alongside quality and cost.

### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Objective:** Judge whether the evidence behind three model choices supports them, and turn the findings into a checklist for selecting a model.

**Setup (2 min).** Pairs. "Each student chose a model. Decide whether the evidence supports the choice."

#### Lab handout (constructed for teaching)

**Case 1. The Leaderboard Pick**

> A legal history student is summarizing 300 transcribed 1850s county court records of estate disputes. Wanting a model matched to legal material, she chooses the one ranked first in a popular leaderboard's "legal reasoning" category and runs it with extended reasoning. The summaries are fluent. Checking ten against the records, she finds that terms of art such as "dower" and "administrator de bonis non" have been paraphrased into modern language that changes their legal meaning. The leaderboard's legal category, she later learns, consists of modern bar-exam questions.

**Case 2. The Agreeable Judge**

> A women's history student compares a small local model and a large commercial model on summaries of 60 suffrage pamphlets. She asks the large model to score every summary from 1 to 10. In every pair the large model's summary is shown first. The judge prefers the large model's summaries 52 times out of 60. Before paying for the large model, she and a classmate score 15 pairs blind and find the two models equally accurate. The large model's summaries are about twice as long.

**Case 3. The Excavation Evaluation**

> An archaeology student must classify 2,000 pottery descriptions from excavation notebooks into the site's typology. The excavation agreement does not allow notebook contents to leave the project's computers. She builds a 40-item test set; she and the site director score answers independently and agree on 37. Results: small local model 90%, hosted open model 92%, large commercial model 94%. She chooses the local model and records the cost, energy estimate and the data restriction in a decision table. A spot check of notebooks from the 1970s, which use older type names, finds the local model correct on only 7 of 10. Her test set came entirely from the 2019 season.

**Instructor key (not on the handout)**

- **Case 1. A matched-looking benchmark is still someone else's exam.** "Legal reasoning" on modern bar questions says nothing about 19th-century terms of art. Ten records from her own material, scored before choosing, would have revealed the problem and might have favored a smaller or cheaper model. Connect to Week 2: rare period terms are pulled toward familiar modern ones.
- **Case 2. The judge had all three biases.** Position (always first), verbosity (twice as long) and self-preference (judging its own family). The blind human sample of 15 was the real evaluation; the judge's 52-of-60 was a measure of its preferences. Listen for students who propose the mitigations: randomize order, control length, use a different-family judge, check against people.
- **Case 3. Strong method, narrow coverage.** Two independent scorers agreeing on 37 of 40 shows the rubric works; the decision table records cost, energy and the data restriction; the local choice honors the excavation agreement. Two lessons remain. First, with 40 items, 90% and 94% differ by fewer than two answers: a small evaluation is good at catching unacceptable options and coverage gaps, not at ranking close ones. Second, a test set drawn from one season cannot vouch for notebooks with older type names, the same coverage problem as sampling only the start of a run.

#### Pair discussion (13 min)

1. **Case 1:** She tried to match the benchmark to her task. Why wasn't that enough, and what should she have done before choosing?
2. **Case 2:** Name every reason the judge might have favored the large model. What would a fair comparison have looked like?
3. **Case 3:** What did the evaluation get right? What can 40 items not tell you, and what did her test set miss?

#### Whole-class synthesis: Model Selection Evaluation Checklist (10 min)

Debrief each case for about a minute and a half (5 min), then build the checklist (5 min):

1. **Your task, your data:** Test on 20–50 examples from across the full range of your own material, including the hardest cases.
2. **Leaderboards shortlist; they don't decide:** Use public rankings to choose candidates, not winners.
3. **Judge the judge:** If a model scores, randomize order, control for length, use a different family, and check it against a blind human sample; check that two human scorers agree.
4. **Decide on the whole table:** Set the quality threshold first, then choose the smallest, cheapest and most private option that meets it, recording cost, energy, host, license and origin.

### Block 4. Exit Ticket & Week 9 Bridge (10 minutes)

**Exit ticket: Evaluation Plan (7 min).** For a task in any course where you might use AI, write three lines:

1. **Test items:** Which 20–50 examples would you use, and which are the hardest?
2. **Scorer:** Who scores them, against what rubric, and how will you check agreement?
3. **Threshold and constraints:** What score is good enough, and what else (cost, privacy, host, license, origin) limits the choice?

**Bridge to Week 9 (3 min).** Return to Case 3. Pleased with the result, she plans a three-step chain: one model classifies each description, a second writes catalog entries from the classifications, and a third cross-references the entries against the site database. She evaluates each step separately, and each passes. Ask: if every step passes its own test, can the chain still fail? Module 4 opens next week with how errors travel through multi-step and multi-agent work, and how to audit a trace to find where an error began.

**Closing bridge question:** Each step passed its own evaluation. How do errors still travel between agents, and where should you look to find where one began?

## Sources

- Zheng, L., et al. "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena." NeurIPS 2023 (Datasets and Benchmarks). https://arxiv.org/abs/2306.05685 (accessed 2026-11-22). Position, verbosity and self-enhancement biases; high agreement with humans despite them.
- Panickssery, A., Bowman, S. R., and Feng, S. "LLM Evaluators Recognize and Favor Their Own Generations." 2024. https://arxiv.org/abs/2404.13076 (accessed 2026-11-22).
- "Benchmarking is Broken" (position paper). arXiv:2510.07575, 2025. https://arxiv.org/abs/2510.07575 (accessed 2026-11-22). Contamination and selective reporting.
- Baack, S., Buschek, C., and Bohacek, M. "Unsteady Metrics and Benchmarking Cultures of AI Model Builders." FAccT 2026. https://doi.org/10.1145/3805689.3812240 (accessed 2026-11-22).
- The White House. "Winning the Race: America's AI Action Plan." July 23, 2025.
- State Council. Opinions on Deepening the Implementation of the "Artificial Intelligence+" Action (Guo Fa [2025] No. 11), August 2025; English translation by CSET, Georgetown University.
- Ertas. "The 2026 Open Source AI Model Landscape." 2026 (lab of origin of leading open-weights models).
