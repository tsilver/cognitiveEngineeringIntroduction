---
week: 11
module: 5
version: v3
status: pilot-review
generatedBy: Claude Opus 5.5 (v1 from prompts/01-generation-prompt.md, revised per audit.md)
date: 2026-11-16
---

# Week 11: Designing a Deliberate Cognitive Engineering Workflow

## Session title options

**Primary (syllabus):** Designing a Deliberate Cognitive Engineering Workflow

**Alternatives:**

- Seminar: Putting It All Together
- LMS module: Week 11: Workflow Design and Audit Rubrics
- Discussion-led: Too Much, Too Little, Just Enough
- Short form: The Allocation Map

## Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | The housing office workflow from Week 10; open Module 5 |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | The allocation map; how the term's checklists fit a workflow; writing an audit rubric |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three capstone workflow drafts (15 min), then a Deliberate Workflow Rubric (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | One revision to your own capstone; Week 12 logistics |

## Detailed instructor guide

### Block 1. Continuity, Framing & Norms (10 minutes)

**Objective:** Turn the term's ten checklists into one design task, and open Module 5.

- Read the bridge: if you had to design the workflow, where would the human checkpoints go? Take answers (4 min).
- Open Module 5: everything from the term now applies at once (3 min).
- Capstone reminder: toolkits are due this week; next week is the defense (3 min).

### Block 2. Conceptual Framing: The Allocation Map (15 minutes)

**Objective:** Give students a single tool (the allocation map) that places every checklist from the term in a workflow, and show how to turn it into an audit rubric.

**Part A. The allocation map (6 min)**

A workflow is a sequence of phases. Each phase is assigned to human judgment, engineered computation, an agent or an audit step, and each assignment has a reason.

| Phase | Allocation options | Checklists that apply |
|---|---|---|
| Framing the question | Human | Week 1 Computation vs. Human Judgment |
| Gathering and weighing sources | Human, engineered compute, agent | Week 2 Context Economy; Week 5 Delegation Boundaries; Week 10 Agent Accountability |
| Choosing models and processing material | The smallest model shown adequate, local or cloud | Week 3 Harness Design; Week 4 Deployment Fit; Week 7 Compute Proportionality; Week 8 Model Selection Evaluation |
| Analysis and interpretation | Human, with compute support | Week 1; Week 6 Feedback Loop Design |
| Writing | Human-led, with bounded compute for mechanical tasks (formatting, citation checks) | Week 1; course AI policy |
| Verification | Human plus external checks | Week 6; Week 9 Trace Audit & Containment |
| Disclosure | Human | Course AI policy; Week 7 (report costs) |

**Part B. From map to audit rubric (5 min)**

An audit rubric states, for each phase, what evidence would show the workflow did what it claims: a sample checked against sources with an error rate, a log of corrections, an energy estimate with its boundary, a record of who was asked for consent. The methods section of a scholarly paper exists for the same reason: so that others can evaluate and reproduce the work. Point out that this course discloses its own construction: its prompts, drafts, audits and sources are published with the materials, so students can apply their rubric to the course itself.

**Part C. Two failure directions (4 min)**

Proportionality fails in both directions. Delegate too much, and judgment is quietly dispossessed (Week 1). Delegate too little, and scarce human judgment is spent on mechanical work while the thinking the project needs is squeezed out. Which direction is the failure depends on the learning goal: the same task can be the point of one project and a distraction in another.

### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Objective:** Apply the allocation map to three capstone drafts, finding failures in both directions, and co-construct the rubric that will be used in the Week 12 defense.

**Setup (2 min).** Pairs. "These are three capstone drafts (constructed for teaching). Each student worked hard. Decide whether the allocation is proportional, in either direction."

#### Lab handout (constructed for teaching)

**Case 1. The Complete Pipeline**

> A history student's thesis on Reconstruction-era newspapers in Ohio. An always-on agent with read-only access searches digitized newspapers nightly; a local model extracts relevant articles; after the search, a reasoning model offers three candidate arguments with supporting articles, and she chooses the most promising; a writer agent drafts chapters from her outline; a critic agent checks every citation against the archive's records; she reviews and revises the final draft. Provenance travels with every claim, her sample covers the whole run, and energy is estimated per chapter.

