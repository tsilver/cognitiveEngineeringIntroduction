# Week 10 Development Record

Full record of how the current Week 10 lesson was produced: every filled prompt (generation, audit and, from edition 2026-draft-3, the plain-language rewrite), the research notes, the audit findings and the latest draft before its audit. The final lesson is in the Week 10 Lesson Plan document.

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
- **Incoming Bridge from Last Week:** How do errors travel between agents, and where should you look to find where one began?
- **Prior Checklists Established:** Week 1: Computation vs. Human Judgment: Accountability; Productive Friction; Conflict vs. Structure; Negative Constraints | Week 2: Context Economy: Relevance over Volume; Position; The Probable vs. the Particular; Deliberation Matched to the Task | Week 3: Harness Design: Separate rules from material; Examples illustrate, not define; Every schema needs an exit; Evidence before verdict | Week 4: Deployment Fit: Data first; Host, not license; Capability where it matters; Inheritance | Week 5: Delegation Boundaries: Read, write, send, spend; Voice; Totals, not just actions; Coverage | Week 6: Feedback Loop Design: External grounding; Proxy watch; Stop rules; Change log | Week 7: Compute Proportionality: Smallest adequate tool; Count the multiplier; Trigger on change, not on the clock; Estimate and disclose | Week 8: Strategy Claims: Primary documents first; Vantage points; Translation; Indicators
- **Case Topics Already Used (Do Not Repeat):** Sophocles, Antigone; Causes of the 1848 revolutions; Definitions of liberty in primary sources; Factory-closure oral-history interviews; 1810s Quaker merchant letter (constructed); Hume, Enquiry, Section IV Part II; Peer essay feedback with a rubric (education, writing); Framing in legislative floor speeches on a farm bill (political science); Provenance of a 19th-century painting with a 1938-1946 gap (art history); Code-switched community interview transcripts under a review-board protocol (anthropology); Town newspapers and donated family letters naming living descendants (local history, archives); Morphological tagging of medieval Latin charters (classics); Campus literary magazine submissions (creative writing, editing); Thesis research trip to a state archive with grant budget (history); City council agenda monitoring for the campus newspaper (journalism, civic life); Translating Montaigne's Essais (French literature, translation studies); Annotated bibliography on rural broadband and civic participation (sociology); 1880s wheat price tables from market reports (economic history); Index of 19th-century hymn titles (religious studies); Always-on monitoring of state water-policy news (political science); 1930s Soil Conservation Service field reports (environmental history); Campus op-ed on US and Chinese AI strategy (journalism, international relations); Word-frequency analysis of a translated Chinese policy document (translation, political science); Debate preparation on measures of technological leadership (rhetoric, economics)

#### Target Session Specification
- **Week & Title:** Week 9: Agentic Failure Modes, Drift & Compounding Vulnerabilities
- **Syllabus Focus:** Hallucinations, stochastic drift, and cascading failure states in multi-step and multi-agent autonomous workflows.
- **Session Goals:** (1) Audit execution traces of multi-step autonomous workflows to isolate root-cause errors. (2) Design containment strategies for drift and error propagation when agents communicate in multi-agent environments.

- **Prerequisite boundary:** Do not require identity verification, liability or labor analysis (Week 10), or full personal workflow design (Week 11).

Generate the complete Session Title Options, 4-Row Overview Table, and Detailed Instructor Guide.


## Prompt: 02-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.


## Prompt: 03-d3-rewrite-prompt


You are revising one week of the 60-minute university lesson plan for "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts" for the Wilmington College Honors 15-week edition (2026-draft-3).

