# Week 12 Development Record

Full record of how the current Week 12 lesson was produced: every filled prompt (generation, audit and, from edition 2026-draft-3, the plain-language rewrite), the research notes, the audit findings and the latest draft before its audit. The final lesson is in the Week 12 Lesson Plan document.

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
- **Incoming Bridge from Last Week:** If you had to design the workflow, where would the human checkpoints go?
- **Prior Checklists Established:** Week 1: Computation vs. Human Judgment: Accountability; Productive Friction; Conflict vs. Structure; Negative Constraints | Week 2: Context Economy: Relevance over Volume; Position; The Probable vs. the Particular; Deliberation Matched to the Task | Week 3: Harness Design: Separate rules from material; Examples illustrate, not define; Every schema needs an exit; Evidence before verdict | Week 4: Deployment Fit: Data first; Host, not license; Capability where it matters; Inheritance | Week 5: Delegation Boundaries: Read, write, send, spend; Voice; Totals, not just actions; Coverage | Week 6: Feedback Loop Design: External grounding; Proxy watch; Stop rules; Change log | Week 7: Compute Proportionality: Smallest adequate tool; Count the multiplier; Trigger on change, not on the clock; Estimate and disclose | Week 8: Strategy Claims: Primary documents first; Vantage points; Translation; Indicators | Week 9: Trace Audit & Containment: Find the first divergence; Provenance travels with claims; Content is data, not instructions; Check across the whole run | Week 10: Agent Accountability: Identity is not permission; A human behind it is not a human deciding; Consent travels with data; Count total effects
- **Case Topics Already Used (Do Not Repeat):** Sophocles, Antigone; Causes of the 1848 revolutions; Definitions of liberty in primary sources; Factory-closure oral-history interviews; 1810s Quaker merchant letter (constructed); Hume, Enquiry, Section IV Part II; Peer essay feedback with a rubric (education, writing); Framing in legislative floor speeches on a farm bill (political science); Provenance of a 19th-century painting with a 1938-1946 gap (art history); Code-switched community interview transcripts under a review-board protocol (anthropology); Town newspapers and donated family letters naming living descendants (local history, archives); Morphological tagging of medieval Latin charters (classics); Campus literary magazine submissions (creative writing, editing); Thesis research trip to a state archive with grant budget (history); City council agenda monitoring for the campus newspaper (journalism, civic life); Translating Montaigne's Essais (French literature, translation studies); Annotated bibliography on rural broadband and civic participation (sociology); 1880s wheat price tables from market reports (economic history); Index of 19th-century hymn titles (religious studies); Always-on monitoring of state water-policy news (political science); 1930s Soil Conservation Service field reports (environmental history); Campus op-ed on US and Chinese AI strategy (journalism, international relations); Word-frequency analysis of a translated Chinese policy document (translation, political science); Debate preparation on measures of technological leadership (rhetoric, economics); Annual report of a community history nonprofit (public history); Disputed origin of a town's name from genealogy sources (local history); Metadata for 400 folk song recordings (ethnomusicology); Class trip tickets with proof-of-human limits (theater studies); Downloading a county historical society's newsletters for model training (digital humanities); AI drafting in a city housing office (sociology of work, public administration)

#### Target Session Specification
- **Week & Title:** Week 11: Designing a Deliberate Cognitive Engineering Workflow
- **Syllabus Focus:** Synthesizing tool selection, privacy safeguards, and proportional compute into a unified workflow.
- **Session Goals:** (1) Construct an end-to-end research or analytical workflow that balances local vs. cloud tools, autonomous agents, and human checkpoints. (2) Document failure modes and establish an auditing rubric for personal AI systems.

- **Prerequisite boundary:** All prior weeks are available. Do not preview capstone defense logistics beyond the bridge.

Generate the complete Session Title Options, 4-Row Overview Table, and Detailed Instructor Guide.


## Prompt: 02-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.


## Prompt: 03-d3-rewrite-prompt


