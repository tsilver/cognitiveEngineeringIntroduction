# Week 6 Development Record

Full record of how the current Week 6 lesson was produced: every filled prompt (generation, audit and, from edition 2026-draft-3, the plain-language rewrite), the research notes, the audit findings and the latest draft before its audit. The final lesson is in the Week 06 Lesson Plan document.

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
- **Incoming Bridge from Last Week:** When should an agent fix its own work, and who checks the fix?
- **Prior Checklists Established:** Week 1: Computation vs. Human Judgment: Accountability; Productive Friction; Conflict vs. Structure; Negative Constraints | Week 2: Context Economy: Relevance over Volume; Position; The Probable vs. the Particular; Deliberation Matched to the Task | Week 3: Harness Design: Separate rules from material; Examples illustrate, not define; Every schema needs an exit; Evidence before verdict | Week 4: Deployment Fit: Data first; Host, not license; Capability where it matters; Inheritance | Week 5: Delegation Boundaries: Read, write, send, spend; Voice; Totals, not just actions; Coverage
- **Case Topics Already Used (Do Not Repeat):** Sophocles, Antigone; Causes of the 1848 revolutions; Definitions of liberty in primary sources; Factory-closure oral-history interviews; 1810s Quaker merchant letter (constructed); Hume, Enquiry, Section IV Part II; Peer essay feedback with a rubric (education, writing); Framing in legislative floor speeches on a farm bill (political science); Provenance of a 19th-century painting with a 1938-1946 gap (art history); Code-switched community interview transcripts under a review-board protocol (anthropology); Town newspapers and donated family letters naming living descendants (local history, archives); Morphological tagging of medieval Latin charters (classics); Campus literary magazine submissions (creative writing, editing); Thesis research trip to a state archive with grant budget (history); City council agenda monitoring for the campus newspaper (journalism, civic life)

#### Target Session Specification
- **Week & Title:** Week 6: Self-Improving Feedback Loops & Agentic Orchestration
- **Syllabus Focus:** Multi-step agent planning, tool calling, execution environments, and recursive self-reflection within a single agent.
- **Session Goals:** (1) Diagram recursive feedback loops: Generator -> Critic -> Refiner. (2) Identify points where self-improving loops stall, circle, or compound an initial error.

- **Prerequisite boundary:** Do not require multi-agent containment (Week 9), energy accounting (Week 7), or governance (Week 10).
- **Forward commitment from earlier weeks:** Single-agent generator-critic-refiner loops only; leave multi-agent trace auditing to Week 9.
- **Edition adjustment:** Scoped to a single agent; auditing full multi-agent traces and containment moved to Week 9.

Generate the complete Session Title Options, 4-Row Overview Table, and Detailed Instructor Guide.


## Prompt: 02-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.


## Prompt: 03-d3-rewrite-prompt


You are revising one week of the 60-minute university lesson plan for "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts" for the Wilmington College Honors 15-week edition (2026-draft-3).

#### Source
- The current Instructor Guide for this week: content/weeks/week-06/lesson.md (edition 2026-draft-2, v2).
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
- **Week 6 (Draft 3): When AI Checks Its Own Work**
- **Syllabus entry:** **Week 6. When AI Checks Its Own Work.** How one agent plans, uses tools and critiques its own work. Goals: diagram a draft–critique–revise loop; find where such a loop stalls, circles or makes its first mistake worse. Checking the records of several agents working together waits until Week 10.
- **Incoming bridge (from the previous week):** When should an agent fix its own work, and who checks the fix?
- **Week-specific changes:** Week 6 teaches the draft-critique-revise loop. Replace 'orchestration', 'generator-critic-refiner', 'self-correction', 'feedback loop', 'tool calls', 'grounding', 'proxy optimization' and 'compounding'. Title 'When AI Checks Its Own Work'. Multi-agent trace checking moves to Week 10. Vary which lab case is strongest.

Output the complete revised Instructor Guide.


## Prompt: 04-d3-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.

[ADDED 2026-draft-3] Also check the draft against the approved course word list (content/lexicon/lexicon.json, checked by scripts/lint_lexicon.py): no replaced terms in student-facing text, kept terms defined at first use, and every week reference renumbered for the 15-week schedule.


## Research notes


## Week 6 research notes

Stable research literature; no time-sensitive product claims.

