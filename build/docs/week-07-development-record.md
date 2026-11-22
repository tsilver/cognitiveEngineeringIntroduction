# Week 7 Development Record

Full record of how the current Week 7 lesson was produced: every filled prompt (generation, audit and, from edition 2026-draft-3, the plain-language rewrite), the research notes, the audit findings and the latest draft before its audit. The final lesson is in the Week 07 Lesson Plan document.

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
- **Incoming Bridge from Last Week:** Was the computation proportional to what it gained?
- **Prior Checklists Established:** Week 1: Computation vs. Human Judgment: Accountability; Productive Friction; Conflict vs. Structure; Negative Constraints | Week 2: Context Economy: Relevance over Volume; Position; The Probable vs. the Particular; Deliberation Matched to the Task | Week 3: Harness Design: Separate rules from material; Examples illustrate, not define; Every schema needs an exit; Evidence before verdict | Week 4: Deployment Fit: Data first; Host, not license; Capability where it matters; Inheritance | Week 5: Delegation Boundaries: Read, write, send, spend; Voice; Totals, not just actions; Coverage | Week 6: Feedback Loop Design: External grounding; Proxy watch; Stop rules; Change log
- **Case Topics Already Used (Do Not Repeat):** Sophocles, Antigone; Causes of the 1848 revolutions; Definitions of liberty in primary sources; Factory-closure oral-history interviews; 1810s Quaker merchant letter (constructed); Hume, Enquiry, Section IV Part II; Peer essay feedback with a rubric (education, writing); Framing in legislative floor speeches on a farm bill (political science); Provenance of a 19th-century painting with a 1938-1946 gap (art history); Code-switched community interview transcripts under a review-board protocol (anthropology); Town newspapers and donated family letters naming living descendants (local history, archives); Morphological tagging of medieval Latin charters (classics); Campus literary magazine submissions (creative writing, editing); Thesis research trip to a state archive with grant budget (history); City council agenda monitoring for the campus newspaper (journalism, civic life); Translating Montaigne's Essais (French literature, translation studies); Annotated bibliography on rural broadband and civic participation (sociology); 1880s wheat price tables from market reports (economic history)

#### Target Session Specification
- **Week & Title:** Week 7: Compute Proportionality & "Green AI"
- **Syllabus Focus:** Matching task difficulty to model size and reasoning effort; energy footprints and Software Carbon Intensity.
- **Session Goals:** (1) Contrast "Red AI" (brute-force scaling) with "Green AI" (compact, efficient models). (2) Estimate token-level energy and carbon trade-offs, including continuous background agent loops.

- **Prerequisite boundary:** Do not require national strategy comparisons (Week 8) or governance and labor analysis (Week 10). Reconcile explicitly with Week 1 cognitive proportionality and Week 2 answer-time reasoning.
- **Forward commitment from earlier weeks:** Reconcile Week 1 cognitive proportionality and Week 2 answer-time reasoning cost with compute and energy proportionality.

Generate the complete Session Title Options, 4-Row Overview Table, and Detailed Instructor Guide.


## Prompt: 02-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.


## Prompt: 03-d3-rewrite-prompt


You are revising one week of the 60-minute university lesson plan for "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts" for the Wilmington College Honors 15-week edition (2026-draft-3).

#### Source
- The current Instructor Guide for this week: content/weeks/week-07/lesson.md (edition 2026-draft-2, v3).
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
- **Week 7 (Draft 3): Using Only as Much AI as the Job Needs**
- **Syllabus entry:** **Week 7. Using Only as Much AI as the Job Needs.** Matching model size and thinking time to the task; energy use and carbon per task. Goals: compare making models ever bigger with making them efficient; estimate the environmental cost of always-on agents. This week applies Week 1's right-sizing to computing power.
- **Incoming bridge (from the previous week):** Was the computation proportional to what it gained?
- **Week-specific changes:** Week 7 teaches Green AI / Red AI and multiplier; applies right-sizing to computing power. Replace 'compute proportionality', 'carbon intensity', 'smallest adequate', 'brute-force scaling'. Title 'Using Only as Much AI as the Job Needs'. Module 3 is now 'Right-Sizing and Choosing a Model' (Weeks 7-9). Bridge to Week 8 unchanged in substance. Vary which lab case is strongest.