You are revising one week of the 60-minute university lesson plan for "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts" for the Wilmington College Honors 15-week edition (2026-draft-3).

#### Source
- The current Instructor Guide for this week: content/weeks/week-12/lesson.md (edition 2026-draft-2, v3).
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
- **Week 12 (Draft 3): Designing Your Own AI Workflow**
- **Syllabus entry:** **Week 12. Designing Your Own AI Workflow.** Combining tool choice, privacy protections and right-sizing into one workflow. Goals: build a research workflow from start to finish with clear human checkpoints; write an audit rubric for it. Toolkit draft due.
- **Incoming bridge (from the previous week):** If you had to design the workflow, where would the human checkpoints go?
- **Week-specific changes:** Draft 2 Week 11, renumbered to Week 12; opens Module 5 ('Your Workflow and Its Defense'). Toolkit DRAFT now due this week (final due Week 13); the capstone defense is an oral defense in Weeks 14-15, not Week 12. Update the rubric and every reference to the Week 12 gallery defense. Defines Deliberate AI Toolkit. Replace 'allocation', 'Deliberate Cognitive Engineering Workflow', 'compute proportionality'. Use the renamed checklists from Weeks 1-11.

Output the complete revised Instructor Guide.


## Prompt: 04-d3-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.

[ADDED 2026-draft-3] Also check the draft against the approved course word list (content/lexicon/lexicon.json, checked by scripts/lint_lexicon.py): no replaced terms in student-facing text, kept terms defined at first use, and every week reference renumbered for the 15-week schedule.


## Research notes


## Week 11 research notes

Synthesis week; no new external claims. The allocation map draws on the ten checklists in content/continuity-log.json. Week 12 readings verified 2026-11-16: Narayanan and Kapoor, "AI as Normal Technology," Knight First Amendment Institute, April 15, 2025; Kokotajlo, Alexander, Larsen, Lifland and Dean, "AI 2027," April 2025; Kapoor, Narayanan, Kokotajlo, Lifland et al., "Common Ground between AI 2027 & AI as Normal Technology," Asterisk Magazine, November 12, 2025.


## Audit findings


## Week 11 stress-test audit of draft v1

### Accuracy and consistency

1. **"Writing: Human" contradicts the course AI policy.** The policy permits documented AI use on any assignment. Writing should be human-led, with bounded compute for mechanical tasks (formatting, citation checking), not AI-free by rule. **Fix:** revise the row.
2. **The allocation map omits Week 8.** Every checklist from the term should appear somewhere, since this is the synthesis week. Week 8's checklist applies to gathering and weighing sources. **Fix:** map all ten checklists.

### Pacing realism

3. **Blocks lack objectives; the synthesis lacks the debrief split; the rubric is four bare labels.** An audit rubric needs descriptors to be usable next week. **Fix:** add objectives, the split, and a one-line "strong evidence" descriptor per criterion.

### Prerequisite leaks

4. None. All prior weeks are available by design; Week 12 appears only in the bridge.

### Liberal arts depth

5. **Disclosure is treated as compliance.** The methods section is a scholarly genre with a history: it exists so that others can evaluate and reproduce work. **Fix:** frame disclosure that way, and note that this course discloses its own construction (prompts, drafts and audits are published with the materials), so students can apply their rubric to the course itself.
6. **Case 2 needs the learning-goal distinction.** In a paleography course, transcribing by hand would be the point (productive friction, Week 1). In her public-health history project, the question is about the letters' content. Proportionality depends on the learning goal, not on the tool. **Fix:** add to the key, and make the alternative concrete: transcribe a sample by hand to learn the hands, then use a local handwriting-recognition model with human verification.

### Overly obvious examples

7. **Case 1's flaw is announced.** "A reasoning model proposes the thesis argument" is a red flag on first reading. **Fix:** make it the Week 1 pattern at thesis scale: the model offers three candidate arguments after the overnight search, and she chooses the most promising. Everything else is excellent.

