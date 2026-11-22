# Week 8 Development Record

Full record of how the current Week 8 lesson was produced: every filled prompt (generation, audit and, from edition 2026-draft-3, the plain-language rewrite), the research notes, the audit findings and the latest draft before its audit. The final lesson is in the Week 08 Lesson Plan document.

## Prompt: 03-generation-prompt


You are designing a 60-minute university lesson plan for the liberal arts course "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts."

#### Reference Attachments
1. Attached Syllabus: Use this for the 12-week sequence, prerequisite boundaries, and overarching course themes.
2. Attached Week 1 Guide ("Beyond the Oracle"): Match this exact formatting, tone, depth, pacing structure, and pedagogical rigor.

#### Required Lesson Design Methodology
- **Temporal Architecture (60 Minutes / 4 Blocks):**
  - **0:00–0:10 (10 min) — Block 1: Continuity, Framing & Norms:** Connect from the prior week's bridge, situate today in the 12-week arc, and set a non-moralizing, inquiry-first stance.
  - **0:10–0:25 (15 min) — Block 2: Conceptual Framing:** Define core terms, include a multi-dimensional comparative Markdown table (avoiding false binaries), and reconcile terminology with other modules.
  - **0:25–0:50 (25 min) — Block 3: Subtle Applied Lab & Criteria Synthesis:** 15-minute pair critique of 3 realistic, nuanced liberal arts artifacts/cases (comparing subtle failure modes against well-engineered workflows) + 10-minute whole-class synthesis into a 4-point decision/design checklist.
  - **0:50–1:00 (10 min) — Block 4: Exit Ticket & Next-Week Bridge:** 7-minute structured 3-line student application + 3-minute closing bridge into next week's topic.
- **Pedagogical Rules:**
  - Anchor all examples in humanities/social science inquiry (do not reuse case topics listed in the Continuity Log below).
  - Never require students to use concepts or technical mechanics taught in later weeks of the syllabus.
  - Include ready-to-print text/artifacts for all 3 lab cases, 3 numbered pair-discussion questions, and a 4-point synthesis checklist.
  - Propose 1 primary syllabus-ready lesson title and 3–4 stylistic alternatives at the top.
  - [ADDED 2026-draft-1] Any claim about a current product, study or policy must come from a source retrieved for this lesson; list those sources at the end with access dates.
  - [ADDED 2026-draft-1] Constructed artifacts (invented transcripts, letters, documents) must be labeled as constructed for teaching.

#### Continuity Log (Prior Weeks)
- **Incoming Bridge from Last Week:** How would you show that a smaller model is good enough for your task?
- **Prior Checklists Established:** Week 1: Computation vs. Human Judgment: Accountability; Productive Friction; Conflict vs. Structure; Negative Constraints | Week 2: Context Economy: Relevance over Volume; Position; The Probable vs. the Particular; Deliberation Matched to the Task | Week 3: Harness Design: Separate rules from material; Examples illustrate, not define; Every schema needs an exit; Evidence before verdict | Week 4: Deployment Fit: Data first; Host, not license; Capability where it matters; Inheritance | Week 5: Delegation Boundaries: Read, write, send, spend; Voice; Totals, not just actions; Coverage | Week 6: Feedback Loop Design: External grounding; Proxy watch; Stop rules; Change log | Week 7: Compute Proportionality: Smallest adequate tool; Count the multiplier; Trigger on change, not on the clock; Estimate and disclose
- **Case Topics Already Used (Do Not Repeat):** Sophocles, Antigone; Causes of the 1848 revolutions; Definitions of liberty in primary sources; Factory-closure oral-history interviews; 1810s Quaker merchant letter (constructed); Hume, Enquiry, Section IV Part II; Peer essay feedback with a rubric (education, writing); Framing in legislative floor speeches on a farm bill (political science); Provenance of a 19th-century painting with a 1938-1946 gap (art history); Code-switched community interview transcripts under a review-board protocol (anthropology); Town newspapers and donated family letters naming living descendants (local history, archives); Morphological tagging of medieval Latin charters (classics); Campus literary magazine submissions (creative writing, editing); Thesis research trip to a state archive with grant budget (history); City council agenda monitoring for the campus newspaper (journalism, civic life); Translating Montaigne's Essais (French literature, translation studies); Annotated bibliography on rural broadband and civic participation (sociology); 1880s wheat price tables from market reports (economic history); Index of 19th-century hymn titles (religious studies); Always-on monitoring of state water-policy news (political science); 1930s Soil Conservation Service field reports (environmental history)

#### Target Session Specification
- **Week & Title:** Week 8: Right-Sizing the Model: Evaluations for Proportional Choice
- **Syllabus Focus:** Choosing among a local open-weights model, an open-weights model on a cloud host, and a hyperscaler frontier model by evidence: public benchmarks and leaderboards vs. task-specific evaluations; building a small test set and rubric; model-as-judge and its biases; weighing quality against cost, energy, privacy, license and origin.
- **Session Goals:** (1) Design a small, task-specific evaluation (20-50 items, rubric, human scoring) to compare model options on a humanities task. (2) Choose the smallest adequate option by weighing evaluation results against cost, energy, privacy, license and model origin, and explain why leaderboard rank may not predict fitness for a task. (3) In about five minutes, place model origin in context: how US and Chinese political, economic and policy settings shape which models are offered, and why institutions may restrict by origin or data jurisdiction.