Output the complete revised Instructor Guide.


## Prompt: 04-d3-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.

[ADDED 2026-draft-3] Also check the draft against the approved course word list (content/lexicon/lexicon.json, checked by scripts/lint_lexicon.py): no replaced terms in student-facing text, kept terms defined at first use, and every week reference renumbered for the 15-week schedule.


## Research notes


## Week 7 research notes

- Google (arXiv:2508.15734, Aug 2025): median Gemini Apps text prompt 0.24 Wh, 0.03 gCO2e, 0.26 mL water, using a comprehensive boundary; 0.10 Wh, 0.02 gCO2e, 0.12 mL under an active-TPU/GPU-only boundary; 33x energy and 44x carbon reduction over 12 months.
- Microsoft Research, Joule (2026), via IntuitionLabs (Sept 5, 2026) and Global Footprint Network (Aug 2026): median 0.31 Wh per typical frontier chatbot query (IQR 0.16–0.60); ~3.91 Wh for reasoning answers of ~5,000 output tokens (about 13x). OpenAI self-reported ~0.34 Wh average ChatGPT query. Ranges for long reasoning/agentic tasks from tens of Wh upward (Global Footprint Network). Secondary; verify.
- Data center demand: 448 TWh in 2025 and 945 TWh projected for 2030 (United Nations University, June 2026, via secondary summary). Used only qualitatively ("kept growing").
- SCI: ISO/IEC 21031:2024 (published 31 May 2024); SCI = ((E*I)+M) per R. SCI for AI ratified by the Green Software Foundation in 2026; covers lifecycle, location-based grid intensity, embodied emissions, functional units.
- Green AI: Schwartz, Dodge, Smith, Etzioni, CACM 2020.
- Case 2 arithmetic: 40 sites x 24 h x 105 days = 100,800 checks; x 0.3 Wh = 30.2 kWh; x 3.9 Wh = 393 kWh.


## Audit findings


## Week 7 stress-test audit of draft v1

### Sourcing and accuracy

1. **No Sources section, and two figures rest on secondary summaries.** The Microsoft Research *Joule* figures and the data center demand trend were taken from summaries, not the papers. **Fix:** add sources, mark secondary ones, and flag them for checking against the originals before teaching.
2. **The Google figure needs its boundary.** Google's 0.24 Wh counts the full serving system (idle machines, cooling, overhead); counting only active accelerators gives about 0.10 Wh. Without this, students cannot see why published numbers differ. **Fix:** add the two figures side by side. This is also the best illustration of the SCI idea that a number depends on what is counted.

### Pacing realism

3. **Blocks 2 and 3 have no stated objectives, and the synthesis has no debrief split.** **Fix:** add objectives and the 5/5 split.
4. **The Case 2 calculation needs time protected.** **Fix:** tell the instructor to allow three minutes of the pair time for arithmetic and put the answer on the board during the debrief.

### Prerequisite leaks

5. None. The rebound pattern is previewed only by name, with Week 10 named as the place it is examined.

### Liberal arts depth

6. **Costs are treated only as kilowatt-hours.** Water use and where data centers are sited fall on particular communities, a point that environmental humanities and policy students will raise. **Fix:** add one line on local costs, citing the water figure, without previewing Week 8's national strategies.
7. **The measurement question is philosophical as well as technical.** What counts inside a boundary is a choice with consequences, familiar from carbon accounting and from historiography of statistics. **Fix:** frame Part C's formula as a set of choices: which energy, which grid, which hardware, per what unit.

### Overly obvious examples

8. **Case 1 is too easy to dismiss.** A student using the biggest model to alphabetize looks careless. **Fix:** give her a reasonable motive drawn from Week 2: the titles include archaic spellings and about 40 Latin titles, and she feared the pull of the probable. The key then shows a proportionate design that addresses the real risk: a script for sorting and merging, and a human check of the Latin and archaic titles.

### Bridge

9. **The bridge is generic.** **Fix:** extend Case 3: the small local model in her pipeline is an open-weights model from a Chinese lab, and a committee member asks whether she should be using it. Close on whether it matters who built a model, and what different national strategies say AI is for.


## Audit findings (Draft 3 plain-language rewrite)


