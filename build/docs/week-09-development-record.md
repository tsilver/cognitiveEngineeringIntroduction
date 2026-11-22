# Week 9 Development Record

Full record of how the current Week 9 lesson was produced: every filled prompt (generation, audit and, from edition 2026-draft-3, the plain-language rewrite), the research notes, the audit findings and the latest draft before its audit. The final lesson is in the Week 09 Lesson Plan document.

## Prompt: 01-generation-prompt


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
- **Incoming Bridge from Last Week:** How many test items, from where, would make you confident enough to choose a model?
- **Prior Checklists Established:** Week 1: Human or Machine?: Accountability; Productive friction; Disagreement or organizing?; "Don't" rules | Week 2: Context Window: Relevance over volume; Placement; Check the unusual; Thinking time to fit the task | Week 3: Instruction Design: Separate rules from material; Examples illustrate, not define; Every form needs a way out; Evidence before verdict | Week 4: Where Should It Run?: Data first; Host, not license; Quality where it matters; What it inherits | Week 5: Agent Permissions: Read, write, send, spend; Voice; Totals, not just actions; Coverage | Week 6: Self-Checking Loop: Check against an outside source; Watch the score; Stop rules; Change log | Week 7: Right-Sizing: The smallest tool that does the job; Count the multiplier; Start on change; Estimate and disclose | Week 8: Model Choice: Your task, your material; Leaderboards make a shortlist; Check the grader; Decide on the whole table
- **Case Topics Already Used (Do Not Repeat):** Sophocles, Antigone (philosophy seminar); Causes of the 1848 revolutions (historiography); Competing definitions of liberty in primary sources (political theory); Oral-history interviews on a factory closure (sociology); 1810s Quaker merchant letter, southwestern Ohio, constructed (history, transcription); Hume, Enquiry Concerning Human Understanding, Section IV Part II (philosophy); Peer essay feedback with a rubric (education, writing); Framing in legislative floor speeches on a farm bill (political science); Provenance of a 19th-century painting with a 1938-1946 gap (art history); Code-switched interview transcripts (anthropology); Tagging medieval Latin charters (classics); Town newspapers and donated family letters (local history); Campus literary magazine submissions (creative writing, editing); Thesis research trip to a state archive with grant budget (history); City council agenda monitoring for the campus newspaper (journalism, civic life); Translating Montaigne's Essais (French literature, translation studies); Annotated bibliography on rural broadband and civic participation (sociology); 1880s wheat price tables from market reports (economic history); 1930s Soil Conservation Service field reports (environmental history); Hourly checks of news sites on state water policy (political science); Index of 19th-century hymn titles (religious studies); Summaries of 1850s county court estate records (legal history); Summaries of suffrage pamphlets judged by a model (women's history); Classifying pottery descriptions from excavation notebooks (archaeology)

#### Target Session Specification
- **Week & Title:** Week 9: Run Your Evaluation
- **Syllabus Focus:** A working session. Students bring the evaluation they planned in Week 8 (20 items from their own coursework, run before class through two models and labeled A and B), score a partner's results blind, check agreement, and read their results honestly: what a small test can and cannot show, reading failures rather than only scores, and reporting limits.
- **Session Goals:** (1) Run and score a small evaluation on your own material, with a partner scoring blind and a check of how often you agree. (2) Decide whether a smaller model is good enough, say how confident you are, and treat small differences on few items as ties. (3) Report what your test can't tell you: coverage gaps, material outside the test, and changes when models are updated.

- **Prerequisite boundary:** Do not teach multi-agent chains or reading traces (Week 10), rules and identity (Week 11) or full workflow design (Week 12). Use Week 8's method and Week 7's cost reasoning without re-teaching them. No statistics beyond counting and a stated rule of thumb.
- **Edition adjustment:** New in 2026-draft-3 (instructor decision, 2026-11-22: 'Run your evaluation' as the new teaching week in the 15-week schedule).

Generate the complete Session Title Options, 4-Row Overview Table, and Detailed Instructor Guide.

[ADDED 2026-draft-3] The course now runs 15 weeks (read "12-week" above as 15-week; see the attached syllabus). Use the plain block names: 1. Recap and Today's Question; 2. New Ideas; 3. Lab: Try It, Then Build a Checklist; 4. Exit Ticket and Next Week. Write all student-facing text in plain language following the approved word list (content/lexicon/lexicon.json) and its writing rules.


## Prompt: 02-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.

[ADDED 2026-draft-3] Also check the draft against the approved course word list (content/lexicon/lexicon.json, checked by scripts/lint_lexicon.py): no replaced terms in student-facing text, kept terms defined at first use, and every week reference correct for the 15-week schedule.


## Audit findings


## Week 9 audit (new week, Draft 3)