- **Prerequisite boundary:** Do not require multi-agent pipelines or trace auditing (Week 9), identity or liability (Week 10), or full workflow design (Week 11). Reuse Week 4 deployment options and Week 7 cost measures without re-teaching them.
- **Forward commitment from earlier weeks:** Keep the geopolitics to about five minutes, framed as model origin, license and data jurisdiction as practical selection constraints, with sources from several vantage points and no editorializing.
- **Edition adjustment:** 2026-draft-2: replaces the geopolitics-centered Week 8 (retired v1-v2) by instructor decision of 2026-11-22; keeps about five minutes of geopolitics framed as a practical selection constraint.

Generate the complete Session Title Options, 4-Row Overview Table, and Detailed Instructor Guide.


## Prompt: 04-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.


## Prompt: 05-d3-rewrite-prompt


You are revising one week of the 60-minute university lesson plan for "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts" for the Wilmington College Honors 15-week edition (2026-draft-3).

#### Source
- The current Instructor Guide for this week: content/weeks/week-08/lesson.md (edition 2026-draft-2, v4).
- The course word list, approved by the instructor: content/lexicon/lexicon.json.
- The Draft 3 syllabus: content/syllabus.md.

#### What to change
1. Rewrite all student-facing text in plain language: slides, handouts, cases, discussion questions, checklist and exit ticket. Follow the word list: use the plain wording for every "replace" term; define each "keep" term in plain words the first time it appears in the course, and gloss it if it appears before the week that teaches it.
2. Follow the writing rules in the word list: one idea per sentence, about 25 words or fewer; no stacks of three or more nouns; verbs over nouns made from verbs.
3. Instructor-only notes may keep a technical term once, in brackets, so the instructor can connect to the literature.
4. Renumber every week reference for the 15-week schedule: Weeks 1-8 keep their numbers; Draft 2 Weeks 9, 10, 11 and 12 become Weeks 10, 11, 12 and 13; Week 9 (Run Your Evaluation) and Weeks 14-15 (Oral Defenses) are new.
5. Use the plain block names: 1. Recap and Today's Question; 2. New Ideas; 3. Lab: Try It, Then Build a Checklist; 4. Exit Ticket and Next Week.

#### What to keep
- The four-block 60-minute structure and its timings, the three lab cases and their instructor key, the 3 pair-discussion questions, the 4-point checklist, the exit ticket and the closing bridge question.
- Every fact, source and citation. Do not add new factual claims; if a sentence cannot be simplified without changing its meaning, keep the meaning.
- Labels marking constructed artifacts as constructed for teaching.
- The liberal arts depth: cross-disciplinary connections stay, in plain words.

#### This week
- **Week 8 (Draft 3): Right-Sizing the Model: Test Before You Choose**
- **Syllabus entry:** **Week 8. Right-Sizing the Model: Test Before You Choose.** Choosing by evidence among an open model on your own computer, an open model hosted by a company and a large commercial model. Goals: design a small evaluation on your own material (test items, a rubric, your own scoring) to find the smallest model that does the job; explain why a leaderboard rank may not predict how well a model does your task, and how AI graders can be biased; weigh results against cost, energy, privacy, license and where the model comes from. A short segment looks at where models come from: how US and Chinese policy and economic settings shape which models are offered, and why institutions may restrict models by origin or by which country's laws cover the data.
- **Incoming bridge (from the previous week):** How would you show that a smaller model is good enough for your task?
- **Week-specific changes:** Week 8 teaches evaluation, benchmark/leaderboard and license, and introduces AI grading AI. Replace 'threshold', 'judge model/LLM-as-judge', 'self-preference bias', 'data jurisdiction', 'smallest adequate', 'hyperscaler'. Title 'Right-Sizing the Model: Test Before You Choose'. Keep the five-minute geopolitics segment (instructor decision 2026-11-22). Students now run their evaluation in Week 9, so the exit ticket becomes a plan they bring to Week 9; the bridge now leads to Week 9 (Run Your Evaluation), and the Week 8 to Week 10 bridge (errors between agents) moves to Week 9. Bridge from Week 7 now builds on Case 1 (Tiered Setup).

Output the complete revised Instructor Guide.


## Prompt: 06-d3-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.

[ADDED 2026-draft-3] Also check the draft against the approved course word list (content/lexicon/lexicon.json, checked by scripts/lint_lexicon.py): no replaced terms in student-facing text, kept terms defined at first use, and every week reference renumbered for the 15-week schedule.


## Research notes


## Week 8 research notes (redesign)

### Judge models
- Zheng et al., "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena" (arXiv:2306.05685; NeurIPS 2023 D&B): all LLM judges tested showed strong position bias, most favoring the first position; verbosity bias; the paper also reports high agreement between strong LLM judges and humans despite these limits.
- Panickssery et al. (2024): self-preference; judges favor their own generations.
- 2026 work (arXiv:2604.23178) compares nine debiasing strategies across judge models from four provider families; mitigation by order randomization and length control is standard practice (e.g., length-controlled win rates, Dubois et al. 2024).