## Week 7 audit (Draft 3)

1. **Plain language: the standard's name.** The draft named the "Software Carbon Intensity (SCI) specification" in student text, against the word list ("keep the standard's name in instructor notes only"). **Fix:** Part 2C now calls it "an international standard (ISO/IEC 21031:2024)" that measures carbon per task, and an instructor note gives the name, since students will meet "SCI" in readings. The slide heading became "Carbon per task".
2. **Obvious lab examples.** In Draft 2 the strongest design, the Tiered Pipeline, was Case 3. **Fix, made in the draft:** it is now Case 1 ("The Tiered Setup"); the Hymnal Index moves to Case 3. The bridge now builds on Case 1.
3. **One term at two scales.** Draft 2 used "cognitive proportionality" and "compute proportionality". The word list makes both "right-sizing". The opening table now shows one word applied to thinking (Week 1) and to computing power (Week 7). This is clearer than two near-identical terms.
4. **Renumbering.** The efficiency-versus-total-use pattern now points to Week 11 (Jevons paradox). Part 1 says Week 9 is where students run the test themselves.
5. **Definitions.** "Multiplier" is defined with the word-list wording. "Green AI" and "Red AI" keep their names, with plain definitions.
6. **Facts and sources.** All figures are unchanged, including the two secondary sources flagged to confirm before teaching. The Case 2 arithmetic (100,800 checks; about 30 kWh and about 393 kWh) was rechecked.


## First draft (v4)


## Week 7: Using Only as Much AI as the Job Needs

### Session title options

**Primary (syllabus):** Using Only as Much AI as the Job Needs

**Alternatives:**

- Seminar: The Right-Sized Tool
- LMS module: Week 7: Energy, Carbon and Right-Sizing
- Discussion-led: Nothing Went Wrong, and It Still Cost Too Much
- Short form: Count the Multiplier

### Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | The 400-request translation loop from Week 6; open Module 3; right-sizing, from thinking to computing power |
| 0:10–0:25 | 15 min | 2. New Ideas | Red and Green AI; measured energy per prompt; how costs multiply; carbon per task |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs judge three uses of computing power, with a short calculation (15 min), then build a Right-Sizing Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Estimate the computing for a real workflow; preview Week 8's evaluations |

### Detailed instructor guide

#### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Extend Week 1's right-sizing from thinking to computing power.

- Read the bridge: was that much computing worth what it gained? Recall Week 6's 400 requests to raise a fluency score (3 min).
- Connect the terms clearly (4 min). In Week 1, **right-sizing** asked how much of the thinking to hand off, given the stakes and what you are trying to learn. This week asks the same question about computing: what size of model, how much thinking time, how often. Week 2's thinking time, Week 4's small models on your own computer, Week 5's always-on agents and Week 6's loops are all dials on the same budget.
- Open Module 3, Right-Sizing and Choosing a Model (3 min). This week counts the cost of computing. Next week asks how to show that a smaller, cheaper option is good enough, and Week 9 you run that test yourself.

#### Part 2. New Ideas: Counting the Cost (15 minutes)

**Objective:** Give students working figures for what AI use costs, show where costs multiply, and introduce a way to measure carbon per unit of work.

**A. Red AI and Green AI (3 min)**

- Schwartz, Dodge, Smith and Etzioni (2020) named **Red AI**: research that buys accuracy with ever more computing. **Green AI** is research that counts efficiency as a result, alongside accuracy.
- The distinction is about what a field values when it judges results, not about good and bad models. A field that reports only accuracy rewards spending.

**B. What a prompt costs (6 min)**

| Kind of use | Reported energy | Source |
|---|---|---|
| Median text prompt, Gemini apps | 0.24 Wh; 0.03 g CO2e; 0.26 mL water | Google, measured in real use (2025) |
| Typical chatbot question to the most capable models | Median 0.31 Wh (range 0.16–0.60) | Microsoft Research estimate, *Joule* (2026) |
| Long answer with long thinking time (about 5,000 tokens written) | About 3.9 Wh, roughly 13 times a typical question | Same study |
| Long agent tasks | Commonly estimated at tens of Wh or more | Summaries of recent estimates (2026) |

