---
week: 8
module: 3
version: v5
status: draft-3-review
edition: 2026-draft-3
title: "Right-Sizing the Model: Test Before You Choose"
---

# Week 8: Right-Sizing the Model: Test Before You Choose

## Session title options

**Primary (syllabus):** Right-Sizing the Model: Test Before You Choose

**Alternatives:**

- Seminar: How Do You Know It's Good Enough?
- LMS module: Week 8: Evaluations and Choosing a Model
- Discussion-led: The Leaderboard Is Someone Else's Exam
- Short form: Prove "Good Enough"

## Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | The committee's two questions from Week 7; the three ways to run a model as a choice to make by evidence |
| 0:10–0:25 | 15 min | 2. New Ideas | Leaderboards compared with your own evaluation; building a small test; AI grading AI and its biases; where a model comes from as a factor in the choice |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs judge three choices of model (15 min), then build a Model Choice Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Plan the evaluation you will run in Week 9 |

## Detailed instructor guide

### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Turn Week 7's "smallest tool that does the job" into a question that needs evidence, and set up next week's hands-on evaluation.

- Read the bridge: how would you show that a smaller model is good enough for your task? Recall the committee member's two questions (4 min).
- Recall Week 4's three options: a small open model on your own computer; an open model run by a hosting company; a large commercial model from one of the big AI companies. Week 7 added cost. Today adds evidence of quality (3 min).
- Place the week (3 min). Right-sizing means choosing the smallest option that is good enough, and "good enough" has to be shown, not assumed. Today you learn the method. Next week, Week 9, you run it on your own material.

### Part 2. New Ideas: Evidence for "Good Enough" (15 minutes)

**Objective:** Give students a method for showing that a model is good enough for a task, an understanding of where common shortcuts mislead, and a short, balanced account of why a model's origin can matter.

**A. Leaderboards and your own evaluation (4 min)**

- A **benchmark** is a public test; a **leaderboard** ranks models on it. They are useful for building a shortlist. But critics of current practice point to known problems: test questions leak into training data ("contamination"), companies report favorable results selectively, and every benchmark measures someone else's task. Week 6's lesson applies: a measure that becomes a target stops measuring well.
- An **evaluation** is a small test you build from your own material to see whether a model does your task well enough. It answers the question a leaderboard can't: is this model good enough for *this* work?

**B. Building a small evaluation (6 min)**

1. **Collect** 20–50 real examples from across the full range of your material. Deliberately include the hardest cases (Week 2's rare names and old-fashioned language; Week 4's switching between languages).
2. **Define correct.** Write the answer, or a short rubric, for each item.
3. **Run** every candidate model with the same instructions (Week 3), so differences come from the model and not the instructions.
4. **Score**, ideally with two people working separately, and check how often they agree. If they rarely agree, fix the rubric before judging the models.
5. **Compare** scores against cost and energy (Week 7) and against what limits where the model can run (Week 4).

**Connection to teaching.** None of this is new to teachers. Writing a rubric, checking whether two graders agree, and asking whether a test measures what we actually care about (what test designers call validity) are the problems of grading essays. Researchers who study technology and society now examine benchmarking itself as a culture with its own incentives.

**AI grading AI.** One AI model can score another model's answers, which saves time. Research on AI graders has found three repeated biases: they tend to favor the answer shown first, longer answers, and answers that resemble their own writing. Ways to reduce them: shuffle the order, control for length, use a grader from a different company's family of models, and check the grader against a small sample that people score without knowing which model wrote what.

**C. Where a model comes from (5 min)**

- **Context, briefly.** Both the United States and China treat AI as a national priority and support building the computing power and energy it needs. They differ in how. The 2025 US Action Plan emphasizes private investment, building data centers, reducing regulation and exporting American AI, and it encourages open models, while the leading US models are mostly offered through their makers' own cloud services. China's 2025 "AI+" policy sets dated targets for using AI across the economy, reflecting state-guided planning and a large manufacturing base, and many of the strongest open models in 2026 come from Chinese labs. In both countries, releasing open models also serves a strategy of wide adoption. Treat these as descriptions to test, not verdicts on either government.
- **What it means for a choice.** Running any open model on your own computer sends nothing to its maker. Using any hosted service, American or Chinese, sends your text to that host under its terms and under the laws of its country (Week 4: host, not license). A model's **license** is the set of terms that say what you may do with it. Some universities, agencies and companies limit which models or hosts may be used, citing security or which country's laws cover the data. Check your institution's policy, and record origin, license and host as columns in your decision, alongside quality and cost.

### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Judge whether the evidence behind three choices of model supports them, and turn what you find into a checklist for choosing a model.

**Setup (2 min).** Pairs. "Each student chose a model. Decide whether the evidence supports the choice."

#### Lab handout (constructed for teaching)

**Case 1. The Excavation Evaluation**

> An archaeology student must sort 2,000 pottery descriptions from excavation notebooks into the site's system of pottery types. The excavation agreement doesn't allow notebook contents to leave the project's computers. She builds a 40-item test; she and the site director score the answers separately and agree on 37. Results: small model on the project's computers 90%, hosted open model 92%, large commercial model 94%. She chooses the small model and records the cost, energy estimate and data restriction in a decision table. A spot check of notebooks from the 1970s, which use older type names, finds the small model correct on only 7 of 10. Her test items came entirely from the 2019 season.

**Case 2. The Leaderboard Pick**