### Benchmarks and leaderboards
- "Benchmarking is Broken" position paper (arXiv:2510.07575): data contamination increasingly inevitable with trillion-token corpora; selective reporting by developers.
- "Pitfalls of Evaluating Language Models with Open Benchmarks" (arXiv:2507.00460): models trained on public test sets top leaderboards but fail on paraphrased tests.
- Baack, Buschek and Bohacek, "Unsteady Metrics and Benchmarking Cultures of AI Model Builders," FAccT 2026: benchmarking as a culture; Goodhart's law.

### Part C (geopolitics, five minutes)
- Reuses retired sources: US AI Action Plan (July 23, 2025; encourages open-source/open-weight; exporting the American AI stack); State Council AI+ Opinions (Aug 2025; adoption targets for 2027/2030/2035); Ertas 2026 on lab origin of leading open-weights models.
- Institutional restrictions by origin or jurisdiction stated generally; no specific rule cited.

### Arithmetic
- 40 items: 90% = 36 correct, 94% = 37.6; difference under two items. Rater agreement 37/40 = 92.5%.


## Audit findings


## Week 8 stress-test audit of draft v3

### Sourcing

1. **No Sources section.** Claims about benchmark contamination, selective reporting and judge-model biases come from specific research, and Part C's policy statements need the same sources the retired version used. **Fix:** cite Zheng et al. (2023) for position, verbosity and self-enhancement bias; Panickssery et al. (2024) for self-preference; a 2025 critique of benchmarking practice for contamination and selective reporting; and the US Action Plan, the AI+ Opinions and the 2026 open-weights landscape for Part C.

### Balance and the instructor's request

2. **Part C is too thin to do what the instructor asked.** The instructor asked to keep about five minutes on how the US and Chinese approaches are similar and different and how they relate to each country's political, economic and social context. v3 lists facts without context. **Fix:** within five minutes, give one sentence each on similarities (both treat AI as a strategic priority and support compute and energy buildout) and differences (state-guided planning with adoption targets and a large manufacturing base; private capital, large cloud businesses and a deregulatory federal stance), and say plainly that open-weights release serves adoption strategies in both countries. Frame it as context for a selection decision, with no verdict on either government.
3. **The data-jurisdiction point should be symmetric and precise.** **Fix:** state that running any open-weights model locally sends nothing to its developer, while any hosted service, American or Chinese, sends data to that host under its terms and jurisdiction (Week 4's "host, not license"). Add that institutional rules on origin vary and students should check their own institution's policy.

### Pacing realism

4. **No block objectives, no debrief split, a thin key, and checklist items without descriptors.** **Fix:** add them, matching earlier weeks.
5. **Part B lists judge biases but not mitigations.** **Fix:** add the standard mitigations: randomize order, control for length, use a judge from a different model family, and check the judge against a blind human sample.

### Liberal arts depth

6. **Evaluation is presented as a technical procedure.** It is an old humanities problem: teachers write rubrics, check whether two graders agree, and ask whether a test measures what they care about (validity). Researchers in fairness and technology studies now study benchmarking as a culture with its own incentives. **Fix:** add these connections to Part B.
7. **Case 3's numbers invite a statistical-literacy point the draft misses.** With 40 items, 90% and 94% differ by fewer than two answers; a small test set cannot distinguish small differences. **Fix:** add to the key: a small evaluation is good at catching unacceptable options and coverage gaps, not at ranking close ones.

### Prerequisite leaks

8. None. The chained pipeline appears only in the bridge.

### Overly obvious examples

9. **Case 1's choice looks careless.** **Fix:** make it look task-matched: she chose the model that ranked first on the leaderboard's "legal reasoning" category, which tests modern bar-exam questions, not 19th-century terms of art.
10. **Case 2 shows two biases; make all three visible.** **Fix:** the large model's summary was always shown first.

### Bridge

11. **The bridge is a single line.** **Fix:** extend Case 3: she plans a chain of three steps (classify, write catalog descriptions, cross-reference to the site database), each of which passed its own evaluation. Close on the Week 9 question: how do errors still travel between steps or agents, and where should you look to find where one began?


## Audit findings (Draft 3 plain-language rewrite)


## Week 8 audit (Draft 3)

1. **Structural change for the 15-week schedule.** Week 8 no longer closes Module 3 or leads into failure modes. Students now run their evaluation in Week 9. **Changes made in the draft:** Part 1 says the method is taught today and run next week. The exit ticket became an evaluation plan for Week 9: bring 20 examples. The bridge now builds on Case 1's coverage problem ("how many items, from where?"). The Draft 2 bridge about errors travelling between agents moves to the end of Week 9.
2. **Safety gap in the new exit ticket.** Asking students to bring their own material to an AI tool next week could lead some to bring other people's private data (interview transcripts, classmates' work). **Fix:** the exit ticket and slide now say to pick material you are allowed to give an AI tool: your own notes, published or public-domain texts, or course readings.
3. **Obvious lab examples.** In Draft 2 the strongest design, the Excavation Evaluation, was Case 3. **Fix, made in the draft:** it is now Case 1, and the bridge builds on it. The Agreeable Judge became "The Agreeable Grader" (Case 3).
4. **The five-minute segment on model origin.** Kept at five minutes, as the instructor decided on 2026-11-22. It describes similarities and differences between US and Chinese policy settings in plain words, frames them as "descriptions to test, not verdicts", and ends with practical selection advice. No change in balance or claims.
5. **Plain language.** "Task evaluation", "test set", "threshold", "judge model", "self-preference bias", "data jurisdiction", "frontier" and "harness" replaced. The three grader biases are described in plain words, with the research names in the instructor key. "Validity" stays, glossed as what test designers call it. Checklist renamed "Model Choice Checklist".
6. **Facts and sources.** All claims and the seven sources are unchanged from Draft 2.
7. **Added after drafting Week 9.** Running two models on 20 items doesn't fit inside Week 9's 25-minute lab. **Fix:** a "Before Week 9" step asks students to run both models at home, copy the answers into the worksheet labeled A and B in random order, and keep the key private, so a classmate can score blind in class. A placeholder asks the instructor to name the two models students can use and an alternative for students without access. The v5 final snapshot was updated to match.