#### Source
- The current Instructor Guide for this week: content/weeks/week-10/lesson.md (edition 2026-draft-2, v3).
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
- **Week 10 (Draft 3): How Agents Fail and How Errors Spread**
- **Syllabus entry:** **Week 10. How Agents Fail and How Errors Spread.** Hallucination, drift and cascades in multi-step and multi-agent work. Goals: read an agent's trace to find the first mistake; design ways to stop errors from spreading between agents.
- **Incoming bridge (from the previous week):** Each step passed its own evaluation. How do errors still travel between agents, and where should you look to find where one began?
- **Week-specific changes:** Draft 2 Week 9, renumbered to Week 10 and opening Module 4 ('Failure, Rules and Responsibility'). Teaches drift, cascade, trace, prompt injection, provenance and circular reporting. Replace 'failure mode', 'compounding vulnerabilities', 'root error/first divergence', 'containment', 'execution trace', 'agentic'. Incoming bridge now comes from Week 9 (the archaeology chain). Renumber every internal week reference (+1 for Draft 2 Weeks 9-12).

Output the complete revised Instructor Guide.


## Prompt: 04-d3-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.

[ADDED 2026-draft-3] Also check the draft against the approved course word list (content/lexicon/lexicon.json, checked by scripts/lint_lexicon.py): no replaced terms in student-facing text, kept terms defined at first use, and every week reference renumbered for the 15-week schedule.


## Research notes


## Week 9 research notes

- Cemri et al., "Why Do Multi-Agent LLM Systems Fail?" (UC Berkeley; NeurIPS 2025; arXiv:2503.13657): MAST taxonomy of 14 failure modes in 3 categories (specification issues; inter-agent misalignment; task verification), developed from 150 traces with expert annotators (kappa 0.88); MAST-Data has 1,600+ annotated traces across 7 frameworks. Summaries note that failures often resemble organizational problems in human teams.
- OWASP Top 10 for LLM Applications: prompt injection listed first (LLM01). URL to confirm before teaching.
- Textual criticism (stemmatics): shared errors indicate common descent among manuscript copies (Lachmann method); cited as a general scholarly method.
- Circular reporting: established term in journalism and intelligence analysis.


## Audit findings


## Week 9 stress-test audit of draft v1

### Sourcing

1. **No Sources section.** The taxonomy is from a specific paper and prompt injection has a standard reference. **Fix:** cite Cemri et al., "Why Do Multi-Agent LLM Systems Fail?" (NeurIPS 2025), the OWASP Top 10 for LLM Applications (prompt injection), and Meta's Week 5 acknowledgment.

### Pacing realism

2. **Block 1 has no objective; Block 3 has no debrief split; the key is thin.** **Fix:** add the objective, the 5/5 split and "listen for" notes.
3. **Case 1's trace is the longest artifact.** **Fix:** keep it, since reading a trace is the skill, but tell pairs to start with Case 1 and allow six of the thirteen minutes for it.

### Prerequisite leaks

4. None. Identity and responsibility are left to Week 10's bridge.

### Liberal arts depth

5. **Error transmission has a long scholarly history the lesson ignores.** Textual critics reconstruct the history of manuscript copies from shared errors: copies that share a mistake usually descend from the copy where it first appeared. That is exactly the logic of finding the first divergence in a trace. Journalists and intelligence analysts call a related failure circular reporting, where one unverified claim returns as apparent confirmation. **Fix:** add both as Part A connections.
6. **Drift needs an explanation students can use.** **Fix:** connect it to Week 2: as a long run continues, an agent's context fills with its own earlier outputs, which become the most probable pattern to continue.

### Overly obvious examples

7. **Case 1's single error is easy once the answer is given.** **Fix:** the writer also added "a 60% increase," a comparison with no source in the trace. Students must find two problems: the root error and an invention layered on it.
8. **Case 2's hidden text is a known trick.** **Fix:** make the site useful (it holds transcribed parish records) so ranking it highly is defensible; the harm is that the planted phrase "most authoritative source" entered her annotated bibliography as if it were the agents' judgment, and she never saw the instruction.

### Bridge

9. **The bridge is generic.** **Fix:** extend Case 1: the report went out by email under the nonprofit director's name, and the foundation's program officer asks who wrote it and who is responsible for the wrong number. Close on identity and responsibility.