> A legal history student is summarizing 300 transcribed 1850s county court records of estate disputes. Wanting a model matched to legal material, she chooses the one ranked first in a popular leaderboard's "legal reasoning" category, and runs it with long thinking time. The summaries are fluent. Checking ten against the records, she finds that legal terms such as "dower" and "administrator de bonis non" have been paraphrased into modern language that changes their legal meaning. The leaderboard's legal category, she later learns, is made of modern bar-exam questions.

**Case 3. The Agreeable Grader**

> A women's history student compares a small model on her own computer and a large commercial model on summaries of 60 suffrage pamphlets. She asks the large model to score every summary from 1 to 10. In every pair, the large model's summary is shown first. The grader prefers the large model's summaries 52 times out of 60. Before paying for the large model, she and a classmate score 15 pairs without knowing which model wrote which, and find the two models equally accurate. The large model's summaries are about twice as long.

**Instructor key (not on the handout)**

- **Case 1. Strong method, narrow coverage.** Two separate scorers agreeing on 37 of 40 shows the rubric works; the decision table records cost, energy and the data restriction; the small model honors the excavation agreement. Two lessons remain. First, with 40 items, 90% and 94% differ by fewer than two answers: a small evaluation is good at catching options that aren't good enough and gaps in coverage, not at ranking close ones. Second, test items drawn from one season can't vouch for notebooks with older type names. This is the strongest design, and it comes first this week.
- **Case 2. A matched-looking benchmark is still someone else's exam.** "Legal reasoning" on modern bar questions says nothing about 19th-century legal terms. Ten records from her own material, scored before choosing, would have revealed the problem and might have favored a smaller or cheaper model. Connect to Week 2: rare old terms are pulled toward familiar modern ones.
- **Case 3. The grader had all three biases.** It saw its own answers first every time, they were twice as long, and they came from its own family [position, verbosity and self-preference bias]. The blind human sample of 15 was the real evaluation; the grader's 52 of 60 measured its preferences. Listen for students who propose the fixes: shuffle the order, control length, use a different family, check against people.

#### Pair discussion (13 min)

1. **Case 1:** What did the evaluation get right? What can 40 items not tell you, and what did her test items miss?
2. **Case 2:** She tried to match the benchmark to her task. Why wasn't that enough, and what should she have done before choosing?
3. **Case 3:** Name every reason the grader might have favored the large model. What would a fair comparison have looked like?

#### Whole-class checklist (10 min)

Debrief each case for about a minute and a half (5 min), then build the **Model Choice Checklist** (5 min):

1. **Your task, your material:** Test on 20–50 examples from across the full range of your own material, including the hardest cases.
2. **Leaderboards make a shortlist; they don't decide:** Use public rankings to choose candidates, not winners.
3. **Check the grader:** If an AI grades, shuffle the order, control for length, use a different family, and check it against a sample people score blind. Check that two human scorers agree.
4. **Decide on the whole table:** Set the pass mark first. Then choose the smallest, cheapest and most private option that meets it, recording cost, energy, host, license and origin.

### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: evaluation plan for Week 9 (7 min).** Choose a task from one of your other courses this term where you might use AI. Pick material you are allowed to give an AI tool: your own notes, published or public-domain texts, or course readings, not other people's private data. Write three lines, and bring the material next week:

1. **Test items:** Which 20 examples will you bring, and which are the hardest?
2. **Scoring:** What counts as correct for each, and who will score with you?
3. **Pass mark and limits:** What score is good enough, and what else (cost, privacy, host, license, origin) limits the choice?

**Before Week 9.** Run your 20 items through two models, one smaller and one larger, using the same instructions for both. Copy the answers into the evaluation worksheet, label the models "A" and "B" in a random order, and keep a private note of which is which. Don't score them yet: a classmate will score them blind. **[PLACEHOLDER: which two models students can use, such as a campus AI service and a free hosted open model, and an alternative for students without access.]**

**Bridge to Week 9 (3 min).** Return to Case 1. With 40 items, she could tell that all three models were close, but not which was best, and her items missed the older notebooks. Ask: how many items, from where, would make you confident enough to choose? Next week is a working session. Each of you runs your evaluation on your own material, compares results with classmates, and writes down what your test can and can't tell you.

**Closing bridge question:** How many test items, from where, would make you confident enough to choose a model?

## Sources

- Zheng, L., et al. "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena." NeurIPS 2023 (Datasets and Benchmarks). https://arxiv.org/abs/2306.05685 (accessed 2026-11-22). Position, verbosity and self-enhancement biases; high agreement with humans despite them.
- Panickssery, A., Bowman, S. R., and Feng, S. "LLM Evaluators Recognize and Favor Their Own Generations." 2024. https://arxiv.org/abs/2404.13076 (accessed 2026-11-22).
- "Benchmarking is Broken" (position paper). arXiv:2510.07575, 2025. https://arxiv.org/abs/2510.07575 (accessed 2026-11-22). Contamination and selective reporting.
- Baack, S., Buschek, C., and Bohacek, M. "Unsteady Metrics and Benchmarking Cultures of AI Model Builders." FAccT 2026. https://doi.org/10.1145/3805689.3812240 (accessed 2026-11-22).
- The White House. "Winning the Race: America's AI Action Plan." July 23, 2025.
- State Council. Opinions on Deepening the Implementation of the "Artificial Intelligence+" Action (Guo Fa [2025] No. 11), August 2025; English translation by CSET, Georgetown University.
- Ertas. "The 2026 Open Source AI Model Landscape." 2026 (lab of origin of leading open-weights models).