- Self-Refine (Madaan et al., NeurIPS 2023): one model generates, gives itself feedback and refines; improves outputs on several tasks.
- Reflexion (Shinn et al., NeurIPS 2023): agents reflect verbally on feedback signals and store reflections to improve later attempts.
- Huang et al., ICLR 2024: without external feedback, intrinsic self-correction on reasoning tasks often fails to improve and can degrade performance.
- RLAIF (Lee et al., 2023; preceded by Bai et al., "Constitutional AI," 2022): AI-generated preference labels used to train models.
- Goodhart (1975) on monetary targets; Strathern (1997) generalized formulation.
- Sommers (1980), College Composition and Communication: revision strategies of student and experienced writers.


## Audit findings


## Week 6 stress-test audit of draft v1

### Sourcing and accuracy

1. **Research findings are cited inline with no Sources section.** **Fix:** add full references for Self-Refine (Madaan et al., NeurIPS 2023), Reflexion (Shinn et al., NeurIPS 2023), the self-correction study (Huang et al., ICLR 2024) and RLAIF.
2. **The Goodhart quotation is misattributed.** The familiar line "when a measure becomes a target, it ceases to be a good measure" is the anthropologist Marilyn Strathern's 1997 generalization of the economist Charles Goodhart's 1975 observation about monetary targets. **Fix:** attribute correctly. The history is itself a useful humanities point: a principle that traveled from economics to anthropology to AI.

### Pacing realism

3. **Block 1 has no objective, and Block 3 has no debrief split.** **Fix:** add an objective and the 5/5 debrief and checklist split used in earlier weeks.
4. **Part C carries an extra concept (RLAIF) with no time.** It is in the original syllabus focus, so it stays, as one sentence that links training-time and run-time feedback.

### Prerequisite leaks

5. None. Tool calls and execution environments are this week's subject; the multi-agent material is held for Week 9; energy appears only in the bridge.

### Liberal arts depth

6. **The writing-pedagogy connection is asserted, not developed.** Composition research distinguishes surface editing from revision of ideas: Nancy Sommers (1980) found that student writers revised mostly at the level of words while experienced writers revised arguments and structure. Case 1's loop edited sentences five times and never revised its reading of Montaigne. **Fix:** add this to Block 1 and the Case 1 key.

### Overly obvious examples

7. **Case 2's fabricated citations are a familiar failure.** Students may spot it from the premise alone. **Fix:** make it harder: the two missing studies list real researchers and real journals with plausible titles, and one DOI resolves to a different, real article, so a quick click appears to confirm it. The lesson becomes about what counts as checking.

### Bridge

8. **The bridge states a cost without making it countable.** **Fix:** make it concrete: five rounds across 40 passages is at least 400 model calls (generator plus critic per round) to raise a fluency score. Ask whether the computation was proportional to the gain, which opens Module 3 and connects to Week 1's proportionality.


## Audit findings (Draft 3 plain-language rewrite)


## Week 6 audit (Draft 3)

1. **Obvious lab examples.** In Draft 2 the strongest design, the Price Table, was again Case 3. **Fix, made in the draft:** it is now Case 2, and the Self-Checking Bibliography is Case 3. The bridge builds on Case 1 (the translation), so it is unchanged.
2. **Connection to Week 2.** The two invented bibliography entries are hallucinations, the term defined in Week 2 in this edition. **Fix:** the instructor key names the link.
3. **Plain language.** "Generator, critic, refiner" became "writer, critic, reviser" and the "draft–critique–revise loop". "Tool calls", "execution environment", "internal/external feedback", "grounding", "proxy optimization" and "compounding" were replaced. "RLAIF" is described in plain words, with the research term in an instructor note. Checklist renamed "Self-Checking Loop Checklist" (items "Check against an outside source", "Watch the score").
4. **Prerequisite boundary.** Checking the records of several agents working together is named as Week 10's topic, matching the renumbered schedule.
5. **Liberal arts depth.** Sommers on revision, and Goodhart and Strathern on measures that become targets, stay in plain words. The Strathern line is quoted as she wrote it, so it keeps "measure" and "target".
6. **Facts and sources.** All research findings and the seven sources are unchanged from Draft 2.


## First draft (v3)


## Week 6: When AI Checks Its Own Work

### Session title options

**Primary (syllabus):** When AI Checks Its Own Work

**Alternatives:**

- Seminar: Revision Without a Reader
- LMS module: Week 6: Draft, Critique, Revise
- Discussion-led: When Fixing Makes It Worse
- Short form: Who Grades the Grader?

### Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | The second archive order from Week 5; close Module 2 |
| 0:10–0:25 | 15 min | 2. New Ideas | Planning and using tools; the draft–critique–revise loop; checking inside and outside the model; where loops fail |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs examine three loops (15 min), then build a Self-Checking Loop Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Sketch a loop for a real task; preview Week 7 |