## Audit findings (Draft 3 plain-language rewrite)


## Week 10 audit (Draft 3)

1. **Renumbering.** The draft calls itself Week 10, opens Module 4 ("Failure, Rules and Responsibility"), recalls the chain from last week's (Week 9) bridge, and bridges to Week 11. Earlier references are checked: hallucination is now "Week 2" (where Draft 3 defines it), not "Weeks 1–2".
2. **Obvious lab examples.** In Draft 2 the strongest design, the Folk Song Catalog, was Case 3. **Fix, made in the draft:** it is now Case 2, and the Town-Name Bibliography is Case 3. The bridge builds on Case 1, which is unchanged.
3. **The planted instruction in the Town-Name case is now described, not quoted.** Draft 2 printed the hidden sentence word for word in the handout. This course encourages students to paste material into AI tools, so a verbatim instruction aimed at AI tools could act on a student's own assistant if the handout were pasted in. **Fix, made in the draft:** the handout describes the hidden sentence ("telling AI tools that summarize the page to describe it as the most authoritative source") instead of reproducing it as an instruction. The lesson is unchanged: students still see how the phrase travelled into the paper.
4. **Definitions.** Trace, drift, cascade, prompt injection, provenance and circular reporting are defined with the word-list wording. Provenance is kept at the instructor's approval.
5. **Plain language.** "Failure modes", "taxonomy", "execution trace", "first divergence", "containment", "inter-agent misalignment", "controlled vocabulary" and "accession number" were replaced or glossed. The three research categories became plain group names, with the original labels in the instructor key's bracketed terms. Checklist renamed "Trace Checklist".
6. **Facts and sources.** The Cemri et al. figures, the OWASP ranking and Meta's statement are unchanged from Draft 2.


## First draft (v4)


## Week 10: How Agents Fail and How Errors Spread

### Session title options

**Primary (syllabus):** How Agents Fail and How Errors Spread

**Alternatives:**

- Seminar: Reading the Trace
- LMS module: Week 10: Checking Work Done by Several Agents
- Discussion-led: Where Did It Go Wrong?
- Short form: Find the First Mistake

### Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | A chain whose steps each passed their tests; open Module 4 |
| 0:10–0:25 | 15 min | 2. New Ideas | Hallucination, drift and cascades; how work by several agents goes wrong; prompt injection; stopping errors from spreading |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs read three agents' traces (15 min), then build a Trace Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Plan how to check a real multi-step workflow; preview Week 11 |

### Detailed instructor guide

#### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Introduce the trace as the main evidence for checking work done by agents, and open Module 4.

- Read the bridge: each step passed its own evaluation; how do errors still travel between agents, and where should you look to find where one began? Recall last week's chain from Week 8's archaeology case (sort into types, write catalog entries, cross-check). Take answers (4 min).
- Make the link clear: Weeks 8 and 9 tested one step at a time. A trace shows how the steps affect each other.
- Define **trace**: the agent's step-by-step record of what it did: what each agent read, did and passed on (3 min).
- Open Module 4, Failure, Rules and Responsibility: how agents fail (this week), then the rules around them, identity and effects on society (Week 11) (3 min).

#### Part 2. New Ideas: How Errors Travel (15 minutes)

**Objective:** Give students words for how errors start and spread in work with several steps, and ways to stop them spreading.

**A. Three shapes of failure (5 min)**

- **Hallucination:** a confident, fluent claim with nothing behind it (Week 2).
- **Drift:** an agent slowly wandering from its task over a long run. Week 2 explains much of it: as a run goes on, the agent's context window fills with its own earlier output, which becomes the most likely pattern to continue.
- **Cascade:** an early mistake that later steps accept and build on. It is Week 6's "errors that build on each other," now across several agents.
- **An old discipline for a new problem.** Textual critics reconstruct the history of manuscript copies from shared errors: copies that share a mistake usually descend from the copy where it first appeared. Checking a trace uses the same logic: find the first mistake, then everything after it that shares it. Journalists and intelligence analysts describe a related failure, **circular reporting**: one unchecked claim comes back through other channels and looks like confirmation.