1. **Error in the draft: the worked example was garbled.** The quoted example contained an unfinished, contradictory sentence ("agreed with her on 18 of the 40 scores per model... *(see corrected numbers below)*"), left over from drafting. It doesn't match the table. **Fix:** the quote now sets up the example in two sentences, and all numbers come from the table: 16 and 17 correct, with scorer agreement of 19 and 18 of 20. The three disagreements discussed afterwards (1 + 2) match the table.
2. **Pacing: blind scoring of 40 answers in 8 minutes is unrealistic.** That is 12 seconds per answer, too fast for summaries or extractions. **Fix:** partners score items 1–10 for both models in class (20 scores, about 24 seconds each). Students who use the evaluation for their Week 9 report have the partner score items 11–20 before it is due. The worksheet totals and checklist item 3 now count agreement out of 10.
3. **Pacing: Week 9 depends on work done before class.** Running two models on 20 items doesn't fit in the session. **Fix (in Week 8):** a "Before Week 9" step and a placeholder for which models students can use. Part 1 here handles students without results (they become third scorers) and material that isn't safe to use (they score the worked example).
4. **Liberal arts depth was thin.** The draft taught the method well but connected it to no discipline. **Fix:** Part 2B adds content analysis (social scientists reporting how often two coders agree) and historians' corroboration of sources.
5. **Obvious examples.** The worked example is a tie in which the larger model makes the more serious error (an invented encore). This resists the easy reading that bigger is better. Kept.
6. **Prerequisite boundary.** No statistics beyond counting. The rule of thumb is labeled as one, with an instructor note for students who know statistics. The bridge previews Week 10's step-by-step records without teaching them.
7. **Plain language.** No replaced terms. "Evaluation", "rubric" and "pass mark" are used as Week 8 defined them.
8. **Sources.** No new factual claims; the lesson relies on Week 8's sources and says so.


## First draft (v1)


## Week 9: Run Your Evaluation

### Session title options

**Primary (syllabus):** Run Your Evaluation

**Alternatives:**

- Seminar: Is It Good Enough? Find Out
- LMS module: Week 9: Running and Reading a Small Evaluation
- Discussion-led: A Tie Is an Answer
- Short form: Read the Failures

### Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | How many items are enough? Check that everyone's material is safe to use; pair students |
| 0:10–0:25 | 15 min | 2. New Ideas | Reading results honestly: what a small test can and can't show, reading the failures, checking the scoring; a worked example |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Partners score each other's results blind and check how often they agree (15 min); the class compares results and builds a Reading Your Results Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Each student writes a decision, how confident they are and what the test can't tell them; preview Week 10 |

This is a working session. Students arrive with the evaluation they planned in Week 8: 20 test items from one of their other courses, run before class through two models (labeled A and B in random order, with the key kept private), plus their rubric. The usual three constructed cases are replaced by the students' own material and one worked example.

### Detailed instructor guide

#### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Connect last week's method to today's work, make sure everyone's material is safe to use, and set up the pairs.

- **The bridge (3 min).** Read last week's closing question: *How many test items, from where, would make you confident enough to choose a model?* Take two or three answers. Tell students they will leave with a better answer than any rule: their own results, read honestly.
- **Material check (3 min).** Ask everyone to confirm that their 20 items are material they are allowed to give an AI tool: their own notes, published or public-domain texts, or course readings, not other people's private data. Anyone unsure scores the worked example's items instead (handout), and writes up their own evaluation later.
- **Pairs (2 min).** Pair students whose tasks are different, so each partner scores material they don't know well. That is the point: a rubric is only clear if someone else can apply it.
- **Students without results (2 min).** Anyone who couldn't run the models becomes a third scorer for a pair, and runs their own evaluation before the Week 9 report is due.

#### Part 2. New Ideas: Reading Results Honestly (15 minutes)

**Objective:** Give students a short, practical way to read a small evaluation without over- or under-claiming.

**A. What a small test can and can't show (5 min)**

| Your 20-item test can show | It can't show |
|---|---|
| That a model is *not* good enough: it fails items you care about | Which of two close models is better: a difference of one or two items out of 20 could easily change on a re-run |
| Where errors cluster: certain names, periods, languages or formats | How the model does on material unlike your 20 items |
| Whether your rubric is clear: two scorers agree, or they don't | How the model will do after its maker updates it |

**Rule of thumb for this course:** with 20 items, treat a difference of two items or fewer as a tie. A tie is an answer: if a smaller model ties a larger one, the smaller one is good enough for this test. This is a rule of thumb, not a statistical test; *Instructor note:* students who know statistics can discuss why small samples give wide uncertainty, but no calculation is needed today.

**B. Read the failures, not just the score (5 min)**

- A score says how many items a model got wrong. The failures say *which* ones, and that is usually more useful. In Week 4, errors clustered in abbreviated Latin words. In Week 8, they clustered in older pottery type names.
- For each failed item, write one word for the kind of failure: a misread name, a missing item, an invented detail, a wrong category, a change of meaning.
- If a model's failures cluster in a kind of material you have a lot of, it isn't good enough for that material, whatever the overall score.

**C. Worked example (5 min).** Put this on the board or the handout and read it together.

