# Week 6 Development Record

Full record of how the current Week 6 lesson was produced: the filled generation and audit prompts, the research notes, the audit findings and the first draft. The final lesson is in the Week 06 Lesson Plan document.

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


## First draft (v1)


## Week 6: Self-Improving Feedback Loops & Agentic Orchestration

### Session title options

**Primary (syllabus):** Self-Improving Feedback Loops & Agentic Orchestration

**Alternatives:**

- Seminar: Revision Without a Reader
- LMS module: Week 6: Generator, Critic, Refiner
- Discussion-led: When Fixing Makes It Worse
- Short form: Who Grades the Grader?

### Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | The second archive order from Week 5; close Module 2 |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | Planning, tool calls and execution environments; the generator–critic–refiner loop; internal and external feedback; where loops fail |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three loops (15 min), then a Feedback Loop Design Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | Diagram a loop for a real task; preview Week 7 |

### Detailed instructor guide

#### Block 1. Continuity, Framing & Norms (10 minutes)

- Read the bridge: when should an agent fix its own work, and who checks the fix? Take answers (4 min).
- Note that revision is something every humanities student practices: drafting, getting feedback, revising. Today asks what changes when the writer, the reader and the reviser are the same system (3 min).
- Close Module 2: where models run (Week 4), what they may do alone (Week 5), and how they correct themselves (Week 6) (3 min).

#### Block 2. Conceptual Framing: Inside the Loop (15 minutes)

**Part A. How an agent works through a task (5 min)**

- **Planning:** breaking a goal into steps.
- **Tool calls:** the agent requests an action from software outside the model: a search, a calculation, running code, reading a file. The tool's result comes back into its context.
- **Execution environment:** the sandboxed computer where tools run (Week 5's "own computer").
- **Generator–critic–refiner loop:** one step produces a draft, a second step evaluates it against criteria, a third revises, and the cycle repeats until a stop condition.

**Part B. Two kinds of feedback (5 min)**

| Dimension | Internal feedback (self-critique) | External feedback (grounded check) |
|---|---|---|
| Source of judgment | The same model, or a similar one, reviewing its own output | Something outside the model: a source text, a test, a calculation, a catalog |
| What it catches | Style, clarity, obvious inconsistencies | Factual and numerical errors the model cannot see in itself |
| Typical failure | Shares the generator's blind spots; can talk itself into errors | Only as good as the check; can be wrong itself |
| Research finding | Studies found that without external feedback, self-correction on reasoning often does not help and can hurt (Huang et al., 2024) | Iterative refinement helps most when feedback carries new information (Madaan et al., 2023; Shinn et al., 2023) |

**Part C. Where loops fail (5 min)**

- **Compounding:** each revision starts from the last, so an early error is preserved and elaborated.
- **Proxy optimization:** the critic rewards what it can measure, and the loop drives toward that measure. Economists call this Goodhart's law: when a measure becomes a target, it ceases to be a good measure. In AI this is called reward hacking or specification gaming.
- **Circling:** the loop alternates between two versions without converging.
- The same idea is used in training: reinforcement learning from AI feedback (RLAIF) uses a model's judgments to train another model.

#### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Setup (2 min).** Pairs. "Each student built a loop that improves its own work. Decide what each loop was actually improving."

##### Lab handout (constructed for teaching)

**Case 1. The Polished Translation**

> A French literature student sets up an agent to translate a passage of Montaigne's *Essais* (public domain). Loop: the generator translates; a critic scores the draft from 1 to 10 for "fluency and natural modern English" and lists problems; a refiner revises; repeat until the score is 9 or higher. After five rounds the score is 9.5. The final English reads smoothly. Comparing it with the French, she finds that Montaigne's long, digressive sentences have been divided into short ones, and that a sentence playing on *essai* as both "attempt" and "test" now uses only "attempt."

**Case 2. The Self-Checking Bibliography**

> A sociology student asks an agent to compile an annotated bibliography of 20 studies on rural broadband and civic participation. Loop: the generator lists sources with annotations; a critic checks that each entry has author, year, title, journal and a correctly formatted DOI; a refiner fixes formatting. All 20 entries pass. She then asks the agent to "double-check that every source exists." It reviews the list and confirms all 20. In the library catalog, two cannot be found; their DOIs lead nowhere.

**Case 3. The Price Table**

> An economics student is building a table of weekly wheat prices from scanned 1880s market reports. Loop: the generator extracts prices from each page; a script (not the model) adds each column and compares it with the total printed on the page; if they differ, the refiner re-reads that page; after three attempts the page is flagged for her review. Every change is logged with a reason. On one page the loop converged after the refiner changed a correctly read price so that the column matched the printed total. The log shows the change; checking the scan, she finds that the printed total itself was misprinted in 1884.

**Instructor key (not on the handout)**

- **Case 1. Proxy optimization.** The critic rewarded fluency, and five rounds drove the translation toward it, at the cost of fidelity to style and to a deliberate ambiguity. Goodhart's law in miniature.
- **Case 2. Internal feedback cannot see its own inventions.** The critic checked form, not existence, and "double-check" asked the same model to review its own list without new evidence. A tool call to the library catalog would have been external feedback.
- **Case 3. External check, stop rule, log.** The check was grounded in the source and the loop had a limit, but the external check was wrong too: the 1884 total was misprinted. The log is what made the error findable.

##### Pair discussion (13 min)

1. **Case 1:** What was the loop actually optimizing? What would a better critic check?
2. **Case 2:** Why did "double-check" fail? What tool call would have helped?
3. **Case 3:** The loop "succeeded" and was still wrong. What made the error catchable?

##### Whole-class synthesis: Feedback Loop Design Checklist (10 min)

1. **External grounding:** The critic checks against something outside the model.
2. **Proxy watch:** Know what the critic rewards and what it ignores.
3. **Stop rules:** Limit iterations and send non-converging work to a human.
4. **Change log:** Record every revision and its reason.

#### Block 4. Exit Ticket & Week 7 Bridge (10 minutes)

**Exit ticket (7 min).** For a real task, sketch a loop:

1. **Generator and critic:** What produces, and what checks?
2. **Grounding:** What outside evidence does the critic use?
3. **Stop and log:** When does it stop, and what is recorded?

**Bridge (3 min).** Case 1's loop ran five times per passage. Next week: what that computation costs, in energy and carbon.


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 8 findings, including a corrected Goodhart/Strathern attribution, composition-studies depth, a harder Case 2, debrief structure and a quantified bridge.