**Case 2. The Clean Hands**

> A public health history student is studying how families described illness and care in 300 pages of handwritten letters from the 1918 influenza epidemic, held in a county archive. Worried about everything the course has shown can go wrong, she bans all AI use except spellcheck and transcribes every page by hand. By week 10 she has finished transcription and has two weeks left for analysis and writing.

**Case 3. The Heritage Language Toolkit**

> A linguistics student documenting Pennsylvania Dutch with speakers in an Ohio community. Her community agreement says recordings may not leave her encrypted laptop. Elicitation sessions and interpretation are human only. A local model produces first-pass transcriptions, which she corrects. A cloud model is used only for published, public-domain grammars. A read-only agent watches a public dictionary project for updates. Her audit rubric checks transcription error rates on a sample, logs every correction, and estimates energy. The rubric has no step in which community members review entries.

**Instructor key (not on the handout)**

- **Case 1. Excellent engineering, dispossessed judgment.** Every safeguard from Weeks 3–9 is present. But choosing among three model-generated arguments is Week 1's Case 1 at thesis scale: the interpretive work of forming an argument from the sources happened before she read them closely. Listen for students who say the workflow is "fine because she chose"; ask what work choosing replaced.
- **Case 2. Disproportion in the other direction.** In a paleography course, hand transcription would be the point (productive friction). Her question is about what the letters say, so most of her judgment went to mechanical work. A proportionate design: transcribe a sample by hand to learn the hands, run a local handwriting-recognition model (the letters are archival, so Week 4 applies), and verify its output against the images. Proportionality depends on the learning goal, not on the tool.
- **Case 3. Strong design, missing people.** Deployment, harness, sampling, logging and energy are all addressed. But the rubric checks her process and never asks the community whose language it is to review entries. Week 10's checklist (consent and the people affected) belongs in the audit, not only in the agreement.

#### Pair discussion (13 min)

1. **Case 1:** Every safeguard is present. What work did choosing among three arguments replace?
2. **Case 2:** What did avoiding AI cost her project? Would your answer change if this were a paleography course?
3. **Case 3:** Who is missing from the audit rubric, and what would including them look like?

#### Whole-class synthesis: Deliberate Workflow Rubric (10 min)

Debrief each case for about a minute and a half (5 min), then build the rubric with the class (5 min). This rubric is used for the Week 12 defense.

1. **Allocation with reasons:** Every phase is assigned, and the reason fits the learning goal, guarding against both over- and under-delegation. *Strong evidence:* the student can say what thinking each human-only phase protects.
2. **Boundaries:** Where each tool runs and what it may do are stated, including consent from people affected. *Strong evidence:* data obligations, host terms and permissions are named for each tool.
3. **Evidence:** Harnesses, provenance and external checks make the work inspectable. *Strong evidence:* a task evaluation that justified the model choice, plus a sample checked against sources, with an error rate and a correction log.
4. **Audit and disclosure:** The workflow reports what it did and what it cost. *Strong evidence:* a methods note with AI use, failures found, and an energy estimate with its boundary.

### Block 4. Exit Ticket & Week 12 Bridge (10 minutes)

**Exit ticket: One Revision (7 min).** For your own capstone toolkit, write three lines:

1. **Weakest phase:** Where is your allocation hardest to defend, and in which direction might it fail?
2. **Revision:** One change you will make before submitting.
3. **Evidence:** What will you show next week to demonstrate that the workflow is proportional?

**Bridge to Week 12 (3 min).** Next week each student defends a toolkit in a gallery format, using the rubric the class just built. Prepare for one question above all: *why is this proportional?* For the second half of the session, read two short pieces with opposite forecasts: the opening section of Narayanan and Kapoor's "AI as Normal Technology" and the summary of "AI 2027" by Kokotajlo and colleagues, then their jointly written "Common Ground" article. Come ready to say which assumptions separate them.

**Closing bridge question:** Why is your workflow proportional, and what would change your answer in five years?

## Sources

- Course checklists from Weeks 1–10 (see the continuity log).
- Readings assigned for Week 12 are listed in the Week 12 lesson.
