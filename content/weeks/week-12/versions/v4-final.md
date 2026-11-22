---
week: 12
module: 5
version: v4
status: draft-3-review
edition: 2026-draft-3
title: "Designing Your Own AI Workflow"
---

# Week 12: Designing Your Own AI Workflow

## Session title options

**Primary (syllabus):** Designing Your Own AI Workflow

**Alternatives:**

- Seminar: Putting It All Together
- LMS module: Week 12: Workflow Design and Audit Rubrics
- Discussion-led: Too Much, Too Little, Just Enough
- Short form: The Who-Does-What Map

## Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | The housing office workflow from Week 11; open Module 5; toolkit draft due |
| 0:10–0:25 | 15 min | 2. New Ideas | The who-does-what map; how the term's checklists fit a workflow; writing an audit rubric; failing in both directions |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs examine three capstone workflow drafts (15 min), then build the Deliberate Workflow Rubric (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | One revision to your own toolkit; preview the Week 13 workshop |

## Detailed instructor guide

### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Turn the term's eleven checklists into one design task, and open Module 5.

- Read the bridge: if you had to design the workflow, where would the human checkpoints go? Take answers (4 min).
- Open Module 5, Your Workflow and Its Defense: everything from the term now applies at once (3 min).
- Define the capstone, the **Deliberate AI Toolkit**: a documented workflow showing which tools you use, their limits and how you check them. The toolkit draft is due this week; the final is due in Week 13, so peer examiners can read it before the oral defenses in Weeks 14–15 (3 min).

### Part 2. New Ideas: The Who-Does-What Map (15 minutes)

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

### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Use the who-does-what map on three capstone drafts, find failures in both directions, and build the rubric for the toolkit together.

**Setup (2 min).** Pairs. "These are three capstone drafts (constructed for teaching). Each student worked hard. Decide whether each is right-sized, and if not, in which direction it fails."

#### Lab handout (constructed for teaching)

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

#### Pair discussion (13 min)

1. **Case 1:** Who is missing from the audit rubric, and what would including them look like?
2. **Case 2:** Every safeguard is present. What work did choosing among three arguments replace?
3. **Case 3:** What did avoiding AI cost her project? Would your answer change if this were a paleography course?

#### Whole-class rubric (10 min)

Debrief each case for about a minute and a half (5 min), then build the **Deliberate Workflow Rubric** with the class (5 min). This rubric is used to judge the written toolkit, and peer examiners will use it to prepare their questions for Weeks 14–15.

1. **Who does what, and why:** Every step is assigned, and the reason fits what you are trying to learn, guarding against handing off too much or too little. *Strong evidence:* you can say what thinking each of your own steps protects.
2. **Limits:** Where each tool runs and what it may do are stated, including consent from the people affected. *Strong evidence:* duties that come with the data, host terms and permissions are named for each tool.
3. **Evidence:** Instructions, sources kept with claims, and outside checks make the work checkable. *Strong evidence:* an evaluation that justified the model choice (Week 9), plus a sample checked against sources, with an error rate and a correction log.
4. **Audit and disclosure:** The workflow reports what it did and what it cost. *Strong evidence:* a methods note with AI use, failures found, and an energy estimate saying what was counted.

### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: one revision (7 min).** For your own toolkit, write three lines:

1. **Weakest step:** Where is your who-does-what choice hardest to defend, and in which direction might it fail?
2. **Revision:** One change you will make before the final is due in Week 13.
3. **Evidence:** What will you show to demonstrate that the workflow is right-sized?

**Bridge to Week 13 (3 min).** Next week is a workshop. Pairs will review each other's toolkit drafts against today's rubric and practice answering questions, as preparation for the oral defenses. Prepare for one question above all: *why is this right-sized?* For the last part of the session, read two short pieces with opposite forecasts: the opening section of Narayanan and Kapoor's "AI as Normal Technology" and the summary of "AI 2027" by Kokotajlo and colleagues, then the "Common Ground" article they wrote together. Come ready to say which assumptions separate them.

**Closing bridge question:** Why is your workflow right-sized, and what would change your answer in five years?

## Sources

- Course checklists from Weeks 1–11 (see the continuity log).
- Readings assigned for Week 13 are listed in the Week 13 lesson.