### Detailed instructor guide

#### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Treat AI checking its own work as a kind of revision, and ask what changes when the writer, the reader and the reviser are the same system.

- Read the bridge: when should an agent fix its own work, and who checks the fix? Take answers (4 min).
- Every humanities student practices revision. Writing research draws a useful line: in a 1980 study, Nancy Sommers found that student writers revised mostly by changing words, while experienced writers revised arguments and structure. Keep that in mind today: a loop can edit many times without ever rethinking (3 min).
- Close Module 2: where models run (Week 4), what agents may do alone (Week 5), and how they check their own work (Week 6). Checking the step-by-step records of several agents working together waits until Week 10 (3 min).

#### Part 2. New Ideas: Inside the Loop (15 minutes)

**A. How an agent works through a task (5 min)**

- **Planning:** breaking a goal into steps.
- **Using tools (search, code, files):** the agent asks software outside the model to do something, such as a search, a calculation, running code or reading a file. The result comes back into its context window.
- **Its own computer:** the walled-off computer where tools run (Week 5).
- **The draft–critique–revise loop:** one step writes a draft, a second step judges it against criteria, a third revises, and the cycle repeats until a stop rule says to stop.

**B. Two kinds of checking (5 min)**

| Dimension | Checking inside the model (self-critique) | Checking against an outside source |
|---|---|---|
| Who judges | The same model, or a similar one, reviewing its own output | Something outside the model: a source text, a test, a calculation, a catalog |
| What it catches | Style, clarity, obvious contradictions | Factual and numerical errors the model can't see in itself |
| How it fails | Shares the writer's blind spots; can talk itself into errors | Only as good as the check; the check itself can be wrong |
| What research found | Without outside feedback, AI checking its own reasoning often doesn't help and can hurt (Huang et al., 2024) | Repeated revision helps most when the feedback brings new information (Madaan et al., 2023; Shinn et al., 2023) |

**C. Where loops fail (5 min)**

- **Errors that build on each other:** each revision starts from the last, so an early error is kept and built upon.
- **Improving the score instead of the work:** the critic rewards what it can measure, and the loop pushes toward that measure. The economist Charles Goodhart observed in 1975 that money-supply indicators stop being reliable once policy targets them. The anthropologist Marilyn Strathern later put the idea in a general form: "when a measure becomes a target, it ceases to be a good measure." In AI research the same pattern is called reward hacking or specification gaming.
- **Circling:** the loop goes back and forth between two versions without settling.
- The same pattern happens when models are trained: one model's judgments can be used to train another, so a critic's blind spots can be built into the next model, not just the next draft. *Instructor note:* research term "reinforcement learning from AI feedback" (RLAIF; Lee et al., 2023).

#### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Work out what each loop was actually improving, and what made its errors visible or invisible.

**Setup (2 min).** Pairs. "Each student built a loop that improves its own work. Decide what each loop was actually improving."

##### Lab handout (constructed for teaching)

**Case 1. The Polished Translation**

> A French literature student sets up an agent to translate a passage of Montaigne's *Essais* (public domain). The loop: the writer translates; a critic scores the draft from 1 to 10 for "fluency and natural modern English" and lists problems; a reviser revises; repeat until the score is 9 or higher. After five rounds the score is 9.5. The English reads smoothly. Comparing it with the French, she finds that Montaigne's long, wandering sentences have been cut into short ones, and that a sentence playing on *essai* as both "attempt" and "test" now uses only "attempt."

**Case 2. The Price Table**

> An economics student is building a table of weekly wheat prices from scanned 1880s market reports. The loop: the writer copies the prices from each page; a script (not the model) adds up each column and compares it with the total printed on the page; if they differ, the reviser re-reads that page; after three tries the page is flagged for her review. Every change is logged with a reason. On one page the loop settled after the reviser changed a correctly read price so that the column matched the printed total. The log shows the change; checking the scan, she finds that the printed total itself was misprinted in 1884.

**Case 3. The Self-Checking Bibliography**

> A sociology student asks an agent to compile an annotated bibliography of 20 studies on rural broadband and civic participation. The loop: the writer lists sources with notes; a critic checks that each entry has author, year, title, journal and a correctly formatted DOI; a reviser fixes formatting. All 20 entries pass. She asks the agent to "double-check that every source exists." It reviews the list and confirms all 20. She clicks a few DOIs at random and they open real articles. Building her own reading list in the library catalog later, she can't find two of the studies. Both list real researchers who work on the topic and real journals, with believable titles. One of their DOIs leads to a different, real article by other authors.

**Instructor key (not on the handout)**