## First draft (v5)


## Week 8: Right-Sizing the Model: Test Before You Choose

### Session title options

**Primary (syllabus):** Right-Sizing the Model: Test Before You Choose

**Alternatives:**

- Seminar: How Do You Know It's Good Enough?
- LMS module: Week 8: Evaluations and Choosing a Model
- Discussion-led: The Leaderboard Is Someone Else's Exam
- Short form: Prove "Good Enough"

### Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | The committee's two questions from Week 7; the three ways to run a model as a choice to make by evidence |
| 0:10–0:25 | 15 min | 2. New Ideas | Leaderboards compared with your own evaluation; building a small test; AI grading AI and its biases; where a model comes from as a factor in the choice |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs judge three choices of model (15 min), then build a Model Choice Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Plan the evaluation you will run in Week 9 |

### Detailed instructor guide

#### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Turn Week 7's "smallest tool that does the job" into a question that needs evidence, and set up next week's hands-on evaluation.

- Read the bridge: how would you show that a smaller model is good enough for your task? Recall the committee member's two questions (4 min).
- Recall Week 4's three options: a small open model on your own computer; an open model run by a hosting company; a large commercial model from one of the big AI companies. Week 7 added cost. Today adds evidence of quality (3 min).
- Place the week (3 min). Right-sizing means choosing the smallest option that is good enough, and "good enough" has to be shown, not assumed. Today you learn the method. Next week, Week 9, you run it on your own material.

#### Part 2. New Ideas: Evidence for "Good Enough" (15 minutes)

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

#### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Judge whether the evidence behind three choices of model supports them, and turn what you find into a checklist for choosing a model.

**Setup (2 min).** Pairs. "Each student chose a model. Decide whether the evidence supports the choice."

##### Lab handout (constructed for teaching)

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

##### Pair discussion (13 min)

1. **Case 1:** What did the evaluation get right? What can 40 items not tell you, and what did her test items miss?
2. **Case 2:** She tried to match the benchmark to her task. Why wasn't that enough, and what should she have done before choosing?
3. **Case 3:** Name every reason the grader might have favored the large model. What would a fair comparison have looked like?

##### Whole-class checklist (10 min)

Debrief each case for about a minute and a half (5 min), then build the **Model Choice Checklist** (5 min):

1. **Your task, your material:** Test on 20–50 examples from across the full range of your own material, including the hardest cases.
2. **Leaderboards make a shortlist; they don't decide:** Use public rankings to choose candidates, not winners.
3. **Check the grader:** If an AI grades, shuffle the order, control for length, use a different family, and check it against a sample people score blind. Check that two human scorers agree.
4. **Decide on the whole table:** Set the pass mark first. Then choose the smallest, cheapest and most private option that meets it, recording cost, energy, host, license and origin.

#### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: evaluation plan for Week 9 (7 min).** Choose a task from one of your other courses this term where you might use AI. Write three lines, and bring the material next week:

1. **Test items:** Which 20 examples will you bring, and which are the hardest?
2. **Scoring:** What counts as correct for each, and who will score with you?
3. **Pass mark and limits:** What score is good enough, and what else (cost, privacy, host, license, origin) limits the choice?

**Bridge to Week 9 (3 min).** Return to Case 1. With 40 items, she could tell that all three models were close, but not which was best, and her items missed the older notebooks. Ask: how many items, from where, would make you confident enough to choose? Next week is a working session. Each of you runs your evaluation on your own material, compares results with classmates, and writes down what your test can and can't tell you.

**Closing bridge question:** How many test items, from where, would make you confident enough to choose a model?

### Sources

