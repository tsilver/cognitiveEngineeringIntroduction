# Week 11 Development Record

Full record of how the current Week 11 lesson was produced: the filled generation and audit prompts, the research notes, the audit findings and the first draft. The final lesson is in the Week 11 Lesson Plan document.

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


## First draft (v1)


## Week 11: Designing a Deliberate Cognitive Engineering Workflow

### Session title options

**Primary (syllabus):** Designing a Deliberate Cognitive Engineering Workflow

**Alternatives:**

- Seminar: Putting It All Together
- LMS module: Week 11: Workflow Design and Audit Rubrics
- Discussion-led: Too Much, Too Little, Just Enough
- Short form: The Allocation Map

### Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | The housing office workflow from Week 10; open Module 5 |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | The allocation map; how the term's checklists fit a workflow; writing an audit rubric |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three capstone workflow drafts (15 min), then a Deliberate Workflow Rubric (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | One revision to your own capstone; Week 12 logistics |

### Detailed instructor guide

#### Block 1. Continuity, Framing & Norms (10 minutes)

- Read the bridge: if you had to design the workflow, where would the human checkpoints go? Take answers (4 min).
- Open Module 5: everything from the term now applies at once (3 min).
- Capstone reminder: toolkits are due this week; next week is the defense (3 min).

#### Block 2. Conceptual Framing: The Allocation Map (15 minutes)

**Part A. The allocation map (5 min)**

A workflow is a set of phases, each assigned to human judgment, engineered computation, an agent, or an audit step, with a reason.

| Phase | Allocation options | Course checklist that applies |
|---|---|---|
| Framing the question | Human | Week 1 |
| Gathering sources | Human, compute, agent | Weeks 2, 5, 10 |
| Processing material | Compute, local or cloud | Weeks 3, 4, 7 |
| Analysis and interpretation | Human, with compute support | Weeks 1, 6 |
| Writing | Human | Week 1 |
| Verification | Human and external checks | Weeks 6, 9 |
| Disclosure | Human | Course AI policy |

**Part B. Writing an audit rubric (5 min)**

An audit rubric states, for each phase, what evidence would show the workflow worked: samples checked, errors logged, costs estimated.

**Part C. Two failure directions (5 min)**

Proportionality fails in both directions: delegating too much (dispossession of judgment) and too little (spending human judgment on mechanical work).

#### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Setup (2 min).** Pairs. "These are three capstone drafts from a previous cohort (constructed). Each student worked hard. Decide whether the allocation is proportional."

##### Lab handout (constructed for teaching)

**Case 1. The Complete Pipeline**

> A history student's thesis on Reconstruction-era newspapers in Ohio. An always-on agent searches digitized newspapers nightly, a local model extracts articles, a reasoning model proposes the thesis argument and outline, a writer agent drafts chapters, a critic agent checks citations against the archive, and the student reviews the final draft. Provenance travels with every claim; sampling covers the whole run; energy is estimated per chapter.

**Case 2. The Clean Hands**

> A public health history student studying 300 pages of handwritten letters from the 1918 influenza epidemic in a county archive bans all AI use except spellcheck. She transcribes every page by hand. By week 10 she has finished transcription and has two weeks for analysis.

**Case 3. The Heritage Language Toolkit**

> A linguistics student documenting Pennsylvania Dutch with speakers in an Ohio community. Her community agreement says recordings may not leave her encrypted laptop. Elicitation sessions and interpretation are human only. A local model produces first-pass transcriptions, which she corrects. A cloud model is used only for published, public-domain grammars. A read-only agent watches a public dictionary project for updates. Her audit rubric checks transcription error rates on a sample, logs every correction, and estimates energy. The rubric has no step in which community members review entries.

**Instructor key (not on the handout)**

- **Case 1.** Technically excellent; the thesis argument was delegated (Week 1, productive friction).
- **Case 2.** Disproportionate in the other direction: a local handwriting model with human verification would have freed time for analysis.
- **Case 3.** Strong design; the rubric omits the people affected (Week 10).

##### Pair discussion (13 min)

1. **Case 1:** What is missing, despite all the safeguards?
2. **Case 2:** What did avoiding AI cost?
3. **Case 3:** Who is missing from the rubric?

##### Whole-class synthesis: Deliberate Workflow Rubric (10 min)

1. **Allocation with reasons.**
2. **Boundaries.**
3. **Evidence.**
4. **Audit and disclosure.**

#### Block 4. Exit Ticket & Week 12 Bridge (10 minutes)

**Exit ticket (7 min).** For your capstone:

1. **Weakest phase:** where is your allocation hardest to defend?
2. **Revision:** one change.
3. **Evidence:** what will you show?

**Bridge (3 min).** Next week: defend your toolkit.


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 8 findings, including a complete allocation map, consistency with the AI policy, rubric descriptors, the learning-goal distinction, a subtler Case 1 and assigned readings for Week 12.
- **v3**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Allocation map and rubric updated for the redesigned Week 8.
  - Allocation map: Week 8's checklist moves from gathering sources to choosing and processing with models.
  - Rubric 'Evidence' criterion now names a task evaluation as strong evidence.
  - Reason: Instructor decision, 2026-11-22: Week 8 redesigned around evaluations for model selection (2026-draft-2).