### Bridge

8. **The bridge gives no preparation.** **Fix:** give the defense question students must be ready for ("Why is this proportional?") and assign the two short readings for the horizons discussion: the opening section of "AI as Normal Technology" and the summary of "AI 2027," plus their joint "common ground" article.


## Audit findings (Draft 3 plain-language rewrite)


## Week 12 audit (Draft 3)

1. **The capstone timeline.** In Draft 2 the toolkit was due this week and defended next week in a gallery format. In Draft 3 the draft is due this week, the final in Week 13, and the defense is oral, in Weeks 14–15. **Changes made in the draft:** Part 1, the rubric note, the exit ticket and the bridge all follow the new timeline. The look-ahead readings are now assigned for Week 13.
2. **Two rubrics, kept separate.** The class-built Deliberate Workflow Rubric judges the written toolkit. The oral-defense rubric in the syllabus (explain, justify, answer a challenge, name limits) judges the defense. **Fix:** the rubric note now says peer examiners use the workflow rubric to prepare questions. It no longer says it is "used for the defense", which would have confused the two.
3. **The checklist map.** The draft's map table uses the Draft 3 names and weeks for all eleven checklists, including Week 9's Reading Your Results Checklist (as evidence for choosing a model) and Week 11's Agent Responsibility Checklist. Checked against each week's meta.
4. **Obvious lab examples.** In Draft 2 the strongest draft, the Heritage Language Toolkit, was Case 3. **Fix, made in the draft:** it is now Case 1. Its flaw (no community review) remains, as before.
5. **Plain language.** "Allocation map" became the "who-does-what map". "Dispossessed", "proportional", "pipeline", "harness", "elicitation" and "read-only access" were replaced. The Deliberate AI Toolkit is defined with the word-list definition. Rubric items renamed "Who does what, and why" and "Limits".
6. **Self-reference.** Part 2B points students to "How I Built This" as an example of an audited workflow, consistent with the instructor's decision that the course follows its own AI use policy.


## First draft (v4)


## Week 12: Designing Your Own AI Workflow

### Session title options

**Primary (syllabus):** Designing Your Own AI Workflow

**Alternatives:**

- Seminar: Putting It All Together
- LMS module: Week 12: Workflow Design and Audit Rubrics
- Discussion-led: Too Much, Too Little, Just Enough
- Short form: The Who-Does-What Map

### Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | The housing office workflow from Week 11; open Module 5; toolkit draft due |
| 0:10–0:25 | 15 min | 2. New Ideas | The who-does-what map; how the term's checklists fit a workflow; writing an audit rubric; failing in both directions |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs examine three capstone workflow drafts (15 min), then build the Deliberate Workflow Rubric (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | One revision to your own toolkit; preview the Week 13 workshop |

### Detailed instructor guide

#### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Turn the term's eleven checklists into one design task, and open Module 5.

- Read the bridge: if you had to design the workflow, where would the human checkpoints go? Take answers (4 min).
- Open Module 5, Your Workflow and Its Defense: everything from the term now applies at once (3 min).
- Define the capstone, the **Deliberate AI Toolkit**: a documented workflow showing which tools you use, their limits and how you check them. The toolkit draft is due this week; the final is due in Week 13, so peer examiners can read it before the oral defenses in Weeks 14–15 (3 min).

#### Part 2. New Ideas: The Who-Does-What Map (15 minutes)

**Objective:** Give students one tool, the who-does-what map, that places every checklist from the term in a workflow, and show how to turn it into an audit rubric.

**A. The who-does-what map (6 min)**

A workflow is a series of steps. Each step is given to you, to a machine (a script or a model), to an agent, or to an audit step, and each choice has a reason.