- Zheng, L., et al. "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena." NeurIPS 2023 (Datasets and Benchmarks). https://arxiv.org/abs/2306.05685 (accessed 2026-11-22). Position, verbosity and self-enhancement biases; high agreement with humans despite them.
- Panickssery, A., Bowman, S. R., and Feng, S. "LLM Evaluators Recognize and Favor Their Own Generations." 2024. https://arxiv.org/abs/2404.13076 (accessed 2026-11-22).
- "Benchmarking is Broken" (position paper). arXiv:2510.07575, 2025. https://arxiv.org/abs/2510.07575 (accessed 2026-11-22). Contamination and selective reporting.
- Baack, S., Buschek, C., and Bohacek, M. "Unsteady Metrics and Benchmarking Cultures of AI Model Builders." FAccT 2026. https://doi.org/10.1145/3805689.3812240 (accessed 2026-11-22).
- The White House. "Winning the Race: America's AI Action Plan." July 23, 2025.
- State Council. Opinions on Deepening the Implementation of the "Artificial Intelligence+" Action (Guo Fa [2025] No. 11), August 2025; English translation by CSET, Georgetown University.
- Ertas. "The 2026 Open Source AI Model Landscape." 2026 (lab of origin of leading open-weights models).


## Version history

- **v1 (retired)**, 2026-11-16, Claude Opus 5.5: First draft of the geopolitics-centered Week 8 (Contested Paradigms).
- **v2 (retired)**, 2026-11-16, Claude Opus 5.5: Audited geopolitics-centered Week 8. Taught in edition 2026-draft-1.
  - Retired: Instructor decision, 2026-11-22: refocus Week 8 on proportionality, model selection and evaluations; keep about five minutes of geopolitics.
- **v3**, 2026-11-22, Claude Opus 5.5 at instructor's direction: First draft of the redesigned Week 8: evaluations for proportional model choice.
- **v4**, 2026-11-22, Claude Opus 5.5: Revised after the stress-test audit: 11 findings, including sources, a fuller and balanced five-minute geopolitics segment, symmetric data-jurisdiction framing, judge-bias mitigations, humanities framing of evaluation, a small-sample statistics point, subtler cases and a bridge into Week 9.
- **v5**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Draft 3 plain-language rewrite for the 15-week Honors edition; now leads into the new Week 9 (Run Your Evaluation).
  - All student-facing text rewritten in plain language against the approved word list (0 replaced terms; reading level grade 8.0).
  - Title: 'Right-Sizing the Model: Test Before You Choose'. Defines evaluation, benchmark, leaderboard and license; 'judge models' become 'AI grading AI'.
  - Exit ticket is now the evaluation plan students bring to Week 9, limited to material they may give an AI tool (audit fix).
  - Bridge now leads to Week 9; the Draft 2 bridge about errors travelling between agents moves to the end of Week 9.
  - Lab cases reordered: the strongest design (Excavation Evaluation) is now Case 1.
  - Five-minute segment on model origin kept, in plain words (instructor decision of 2026-11-22).
  - Checklist renamed 'Model Choice Checklist'.

## Retired versions

These versions were replaced by instructor decision and are kept here only as version history. They are not part of the current edition.

### Retired lesson (v2, edition 2026-draft-1)


### Week 8: Contested Paradigms: Frontier AGI and Industrial AI Strategies

#### Session title options

**Primary (syllabus):** Contested Paradigms: Frontier AGI and Industrial AI Strategies

**Alternatives:**

- Seminar: Minds or Factories? Testing a Popular Contrast
- LMS module: Week 8: US and Chinese AI Strategies Compared
- Discussion-led: What Counts as Leading?
- Short form: Benchmarks or Adoption

#### Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | Whose model? from Week 7; ground rules for discussing national strategies |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | The two policy documents; the popular contrast; evidence that supports and complicates it |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three analyses (15 min), then a Strategy Claims Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | Test one claim about AI leadership; preview Week 9 |

#### Detailed instructor guide

##### Block 1. Continuity, Framing & Norms (10 minutes)

**Objective:** Turn a practical question (whose model?) into an evidence-based inquiry about national strategies, with ground rules that keep the discussion analytical.

- Read the bridge: does it matter who built a model, and what do national strategies say AI is for? Take answers (4 min).
- Set ground rules (3 min): we are testing a claim, not choosing a side. Every statement about a country's strategy should point to a document, a figure or a named analyst. Students may hold strong views about either government; the exercise asks them to separate what a document says from how analysts characterize it. Return to Case 3 of Week 7 only as a prompt: whether to use a model depends on the Week 4 questions (where it runs, what the license and host terms say), which can be answered for any model.
- Situate (3 min): Week 7 counted the cost of computation; Week 8 asks why nations spend so differently.

##### Block 2. Conceptual Framing: Two Documents and a Contrast (15 minutes)

**Objective:** Read the two strategies from their primary documents, state the popular contrast precisely, and test it against complicating evidence.

**Part A. The documents (5 min)**