> *Worked example (constructed for teaching).* A music history student tests two models on 20 concert programs from an 1890s opera house. Each item asks for the date, the performers and the pieces played. Model A (small, on her own computer) scores 16 of 20; Model B (large, commercial) scores 17 of 20. Her partner, scoring blind, agreed with her on 18 of the 40 scores per model... *(see corrected numbers below)*

Use these numbers:

| | Model A (small) | Model B (large) |
|---|---|---|
| Items correct (her scoring) | 16 of 20 | 17 of 20 |
| Partner agreed with her score | 19 of 20 items | 18 of 20 items |
| Where failures cluster | Italian opera titles (3); a matinee listed as the evening (1) | A matinee listed as the evening (2); an invented encore (1) |

Ask three questions: Is this a tie? (Yes: one item apart.) What do the failures say? (A struggles with Italian titles; B once invented a piece that wasn't played, which is the more serious kind of error for a historian.) What should she do about the three items where she and her partner disagreed? (Look at them together; usually the rubric didn't say what counts as correct, such as a partly correct title. Fix the rubric, then re-score.)

#### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Score a partner's results blind, check agreement, read the failures, and turn what the class finds into a checklist.

**Blind scoring in pairs (15 min)**

1. **Swap (1 min).** Give your partner your rubric and your A/B answers. Keep the key that says which model is which.
2. **Score (8 min).** Score your partner's 20 items for both models, using only their rubric. Mark any item where the rubric didn't tell you what to do.
3. **Compare (6 min).** Swap back. Compare your partner's scores with your own scoring. Count how many items you agree on for each model. For each disagreement, decide together whether the rubric or the scorer was wrong. Then reveal which model was A and which was B.

##### Evaluation worksheet (handout)

| Item | What counts as correct | Model A answer | Your score | Partner's score | Model B answer | Your score | Partner's score | Kind of failure |
|---|---|---|---|---|---|---|---|---|
| 1 | | | | | | | | |
| … | | | | | | | | |
| 20 | | | | | | | | |
| **Totals** | | | | **Agreed on: __ of 20** | | | **Agreed on: __ of 20** | |

##### Whole-class checklist (10 min)

Ask three or four pairs to report in one sentence each: their task, the two scores, and whether it was a tie (4 min). Note on the board where failures clustered across the class. Then build the **Reading Your Results Checklist** (6 min):

1. **A tie is a tie:** With 20 items, a difference of two or fewer isn't a ranking. If the smaller model ties, it is good enough for this test.
2. **Read the failures:** Name the kind of each failure. A cluster in material you have a lot of outweighs a good total.
3. **Check the scoring:** If you and a partner disagree on more than two or three items, fix the rubric and score again before deciding.
4. **Say what it can't tell you:** Material unlike your test, and model updates, are outside what you tested. Write them down.

**Instructor key (circulate during scoring)**

- **Listen for over-claiming.** "B is better, it got 17" is the common error. Ask: would one different answer change your mind?
- **Listen for rubric problems.** Disagreement between scorers is the most useful finding of the day. It means the student's idea of "correct" wasn't written down; Week 3's lesson about forms applies to rubrics too.
- **Listen for serious rare failures.** One invented fact can matter more than three misspellings. Ask students which failure they could least afford in their real task.
- **If a student's results show the smaller model failing badly,** that is a good result: the test did its job of ruling an option out.

#### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: your result (7 min).** Write three lines:

1. **Decision:** Which model would you use for this task, or neither? Why?
2. **Confidence:** How sure are you, given the score difference, your agreement with your partner, and where failures clustered?
3. **What it can't tell you:** What material or situation is outside your test?

Remind students that this evaluation can become their Week 9 report (see the syllabus), and that it belongs in their AI Process Log either way.

**Bridge to Week 10 (3 min).** Return to Week 8's Case 1. Pleased with her result, the archaeology student plans a three-step chain: one model sorts each description into a type, a second writes catalog entries from the types, and a third cross-checks the entries against the site database. She runs an evaluation on each step separately, and each passes. Ask: if every step passes its own test, can the chain still fail? Module 4 opens next week with how errors travel through work with several steps and several agents, and how to read an agent's step-by-step record to find where an error began.

**Closing bridge question:** Each step passed its own evaluation. How do errors still travel between agents, and where should you look to find where one began?

### Sources

No new factual claims are made this week. The method and its limits draw on Week 8's sources (Zheng et al., 2023; Panickssery et al., 2024; "Benchmarking is Broken," 2025). The worked example is constructed for teaching.


## Version history

- **v1**, 2026-11-22, Claude Opus 5.5 at instructor's direction: New week for the 15-week Honors edition: a working session where students run and read their own evaluation.
  - Written from the filled generation prompt (prompts/01-generation-prompt.md) and audited with the instructor's audit prompt plus the plain-language check (prompts/02-audit-prompt.md).
  - Audit fixes: garbled worked-example sentence rewritten; in-class blind scoring cut to items 1–10 to fit 8 minutes; content analysis and historical corroboration added for depth; pre-class step added to Week 8.