| Step | Who does it | Checklists that apply |
|---|---|---|
| Framing the question | You | Week 1 Human or Machine? |
| Gathering and weighing sources | You, a machine or an agent | Week 2 Context Window; Week 5 Agent Permissions; Week 11 Agent Responsibility |
| Choosing models and processing material | The smallest model shown to be good enough, on your own computer or in the cloud | Week 3 Instruction Design; Week 4 Where Should It Run?; Week 7 Right-Sizing; Week 8 Model Choice; Week 9 Reading Your Results |
| Analysis and interpretation | You, with help from a machine | Week 1; Week 6 Self-Checking Loop |
| Writing | You lead; a machine can do limited mechanical tasks (formatting, checking citations) | Week 1; the course AI use policy |
| Checking | You, plus checks against outside sources | Week 6; Week 10 Trace |
| Disclosure | You | The course AI use policy; Week 7 (report costs) |

**B. From map to audit rubric (5 min)**

An audit rubric says, for each step, what evidence would show that the workflow did what it claims: a sample checked against sources with an error rate, a log of corrections, an energy estimate with what was counted, a record of who was asked for consent. The methods section of a scholarly paper exists for the same reason: so others can judge and repeat the work. Point out that this course does the same for itself. Its prompts, drafts, audits and sources are published with the materials, and "How I Built This" summarizes them, so students can apply their rubric to the course itself.

**C. Failing in both directions (4 min)**

Right-sizing fails in both directions. Hand off too much, and your judgment is quietly taken away (Week 1). Hand off too little, and your judgment is spent on mechanical work while the thinking the project needs is squeezed out. Which direction is the failure depends on what you are trying to learn: the same task can be the point of one project and a distraction in another.

#### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Use the who-does-what map on three capstone drafts, find failures in both directions, and build the rubric for the toolkit together.

**Setup (2 min).** Pairs. "These are three capstone drafts (constructed for teaching). Each student worked hard. Decide whether each is right-sized, and if not, in which direction it fails."

##### Lab handout (constructed for teaching)

**Case 1. The Heritage Language Toolkit**

> A linguistics student is documenting Pennsylvania Dutch with speakers in an Ohio community. Her community agreement says recordings may not leave her encrypted laptop. Interview sessions and interpretation are hers alone. A small model on her laptop produces first-pass transcriptions, which she corrects. A cloud model is used only for published, public-domain grammars. A read-only agent watches a public dictionary project for updates. Her audit rubric checks transcription error rates on a sample, logs every correction, and estimates energy. The rubric has no step in which community members review entries.

**Case 2. The Complete Setup**

> A history student's thesis on Reconstruction-era newspapers in Ohio. An always-on agent that may only read searches digitized newspapers nightly; a small model on her computer pulls out relevant articles; after the search, a model with long thinking time offers three possible arguments with supporting articles, and she chooses the most promising; a writer agent drafts chapters from her outline; a critic agent checks every citation against the archive's records; she reviews and revises the final draft. Every claim keeps its source, her sample covers the whole run, and energy is estimated per chapter.

**Case 3. The Clean Hands**

> A public health history student is studying how families described illness and care in 300 pages of handwritten letters from the 1918 influenza epidemic, held in a county archive. Worried about everything the course has shown can go wrong, she bans all AI use except spellcheck and transcribes every page by hand. By week 10 she has finished transcribing and has two weeks left for analysis and writing.

**Instructor key (not on the handout)**

- **Case 1. Strong design, missing people.** Where it runs, its instructions, sampling, logging and energy are all handled. But the rubric checks her process and never asks the community whose language it is to review entries. Week 11's checklist (consent and the people affected) belongs in the audit, not only in the agreement. This is the strongest of the three, and it comes first this week.
- **Case 2. Excellent design, judgment taken away.** Every safeguard from Weeks 3–10 is present. But choosing among three model-written arguments is Week 1's Case 1 at thesis scale: the interpretive work of forming an argument from the sources happened before she read them closely. Listen for students who say the workflow is "fine because she chose"; ask what work choosing replaced.
- **Case 3. Failing in the other direction.** In a paleography course, transcribing by hand would be the point (productive friction). Her question is about what the letters say, so most of her judgment went to mechanical work. A right-sized design: transcribe a sample by hand to learn the handwriting, run a handwriting-recognition model on her own computer (the letters are archival, so Week 4 applies), and check its output against the images. Right-sizing depends on what you are trying to learn, not on the tool.