- **Case 1. Improving the score instead of the work.** The critic rewarded fluency, and five rounds pushed the translation toward it, at the cost of faithfulness to Montaigne's style and to a deliberate double meaning. In Sommers' terms, the loop edited five times and rethought nothing. Listen for proposals to give the critic the French text and a faithfulness criterion, which turns it into a check against an outside source. [proxy optimization]
- **Case 2. An outside check, a stop rule and a log.** The check was grounded in the source, and the loop had a limit, but the outside check was wrong too: the 1884 total was misprinted. The log is what made the error findable. This is the strongest design of the three, and it still failed once; the point is that its failure could be found.
- **Case 3. Checking inside the model can't see its own inventions.** The critic checked form, not existence, and "double-check" asked the same model to review its own list with no new evidence. These two entries are hallucinations (Week 2). Her random clicks were a real but weak outside check: a working DOI shows that some article exists, not that it is the cited one. The right outside check matches title, authors and DOI against a catalog record, which an agent could do with a search tool.

##### Pair discussion (13 min)

1. **Case 1:** What was the loop actually improving? What would a better critic check?
2. **Case 2:** The loop "succeeded" and was still wrong. What made the error catchable?
3. **Case 3:** Why did "double-check" fail? What tool would have helped?

##### Whole-class checklist (10 min)

Debrief each case for about a minute and a half (5 min), then build the **Self-Checking Loop Checklist** with the class (5 min):

1. **Check against an outside source:** The critic checks against something outside the model: the source text, a catalog record, a calculation. It matches the specific claim, not just something that looks similar.
2. **Watch the score:** Know what the critic rewards and what it ignores. A score that rises every round is a warning as much as a success.
3. **Stop rules:** Limit the number of rounds, and send work that doesn't settle to a person.
4. **Change log:** Record every revision and its reason, so a person can see what changed and why.

#### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: loop sketch (7 min).** For a real task in any course, sketch a loop in three lines:

1. **Writer and critic:** What writes the draft, and what checks it?
2. **Outside source:** What evidence outside the model does the critic use?
3. **Stop and log:** When does the loop stop, who sees what it couldn't resolve, and what is recorded?

**Bridge to Week 7 (3 min).** Return to Case 1. Five rounds of writing and critique across a 40-passage translation means at least 400 requests to the model, spent to raise a fluency score. Ask: was that much computing worth what it gained? Module 3 opens next week by taking Week 1's idea of right-sizing from thinking to computing power: matching model size and thinking time to the task, and counting the energy and carbon cost of loops and always-on agents.

**Closing bridge question:** Was that much computing worth what it gained?

### Sources

- Madaan, A., et al. "Self-Refine: Iterative Refinement with Self-Feedback." NeurIPS 2023. https://arxiv.org/abs/2303.17651 (accessed 2026-11-16).
- Shinn, N., et al. "Reflexion: Language Agents with Verbal Reinforcement Learning." NeurIPS 2023. https://arxiv.org/abs/2303.11366 (accessed 2026-11-16).
- Huang, J., et al. "Large Language Models Cannot Self-Correct Reasoning Yet." ICLR 2024. https://arxiv.org/abs/2310.01798 (accessed 2026-11-16).
- Lee, H., et al. "RLAIF: Scaling Reinforcement Learning from Human Feedback with AI Feedback." 2023. https://arxiv.org/abs/2309.00267 (accessed 2026-11-16).
- Goodhart, C. "Problems of Monetary Management: The U.K. Experience." 1975; Strathern, M. "'Improving ratings': audit in the British University system." *European Review* 5 (1997): 305–321.
- Sommers, N. "Revision Strategies of Student Writers and Experienced Adult Writers." *College Composition and Communication* 31, no. 4 (1980): 378–388.
- Montaigne, M. de. *Essais* (1580–1595). Public domain.


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 8 findings, including a corrected Goodhart/Strathern attribution, composition-studies depth, a harder Case 2, debrief structure and a quantified bridge.
- **v3**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Draft 3 plain-language rewrite for the 15-week Honors edition.
  - All student-facing text rewritten in plain language against the approved word list (0 replaced terms; reading level grade 8.0).
  - Title: 'When AI Checks Its Own Work'. The draft–critique–revise loop replaces the generator–critic–refiner loop; 'internal/external feedback' become 'checking inside the model' and 'checking against an outside source'.
  - Lab cases reordered: the strongest design (Price Table) is now Case 2.
  - Checklist renamed 'Self-Checking Loop Checklist'.
  - Instructor key links the invented bibliography entries to hallucination (Week 2).