- **United States:** "Winning the Race: America's AI Action Plan," released by the White House on July 23, 2025. It frames AI as a race for "global dominance" and organizes 103 recommendations under three pillars: accelerating innovation, building American AI infrastructure, and international diplomacy and security. It emphasizes deregulation, data center and energy buildout, export of the "American AI stack" to allies, federal adoption, and encouragement of open-source and open-weight models.
- **China:** State Council Opinions on Deepening the Implementation of the "Artificial Intelligence+" Action (State Council Document No. 11 of 2025), published August 26, 2025. It sets phased goals for 2027, 2030 and 2035 for integrating AI into six areas: science and technology, industrial development, consumption, people's livelihoods, governance and international cooperation, and lists foundations that include strengthening fundamental models. Follow-on documents include implementation opinions on "AI + Manufacturing" (December 2025).

**Part B. The popular contrast, stated precisely (5 min)**

| Dimension | "Frontier-first" emphasis (associated with US private investment) | "Diffusion-first" emphasis (associated with China's AI+ policy) | Complicating evidence |
|---|---|---|---|
| Stated aim | Lead in the most capable systems | Integrate AI across the economy and society | The US plan also pushes federal adoption; China's plan also funds fundamental models |
| Main driver | Private capital and firms, with federal support for infrastructure | State guidance, with private firms building the models | Both rely on large private firms |
| Measure of success | Capability and benchmark leadership | Adoption and penetration targets by date | Chinese labs compete on frontier benchmarks; US policy tracks adoption |
| Open weights | Policy encourages them; frontier flagships mostly closed | Leading open-weights releases in 2026 came mostly from Chinese labs | Prominent US open-weights families also exist |

**Part C. Vantage points and metaphors (5 min)**

- **Analysts differ (3 min).** Read three short characterizations aloud. A US security-analysis outlet describes AI+ as "a whole-of-society mobilization directive." Chinese financial press describes it as a plan for a "smart economy." A Washington think tank's one-year audit of the US plan found most of its recommendations in progress, with slower tangible delivery in infrastructure and energy. A reported October 2026 Chinese policy document warns against herd and "blind" investment in AI. Ask: which of these is description, which is evaluation, and from where?
- **Metaphors (2 min).** The US plan's governing metaphor is a race ending in dominance. The Chinese documents speak of "AI plus" (AI added to every sector) and "new quality productive forces." Ask: what does each metaphor make visible, and what does it hide? The contrast describes emphasis, not exclusive paths.

##### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Objective:** Evaluate analyses of national AI strategy for sourcing, translation and measurement, and turn the findings into a checklist for claims about AI leadership.

**Setup (2 min).** Pairs. "Each student is analyzing national AI strategy. Judge the analysis, not the countries."

###### Lab handout (constructed for teaching)

**Case 1. The Crisp Op-Ed**

> A student writing an op-ed for the campus paper asks a chatbot for "the key difference between US and Chinese AI strategy." It answers: "The US is building minds; China is building factories." She checks the line against two commentaries from US think tanks, both of which make the same contrast in nearly the same words, and builds her piece on it. Three sources agree.

**Case 2. Safety or Security?**

> A student analyzing China's AI+ document uses a machine translation. She counts the word "security" 31 times and "safety" twice *(counts constructed for this lab)*, and argues the plan prioritizes state security over public safety. A published English translation of a related document notes that the Chinese term 安全 (*ānquán*) is rendered "safety," "security" or "safety and security" at the translator's discretion.

**Case 3. The Indicator Table**

> A debate team preparing both sides of "Technological leadership is measured by benchmark records, not adoption" builds a table: frontier benchmark scores, open-weights model downloads, enterprise adoption surveys and industrial robot installations, each with a source and date and a note on what it measures and misses. Their "adoption" column uses model downloads from a popular hosting site.

**Instructor key (not on the handout)**

- **Case 1. Agreement is not corroboration.** A crisp, balanced-sounding contrast is highly probable text (Week 2), and commentaries from one vantage point may repeat it. Three agreeing sources felt like confirmation; none was a primary document, and none came from another vantage. Listen for students who propose reading both primary documents and one analysis from a different perspective.
- **Case 2. The argument is about the translator.** Her count measures an English rendering. Where one Chinese word covers two English concepts, a frequency argument needs the original text or a translation whose choices are documented. Connect to Week 2's tokens and Week 3's lesson that a form shapes what can be recorded.
- **Case 3. Good method, one proxy.** Indicators with sources, dates and limits are the right approach. But downloads measure developer interest, not economic adoption, which is Week 6's proxy problem in a new setting. Better adoption indicators include firm surveys of use in production and sector-specific deployment data, each with its own limits.

###### Pair discussion (13 min)

1. **Case 1:** What would you need to check before publishing the line?
2. **Case 2:** What does her count actually measure?
3. **Case 3:** What does "downloads" measure? What would better measure adoption?

###### Whole-class synthesis: Strategy Claims Checklist (10 min)

Debrief each case for about a minute and a half (5 min), then build the checklist (5 min):

1. **Primary documents first:** Read what the strategy itself says before reading what others say about it.
2. **Vantage points:** Whose analysis is this, from where, and is it describing or evaluating? Agreement among sources from one vantage point is not corroboration.
3. **Translation:** Check key terms in the original or a translation whose choices are documented.
4. **Indicators:** For any measure of "leadership," state what it measures, what it misses and when it was taken.

##### Block 4. Exit Ticket & Week 9 Bridge (10 minutes)

**Exit ticket: Test a Claim (7 min).** Pick one claim about AI leadership you have heard or read this term. Write three lines:

1. **Claim:** State it precisely.
2. **Evidence:** Which primary document or indicator would support it, and which would complicate it?
3. **Vantage:** Whose view does the claim reflect, and where would you find another?

**Bridge to Week 9 (3 min).** One more detail from Case 3. The team's research agent built the indicator table overnight and handed it to a second agent that drafted the debate brief. One figure in the table, from 2023, was labeled 2026. The drafting agent made it the brief's headline claim, and the team almost argued from it. Ask: how do errors travel between agents, and where should a person look to find where one began? Module 4 opens with failure modes, drift and how errors compound across multi-step and multi-agent work.

**Closing bridge question:** How do errors travel between agents, and where should you look to find where one began?

#### Sources

- The White House. "Winning the Race: America's AI Action Plan." July 23, 2025. https://www.whitehouse.gov/wp-content/uploads/2025/07/Americas-AI-Action-Plan.pdf (accessed 2026-11-16).
- Wilson Center. "America's AI Action Plan After One Year: What the Administration Has Done, and What Comes Next." 2026. https://www.wilsoncenter.org/article/americas-ai-action-plan-after-one-year-what-administration-has-done-and-what-comes-next (accessed 2026-11-16).
- State Council of the People's Republic of China. "Opinions on Deepening the Implementation of the 'Artificial Intelligence+' Action" (Guo Fa [2025] No. 11). August 2025. https://www.gov.cn/zhengce/content/202508/content_7037861.htm; English translation by CSET, Georgetown University: https://cset.georgetown.edu/publication/china-ai-plus-opinions-2025/ (accessed 2026-11-16).
- CSET translation of the "AI + Manufacturing" implementation opinions (December 2025), including the translator's note on 安全. https://cset.georgetown.edu/publication/china-ai-plus-manufacturing-initiative-opinions/ (accessed 2026-11-16).
- OODA Loop. "China's State Council Issues Strategic Guidance on AI." 2025. Caixin. "Commentary: China's 'AI+' Action Plan Aims for a Smart Economy." August 29, 2025.
- FourWeekMBA. "China Orders Full AI+ Rollout, Warns on Blind Investment," on the CPC Central Committee and State Council Opinions on new quality productive forces published by Xinhua, October 9, 2026. Secondary; confirm against the Xinhua text.
- Akin Gump. "White House Issues Long-Awaited AI Action Plan and Accompanying Executive Orders." July 25, 2025 (open-source and open-weight provisions).


### Retired audit


### Week 8 stress-test audit of draft v1

#### Balance and accuracy

1. **The contrast table overstates one cell.** "Mostly closed frontier models" for the US ignores that the US Action Plan explicitly encourages open-source and open-weight models and that prominent US open-weights families exist. **Fix:** describe each column as an emphasis, add a "complicating evidence" column, and keep the claim that the leading open-weights releases in 2026 came mostly from Chinese labs, sourced.
2. **Vantage points are named as a principle but not modeled.** The lesson tells students to check whose analysis they read without showing that analyses differ. **Fix:** add short, attributed characterizations from different vantage points: a US security-analysis outlet describing AI+ as a whole-of-society mobilization directive; Chinese financial press describing it as a plan for a "smart economy"; a Washington think tank's one-year audit of the US plan, finding progress on most recommendations but slower tangible delivery in infrastructure and energy.
3. **Reported restraint in Chinese policy is missing.** An October 2026 Central Committee and State Council document on "new quality productive forces" reportedly warns against herd and "blind" investment in AI. **Fix:** add, attributed and flagged as secondary, as evidence that complicates the picture of adoption at any cost.
4. **No Sources section.** **Fix:** add primary documents and the translations and analyses used.

#### Pacing realism

5. **Block 1 lacks an objective and Block 3 lacks the debrief split.** **Fix:** add both.

#### Prerequisite leaks

6. None. Governance, labor and identity are left to Week 10; the bridge previews Week 9 only.

#### Liberal arts depth

7. **The documents' language is not analyzed.** The governing metaphors differ: "race" and "dominance" in the US plan; "plus," integration and "new quality productive forces" in Chinese policy. Rhetorical analysis is a core humanities skill and fits a 2-minute discussion. **Fix:** add to Part C: what does each metaphor make visible, and what does it hide?
8. **Case 2 should cite the real translator's note.** CSET's published translations note that 安全 is rendered "safety," "security," or "safety and security" at the translator's discretion. **Fix:** cite it, and label the student's counts as constructed.

#### Overly obvious examples

9. **Case 1's apparent corroboration needs to be the trap.** **Fix:** make explicit that her two commentaries agree with each other and with the chatbot, which feels like confirmation but comes from one vantage point.

#### Bridge

10. **The bridge is generic.** **Fix:** extend Case 3: the team's research agent built the indicator table overnight and passed it to a second agent that drafted the debate brief; a 2023 figure labeled 2026 in the table became the brief's headline claim. Close on how errors travel between agents.


### Retired generation prompt


You are designing a 60-minute university lesson plan for the liberal arts course "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts."

##### Reference Attachments
1. Attached Syllabus: Use this for the 12-week sequence, prerequisite boundaries, and overarching course themes.
2. Attached Week 1 Guide ("Beyond the Oracle"): Match this exact formatting, tone, depth, pacing structure, and pedagogical rigor.

##### Required Lesson Design Methodology
- **Temporal Architecture (60 Minutes / 4 Blocks):**
  - **0:00–0:10 (10 min) — Block 1: Continuity, Framing & Norms:** Connect from the prior week's bridge, situate today in the 12-week arc, and set a non-moralizing, inquiry-first stance.
  - **0:10–0:25 (15 min) — Block 2: Conceptual Framing:** Define core terms, include a multi-dimensional comparative Markdown table (avoiding false binaries), and reconcile terminology with other modules.
  - **0:25–0:50 (25 min) — Block 3: Subtle Applied Lab & Criteria Synthesis:** 15-minute pair critique of 3 realistic, nuanced liberal arts artifacts/cases (comparing subtle failure modes against well-engineered workflows) + 10-minute whole-class synthesis into a 4-point decision/design checklist.
  - **0:50–1:00 (10 min) — Block 4: Exit Ticket & Next-Week Bridge:** 7-minute structured 3-line student application + 3-minute closing bridge into next week's topic.
- **Pedagogical Rules:**
  - Anchor all examples in humanities/social science inquiry (do not reuse case topics listed in the Continuity Log below).
  - Never require students to use concepts or technical mechanics taught in later weeks of the syllabus.
  - Include ready-to-print text/artifacts for all 3 lab cases, 3 numbered pair-discussion questions, and a 4-point synthesis checklist.
  - Propose 1 primary syllabus-ready lesson title and 3–4 stylistic alternatives at the top.
  - [ADDED 2026-draft-1] Any claim about a current product, study or policy must come from a source retrieved for this lesson; list those sources at the end with access dates.
  - [ADDED 2026-draft-1] Constructed artifacts (invented transcripts, letters, documents) must be labeled as constructed for teaching.

##### Continuity Log (Prior Weeks)
- **Incoming Bridge from Last Week:** Does it matter who built a model, and what do national strategies say AI is for?
- **Prior Checklists Established:** Week 1: Computation vs. Human Judgment: Accountability; Productive Friction; Conflict vs. Structure; Negative Constraints | Week 2: Context Economy: Relevance over Volume; Position; The Probable vs. the Particular; Deliberation Matched to the Task | Week 3: Harness Design: Separate rules from material; Examples illustrate, not define; Every schema needs an exit; Evidence before verdict | Week 4: Deployment Fit: Data first; Host, not license; Capability where it matters; Inheritance | Week 5: Delegation Boundaries: Read, write, send, spend; Voice; Totals, not just actions; Coverage | Week 6: Feedback Loop Design: External grounding; Proxy watch; Stop rules; Change log | Week 7: Compute Proportionality: Smallest adequate tool; Count the multiplier; Trigger on change, not on the clock; Estimate and disclose
- **Case Topics Already Used (Do Not Repeat):** Sophocles, Antigone; Causes of the 1848 revolutions; Definitions of liberty in primary sources; Factory-closure oral-history interviews; 1810s Quaker merchant letter (constructed); Hume, Enquiry, Section IV Part II; Peer essay feedback with a rubric (education, writing); Framing in legislative floor speeches on a farm bill (political science); Provenance of a 19th-century painting with a 1938-1946 gap (art history); Code-switched community interview transcripts under a review-board protocol (anthropology); Town newspapers and donated family letters naming living descendants (local history, archives); Morphological tagging of medieval Latin charters (classics); Campus literary magazine submissions (creative writing, editing); Thesis research trip to a state archive with grant budget (history); City council agenda monitoring for the campus newspaper (journalism, civic life); Translating Montaigne's Essais (French literature, translation studies); Annotated bibliography on rural broadband and civic participation (sociology); 1880s wheat price tables from market reports (economic history); Index of 19th-century hymn titles (religious studies); Always-on monitoring of state water-policy news (political science); 1930s Soil Conservation Service field reports (environmental history)

##### Target Session Specification
- **Week & Title:** Week 8: Contested Paradigms: Frontier AGI and Industrial AI Strategies
- **Syllabus Focus:** Geopolitical strategies and philosophical divergences in artificial intelligence.
- **Session Goals:** (1) Examine the claim that US investment concentrates on general-purpose frontier models while Chinese policy emphasizes industrial deployment, robotics and open-weights models; test where the contrast holds and where it breaks down. (2) Debate whether technological leadership is better measured by frontier benchmark records or by industrial adoption density.

- **Prerequisite boundary:** Do not require governance, identity or labor analysis (Week 10). Present positions with evidence; do not editorialize for either country.
- **Forward commitment from earlier weeks:** Treat 'US frontier AGI vs. Chinese industrial AI' as a contested claim to test, with sources from several vantage points.
- **Edition adjustment:** Reframed from a fixed binary to a contested claim tested against sources from several vantage points.

Generate the complete Session Title Options, 4-Row Overview Table, and Detailed Instructor Guide.