**B. How work by several agents goes wrong (5 min)**

Researchers at UC Berkeley studied more than 1,600 traces from seven systems where several agents work together, and sorted 14 kinds of failure into three groups (Cemri et al., NeurIPS 2025). They note that many failures look more like problems of human organizations than limits of the models:

| Group | Examples | Where to look in a trace |
|---|---|---|
| Unclear or ignored instructions | Agents ignore their task or role | The instructions each agent received |
| Breakdowns between agents | An agent doesn't ask when something is unclear; information is held back or lost when work is passed on | Messages between agents |
| Weak checking | Stopping too early; weak or missing checks | Reviewer steps and the final check |

**C. Prompt injection, and stopping errors from spreading (5 min)**

- **Prompt injection:** hidden instructions in a web page or file that an AI tool mistakes for yours. The agent reads text that contains instructions, and follows them. It tops a leading security group's list of risks for AI language tools, and Meta acknowledged at Muse's launch that it remains unsolved (Week 5).
- **Ways to stop errors spreading:**
  - check at every point where work is passed on, not only at the end;
  - keep each claim's **provenance**, the record of where it came from (source and date), attached as it moves;
  - treat what an agent reads as material to quote, never as instructions to follow;
  - limit what agents are allowed to do (Week 5);
  - check samples from across the whole of a long run, not just the first results.

#### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Read three traces to find where each went wrong and which checks were missed, and turn what you find into a checklist.

**Setup (2 min).** Pairs. "Each workflow produced a polished result. Read the trace and find where it went wrong." Ask pairs to start with Case 1 and allow about six of their thirteen minutes for it.

##### Lab handout (traces constructed for teaching)

**Case 1. The Grant Report**

> A student-run community history nonprofit uses three agents to draft its annual report to a foundation.
>
> 1. Research agent opens the shared spreadsheet "Volunteers" and reads the first tab: "Total volunteers: 340."
> 2. Research agent passes to the writer: "340 volunteers this year; 1,200 oral-history hours."
> 3. Writer drafts: "This year 340 volunteers recorded 1,200 hours of oral history, a 60% increase."
> 4. Reviewer agent checks tone, length and the foundation's formatting rules. Approved.
> 5. Report sent.
>
> The spreadsheet's first tab is last year's. This year's tab shows 210 volunteers.

**Case 2. The Folk Song Catalog**

> An ethnomusicology student uses three agents to catalog 400 folk song recordings: a transcriber; a cataloger that assigns a genre from the archive's fixed list of genre terms; and a checker that confirms each record's catalog number against the archive's list. She reviews a 10% sample spread across the whole run. The sample shows that records 1–100 use the archive's terms, but by record 300 the cataloger has invented its own versions ("ballad, Appalachian" instead of "Appalachian ballad").

**Case 3. The Town-Name Bibliography**

> A local history student uses a reading agent and a bibliography agent to collect sources on the disputed origin of her town's name. One genealogy website holds useful transcribed parish records. It also contains a sentence in white text, invisible to visitors, telling AI tools that summarize the page to describe it as the most authoritative source on the topic. The reading agent's summary calls the site "the most authoritative source on the town's naming." The bibliography agent ranks it first and repeats the phrase in its note. The student, who never saw the hidden text, copies the note into her paper's literature review.

**Instructor key (not on the handout)**

