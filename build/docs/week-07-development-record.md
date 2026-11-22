# Week 7 Development Record

Full record of how the current Week 7 lesson was produced: the filled generation and audit prompts, the research notes, the audit findings and the first draft. The final lesson is in the Week 07 Lesson Plan document.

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


## First draft (v1)


## Week 7: Compute Proportionality & "Green AI"

### Session title options

**Primary (syllabus):** Compute Proportionality & "Green AI"

**Alternatives:**

- Seminar: The Right-Sized Tool
- LMS module: Week 7: Energy, Carbon and Proportional Compute
- Discussion-led: Nothing Went Wrong, and It Still Cost Too Much
- Short form: Count the Multiplier

### Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | The 400-call translation loop from Week 6; open Module 3; cognitive and compute proportionality |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | Red and Green AI; measured energy per prompt; the reasoning and agent multipliers; Software Carbon Intensity |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three compute choices with a short calculation (15 min), then a Compute Proportionality Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | Estimate the compute for a real workflow; preview Week 8 |

### Detailed instructor guide

#### Block 1. Continuity, Framing & Norms (10 minutes)

**Objective:** Extend Week 1's proportionality from cognition to compute.

- Read the bridge: was the computation proportional to what it gained? Recall Week 6's 400 calls to raise a fluency score (3 min).
- Reconcile terms explicitly (4 min). In Week 1, **cognitive proportionality** asked how much of the thinking to delegate, given the stakes and learning goals. **Compute proportionality** asks how much computation a delegated task deserves: what size of model, how much reasoning time, how often. Week 2's answer-time reasoning, Week 4's small local models, Week 5's always-on agents and Week 6's loops are all dials on the same budget.
- Open Module 3 (3 min): this week counts the cost; next week asks why nations and companies spend so differently.

#### Block 2. Conceptual Framing: Counting the Cost (15 minutes)

**Part A. Red AI and Green AI (3 min)**

- Schwartz, Dodge, Smith and Etzioni (2020) named **Red AI**: research that buys accuracy with ever-larger computation, and **Green AI**: research that treats efficiency as an evaluation criterion alongside accuracy.
- The distinction is about values in evaluation, not good and bad models: a field that reports only accuracy rewards spending.

**Part B. What a prompt costs (6 min)**

| Kind of use | Reported energy | Source |
|---|---|---|
| Median text prompt, Gemini apps | 0.24 Wh; 0.03 g CO2e; 0.26 mL water | Google, measured in production (2025) |
| Typical chatbot query, frontier models | Median 0.31 Wh (range 0.16–0.60) | Microsoft Research estimate, *Joule* (2026) |
| Long reasoning answer (about 5,000 output tokens) | About 3.9 Wh, roughly 13 times a typical query | Same study |
| Long agentic tasks | Commonly estimated at tens of Wh or more | Summaries of recent estimates (2026) |

- Two points: a single short prompt is small; multipliers (reasoning length, loops, schedules, volume) are where cost accumulates.
- Google reported that energy per median prompt fell 33-fold in one year, while total data center electricity demand kept growing. Efficiency per use and total use can move in opposite directions; Week 10 returns to this pattern.

**Part C. Measuring carbon intensity (6 min)**

- The **Software Carbon Intensity** (SCI) specification, published as ISO/IEC 21031:2024, defines a rate rather than a total: SCI = ((E × I) + M) per R, where E is energy used, I is the carbon intensity of the electricity, M is the embodied emissions of the hardware, and R is a functional unit (per page, per user, per query).
- In 2026 the Green Software Foundation ratified SCI for AI, extending the method across the AI lifecycle.
- Why a rate: it lets you compare designs for the same job, which is what proportionality needs.

#### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Setup (2 min).** Pairs, with calculators. "Nothing in these cases is broken. Decide whether the computation fit the task."

##### Lab handout (constructed for teaching)

**Case 1. The Hymnal Index**

> A religious studies student is preparing an index of 2,000 hymn titles from a 19th-century hymnal collection: standardize capitalization, alphabetize ignoring leading articles, and merge duplicates. She uses the most capable model available with extended reasoning turned on, in batches of 100. The result is correct.

**Case 2. The Water-Policy Watch**

> A political science student sets an always-on agent to check 40 news sites every hour during a 15-week semester and summarize any article mentioning state water policy, using extended reasoning on every check. In most hours nothing new appears.
>
> Calculate: number of checks in the semester. Energy at 0.3 Wh per check, and at 3.9 Wh per check.

**Case 3. The Tiered Pipeline**

> An environmental history student is analyzing 5,000 pages of 1930s Soil Conservation Service field reports. Her design: a small local model sorts pages into relevant or not; a mid-size model extracts dates, counties and conservation practices from the relevant pages; a large model with extended reasoning handles only the 60 pages the smaller models flag as ambiguous. In her methods section she reports estimated energy per page analyzed, using Google's 0.24 Wh median per call for every stage.

**Instructor key (not on the handout)**

- **Case 1. Correct and disproportionate.** A spreadsheet sort or a short script would do this deterministically; at most a small model. Extended reasoning adds cost for no benefit on a formatting task.
- **Case 2. The multiplier.** 40 × 24 × 105 = 100,800 checks. At 0.3 Wh, about 30 kWh; at 3.9 Wh, about 393 kWh. For scale, 1 kWh runs a 1,000-watt microwave for an hour. Better design: trigger on new articles rather than on the clock, filter with a cheap step, and reason only on hits.
- **Case 3. Proportionate design, borrowed number.** Tiering is good design. But a median figure for short prompts does not fit long, whole-page inputs; her estimate is likely low. She should report a range and state assumptions.

##### Pair discussion (13 min)

1. **Case 1:** Nothing went wrong. Why is this still a design problem?
2. **Case 2:** Do the calculation. Which design changes would cut it most?
3. **Case 3:** What is good about the design? What is wrong with the estimate?

##### Whole-class synthesis: Compute Proportionality Checklist (10 min)

1. **Smallest adequate tool:** script, small model, large model, reasoning; in that order.
2. **Count the multiplier:** frequency × volume × reasoning length.
3. **Trigger on change, not on the clock.**
4. **Estimate and disclose:** per unit of work, with assumptions and a range.

#### Block 4. Exit Ticket & Week 8 Bridge (10 minutes)

**Exit ticket (7 min).**

1. **Tool choice:** What is the smallest adequate tool for one task you do?
2. **Multiplier:** How often and how much?
3. **Estimate:** A rough energy range.

**Bridge (3 min).** Next week: why countries invest in AI so differently.


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 9 findings, including sources and secondary-source flags, measurement boundaries, local costs, a less obvious Case 1 and a lab-based bridge to Week 8.
- **v3**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Bridge rewritten for the redesigned Week 8 (evaluations for model selection).
  - Closing bridge now asks how to show a smaller model is good enough, and carries the committee member's question about a Chinese-lab model into Week 8's short geopolitics segment.
  - Block 1 and overview lines that previewed national strategies now preview evaluations.
  - Reason: Instructor decision, 2026-11-22: refocus Week 8 on proportionality and model evaluation; keep 5 minutes of geopolitics.