- **What is counted changes the number.** Google's 0.24 Wh counts the whole serving system, including idle machines and cooling. Counting only the chips actively working gives about 0.10 Wh. Both are honest; they draw the line in different places.
- A single short prompt is small. The **multiplier** is how many times a task runs: thinking length, loops, schedules and volume. Small costs add up when an agent repeats them.
- Costs are also local. Water for cooling, and where data centers are built, fall on particular communities. That is why per-prompt water figures are now reported.
- Google reported that energy per median prompt fell 33-fold in one year, while total data center electricity demand kept growing. Efficiency per use and total use can move in opposite directions. Week 11 examines this pattern by name.

**C. Measuring carbon per task (6 min)**

- An international standard, the Software Carbon Intensity (SCI) specification (ISO/IEC 21031:2024), measures carbon per task rather than a total: carbon = ((E × I) + M) per R. E is the energy used; I is how much carbon the electricity produces; M is the share of the hardware's manufacturing emissions; and R is the unit of work (per page, per user, per question).
- Read the formula as a set of choices, the way a historian reads any statistic: which energy is counted, which power grid is assumed, how much of the hardware's manufacture is assigned to this work, and per what unit. Each choice can be defended or challenged.
- In 2026 the Green Software Foundation approved a version for AI, extending the method across a model's whole life, from training to use.
- Why per task: it lets you compare designs for the same job, which is what right-sizing needs.

#### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Judge whether the computing fit each task, using a short calculation where needed, and turn the judgments into a checklist.

**Setup (2 min).** Pairs, with calculators or phones. "Nothing in these cases is broken. Decide whether the computing fit the task." Protect about three minutes of the pair time for the Case 2 arithmetic.

##### Lab handout (constructed for teaching)

**Case 1. The Tiered Setup**

> An environmental history student is analyzing 5,000 pages of 1930s Soil Conservation Service field reports. Her design: a small model on her own computer sorts pages into relevant or not; a mid-size model pulls out dates, counties and conservation practices from the relevant pages; a large model with long thinking time handles only the 60 pages the smaller models flag as unclear. In her methods section she reports estimated energy per page analyzed, using Google's 0.24 Wh median per request for every stage.

**Case 2. The Water-Policy Watch**

> A political science student sets an always-on agent to check 40 news sites every hour during a 15-week semester, and to summarize any article mentioning state water policy, using long thinking time on every check. In most hours nothing new appears.
>
> Calculate: the number of checks in the semester. The energy at 0.3 Wh per check, and at 3.9 Wh per check.

**Case 3. The Hymnal Index**

> A religious studies student is preparing an index of 2,000 hymn titles from a 19th-century hymnal collection: standardize capital letters, alphabetize ignoring "A" and "The" at the start, and merge duplicates. Remembering Week 2, she worries about the pull of the likely: many titles use old spellings, and about 40 are in Latin. To be safe, she uses the most capable model available, with long thinking time turned on, in batches of 100. The result is correct.

**Instructor key (not on the handout)**

- **Case 1. Good design, borrowed number.** Using a small model first and a large one only where needed is good design, and matches Week 4's advice to start on your own computer. But a median figure for short prompts doesn't fit long, whole-page inputs, and the long-thinking stage costs roughly ten times more per request; her estimate is likely low. She should report a range and state her assumptions, as the SCI approach requires. This is the strongest design of the three; it is Case 1 this week. Hold for the bridge the question of how she knew which small model was best.
- **Case 2. The multiplier.** 40 × 24 × 105 = 100,800 checks. At 0.3 Wh, about 30 kWh; at 3.9 Wh, about 393 kWh. For scale, 1 kWh runs a 1,000-watt microwave for an hour. Better design: start work when a new article appears rather than on the clock, filter with a cheap step, and use long thinking only on hits.
- **Case 3. A real risk, an oversized remedy.** Her worry was real, but long thinking on all 2,000 titles doesn't address it well: a model can still "correct" old spellings. A right-sized design sorts and merges with a spreadsheet or short script, which changes no spelling, and has a person check the 40 Latin titles and any merged duplicates. Listen for students who see that the smallest tool that does the job here isn't a model at all.

##### Pair discussion (13 min)

1. **Case 1:** What is good about the design? What is wrong with the estimate?
2. **Case 2:** Do the calculation. Which design changes would cut it most?
3. **Case 3:** Nothing went wrong. Why is this still a design problem?