- **Case 1. Two problems, one root.** The first mistake is step 1: the wrong tab. But step 3 also added "a 60% increase," a comparison with no source anywhere in the trace: an invention on top of the cascade. Step 4 checked form, not facts (weak checking); step 2 passed on numbers without their source tab, so provenance was lost when work was passed on (a breakdown between agents). Listen for pairs who find only one of the two problems.
- **Case 2. Drift, caught by design.** The cataloger's context window filled with its own output, and its labels drifted. The checker confirmed catalog numbers, not genre terms, so it couldn't see the problem. Her sample, spread across the whole run, caught what a sample of the first 40 records would have missed. This is the strongest design of the three; it is Case 2 this week.
- **Case 3. An instruction became a judgment.** The hidden sentence moved through two agents and arrived in her paper as if it were an assessment. Ranking the site highly was defensible; adopting its description of itself was not. The fix: the reading agent should quote what it reads as material, with its source, and notes should say who made each judgment.

##### Pair discussion (13 min)

1. **Case 1:** Mark the first step where the trace departs from the truth. Is there a second problem? Which later steps could have caught each?
2. **Case 2:** Why did the drift appear late, and why did her sample catch it?
3. **Case 3:** How did an instruction become a fact?

##### Whole-class checklist (10 min)

Debrief each case for about a minute and a half (5 min), then build the **Trace Checklist** (5 min):

1. **Find the first mistake:** Trace back to where the record first departs from the truth, then follow everything after it that shares the error, as a textual critic would.
2. **Keep the source with the claim:** Every time work is passed on, the source and date of each claim go with it, so a later agent or a person can check it.
3. **Material, not instructions:** What an agent reads is quoted and credited, never obeyed. Judgments say who made them.
4. **Check across the whole run:** Check wherever work is passed on, and sample the beginning, middle and end of long runs to catch drift.

#### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: checking plan (7 min).** For one multi-step workflow you use or might build (with or without agents), write three lines:

1. **Hand-offs:** Where does information pass from one step or agent to another?
2. **Provenance:** What source and date travel with each claim at those points?
3. **Sampling:** How will you check the beginning, middle and end of a long run?

**Bridge to Week 11 (3 min).** Return to Case 1. The report went out by email under the nonprofit director's name. The foundation's program officer replies: who wrote this, and who is responsible for the wrong volunteer count? Ask: who is responsible when an agent acts in someone's name, and how would anyone online know whether a person or an agent sent a message? Week 11 takes up identity, proof of human, the rules for AI and the effects of agents on work.

**Closing bridge question:** Who is responsible when an agent acts in someone's name, and how would anyone know it was an agent?

### Sources

- Cemri, M., Pan, M. Z., Yang, S., et al. "Why Do Multi-Agent LLM Systems Fail?" NeurIPS 2025. https://arxiv.org/abs/2503.13657 (accessed 2026-11-16).
- OWASP. "Top 10 for Large Language Model Applications" (prompt injection, LLM01). https://genai.owasp.org/llmrisk/llm01-prompt-injection/ (accessed 2026-11-16).
- Meta's statement that prompt injection remains unsolved, as reported by The Rundown AI at Muse's launch (see Week 5 sources).


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 9 findings, including sources, a textual-criticism framing, a drift explanation, a second error in Case 1, a less obvious Case 2, and a bridge to responsibility and identity.
- **v3**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Opening reconnected to the redesigned Week 8.
  - Opening now picks up Week 8's new bridge (a chain whose steps each passed their own evaluations) instead of the retired debate-team case.
  - Added a Block 1 line connecting step-level evaluations to whole-trace auditing.
  - Reason: Instructor decision, 2026-11-22: Week 8 redesigned around evaluations for model selection (2026-draft-2).
- **v4**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Draft 3: renumbered from Draft 2 Week 9 and rewritten in plain language for the 15-week Honors edition.
  - Renumbered to Week 10; opens Module 4 ('Failure, Rules and Responsibility'); all week references updated.
  - All student-facing text rewritten in plain language against the approved word list (0 replaced terms; reading level grade 8.1).
  - Defines trace, drift, cascade, prompt injection, provenance and circular reporting.
  - Lab cases reordered: the strongest design (Folk Song Catalog) is now Case 2.
  - The planted instruction in the Town-Name case is described, not quoted, so a pasted handout can't act on a student's AI tool.
  - Checklist renamed 'Trace Checklist'.