##### Pair discussion (13 min)

1. **Case 1:** Who is missing from the audit rubric, and what would including them look like?
2. **Case 2:** Every safeguard is present. What work did choosing among three arguments replace?
3. **Case 3:** What did avoiding AI cost her project? Would your answer change if this were a paleography course?

##### Whole-class rubric (10 min)

Debrief each case for about a minute and a half (5 min), then build the **Deliberate Workflow Rubric** with the class (5 min). This rubric is used to judge the written toolkit, and peer examiners will use it to prepare their questions for Weeks 14–15.

1. **Who does what, and why:** Every step is assigned, and the reason fits what you are trying to learn, guarding against handing off too much or too little. *Strong evidence:* you can say what thinking each of your own steps protects.
2. **Limits:** Where each tool runs and what it may do are stated, including consent from the people affected. *Strong evidence:* duties that come with the data, host terms and permissions are named for each tool.
3. **Evidence:** Instructions, sources kept with claims, and outside checks make the work checkable. *Strong evidence:* an evaluation that justified the model choice (Week 9), plus a sample checked against sources, with an error rate and a correction log.
4. **Audit and disclosure:** The workflow reports what it did and what it cost. *Strong evidence:* a methods note with AI use, failures found, and an energy estimate saying what was counted.

#### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: one revision (7 min).** For your own toolkit, write three lines:

1. **Weakest step:** Where is your who-does-what choice hardest to defend, and in which direction might it fail?
2. **Revision:** One change you will make before the final is due in Week 13.
3. **Evidence:** What will you show to demonstrate that the workflow is right-sized?

**Bridge to Week 13 (3 min).** Next week is a workshop. Pairs will review each other's toolkit drafts against today's rubric and practice answering questions, as preparation for the oral defenses. Prepare for one question above all: *why is this right-sized?* For the last part of the session, read two short pieces with opposite forecasts: the opening section of Narayanan and Kapoor's "AI as Normal Technology" and the summary of "AI 2027" by Kokotajlo and colleagues, then the "Common Ground" article they wrote together. Come ready to say which assumptions separate them.

**Closing bridge question:** Why is your workflow right-sized, and what would change your answer in five years?

### Sources

- Course checklists from Weeks 1–11 (see the continuity log).
- Readings assigned for Week 13 are listed in the Week 13 lesson.


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 8 findings, including a complete allocation map, consistency with the AI policy, rubric descriptors, the learning-goal distinction, a subtler Case 1 and assigned readings for Week 12.
- **v3**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Allocation map and rubric updated for the redesigned Week 8.
  - Allocation map: Week 8's checklist moves from gathering sources to choosing and processing with models.
  - Rubric 'Evidence' criterion now names a task evaluation as strong evidence.
  - Reason: Instructor decision, 2026-11-22: Week 8 redesigned around evaluations for model selection (2026-draft-2).
- **v4**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Draft 3: renumbered from Draft 2 Week 11 and rewritten in plain language; capstone timeline moved to a Week 13 final and oral defenses in Weeks 14-15.
  - Renumbered to Week 12; opens Module 5 ('Your Workflow and Its Defense'). Toolkit draft due now, final in Week 13.
  - All student-facing text rewritten in plain language against the approved word list (0 replaced terms; reading level grade 8.9).
  - 'Allocation map' becomes the 'who-does-what map', listing all eleven Draft 3 checklists.
  - The Deliberate Workflow Rubric judges the written toolkit; peer examiners use it to prepare questions. The oral-defense rubric is separate (Weeks 14-15).
  - Lab cases reordered: the strongest draft (Heritage Language Toolkit) is now Case 1.
  - Look-ahead readings now assigned for Week 13.