##### Whole-class checklist (10 min)

Debrief each case for about a minute and a half, putting the Case 2 arithmetic on the board (5 min), then build the **Right-Sizing Checklist** (5 min):

1. **The smallest tool that does the job:** Consider a script or spreadsheet first, then a small model, then a large one, then long thinking time. Move up only when the task needs it.
2. **Count the multiplier:** How often × how much material × how long it thinks. Small costs per use add up in loops and schedules.
3. **Start on change, not on the clock:** Let new information start the work; filter cheaply before thinking expensively.
4. **Estimate and disclose:** Report cost per unit of work, with what you counted, your assumptions and a range.

#### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: computing budget (7 min).** For one AI-assisted workflow you use or plan to use, write three lines:

1. **Smallest tool:** Which step could use a smaller tool, or no model at all?
2. **Multiplier:** How often does it run, on how much material, and with how much thinking time?
3. **Estimate:** A rough energy range per week, with the figure you borrowed and why it may not fit.

**Bridge to Week 8 (3 min).** Return to Case 1. She chose the small model at the first stage of her setup as "the best small model for the job." A member of her thesis committee asks two questions: how does she know it is good enough, and should she be using it at all, since it is an open model from a Chinese lab? Today's checklist says to use the smallest tool *that does the job*. Next week is about how you know it does the job: how to build a small evaluation on your own material, use it to choose among a model on your own computer, a hosted open model and a large commercial model, and weigh the result against cost, privacy, license and where a model comes from.

**Closing bridge question:** How would you show that a smaller model is good enough for your task?

### Sources

- Schwartz, R., Dodge, J., Smith, N. A., and Etzioni, O. "Green AI." *Communications of the ACM* 63, no. 12 (2020): 54–63. https://arxiv.org/abs/1907.10597 (accessed 2026-11-16).
- Google. Technical paper on measuring the energy, emissions and water of serving Gemini, arXiv:2508.15734, August 2025. https://arxiv.org/abs/2508.15734 (accessed 2026-11-16). 0.24 Wh, 0.03 g CO2e and 0.26 mL water per median Gemini Apps text prompt; 0.10 Wh under an active-chip-only boundary; 33-fold energy reduction over 12 months.
- Microsoft Research study in *Joule* (2026): median 0.31 Wh per typical frontier-model query (interquartile range 0.16–0.60), about 3.91 Wh for long reasoning answers, as summarized by IntuitionLabs (September 2026) and Global Footprint Network (August 2026). Secondary; confirm against the paper before teaching.
- Global Footprint Network. "Energy consumption of AI" (August 2026), for ranges for long reasoning and agentic tasks. Secondary.
- ISO/IEC 21031:2024, Software Carbon Intensity (SCI) specification (published May 2024); Green Software Foundation, "SCI for AI Specification Ratified" (2026). https://greensoftware.foundation/standards/sci-ai/ (accessed 2026-11-16).


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 9 findings, including sources and secondary-source flags, measurement boundaries, local costs, a less obvious Case 1 and a lab-based bridge to Week 8.
- **v3**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Bridge rewritten for the redesigned Week 8 (evaluations for model selection).
  - Closing bridge now asks how to show a smaller model is good enough, and carries the committee member's question about a Chinese-lab model into Week 8's short geopolitics segment.
  - Block 1 and overview lines that previewed national strategies now preview evaluations.
  - Reason: Instructor decision, 2026-11-22: refocus Week 8 on proportionality and model evaluation; keep 5 minutes of geopolitics.
- **v4**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Draft 3 plain-language rewrite for the 15-week Honors edition.
  - All student-facing text rewritten in plain language against the approved word list (0 replaced terms; reading level grade 7.9).
  - Title: 'Using Only as Much AI as the Job Needs'. 'Cognitive' and 'compute proportionality' are both 'right-sizing', shown at two scales.
  - The standard's name (Software Carbon Intensity) moved to an instructor note; student text says 'carbon per task'.
  - Lab cases reordered: the strongest design (Tiered Setup) is now Case 1; the bridge builds on it.
  - Checklist renamed 'Right-Sizing Checklist'. Forward references: Week 9 (run the test), Week 11 (Jevons paradox).
