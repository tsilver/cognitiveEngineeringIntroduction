---
week: 7
module: 3
version: v1
status: draft
generatedBy: Claude Opus 5.5 from prompts/01-generation-prompt.md
date: 2026-11-16
---

# Week 7: Compute Proportionality & "Green AI"

## Session title options

**Primary (syllabus):** Compute Proportionality & "Green AI"

**Alternatives:**

- Seminar: The Right-Sized Tool
- LMS module: Week 7: Energy, Carbon and Proportional Compute
- Discussion-led: Nothing Went Wrong, and It Still Cost Too Much
- Short form: Count the Multiplier

## Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | The 400-call translation loop from Week 6; open Module 3; cognitive and compute proportionality |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | Red and Green AI; measured energy per prompt; the reasoning and agent multipliers; Software Carbon Intensity |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three compute choices with a short calculation (15 min), then a Compute Proportionality Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | Estimate the compute for a real workflow; preview Week 8 |

## Detailed instructor guide

### Block 1. Continuity, Framing & Norms (10 minutes)

**Objective:** Extend Week 1's proportionality from cognition to compute.

- Read the bridge: was the computation proportional to what it gained? Recall Week 6's 400 calls to raise a fluency score (3 min).
- Reconcile terms explicitly (4 min). In Week 1, **cognitive proportionality** asked how much of the thinking to delegate, given the stakes and learning goals. **Compute proportionality** asks how much computation a delegated task deserves: what size of model, how much reasoning time, how often. Week 2's answer-time reasoning, Week 4's small local models, Week 5's always-on agents and Week 6's loops are all dials on the same budget.
- Open Module 3 (3 min): this week counts the cost; next week asks why nations and companies spend so differently.

### Block 2. Conceptual Framing: Counting the Cost (15 minutes)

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

### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Setup (2 min).** Pairs, with calculators. "Nothing in these cases is broken. Decide whether the computation fit the task."

#### Lab handout (constructed for teaching)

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

#### Pair discussion (13 min)

1. **Case 1:** Nothing went wrong. Why is this still a design problem?
2. **Case 2:** Do the calculation. Which design changes would cut it most?
3. **Case 3:** What is good about the design? What is wrong with the estimate?

#### Whole-class synthesis: Compute Proportionality Checklist (10 min)

1. **Smallest adequate tool:** script, small model, large model, reasoning; in that order.
2. **Count the multiplier:** frequency × volume × reasoning length.
3. **Trigger on change, not on the clock.**
4. **Estimate and disclose:** per unit of work, with assumptions and a range.

### Block 4. Exit Ticket & Week 8 Bridge (10 minutes)

**Exit ticket (7 min).**

1. **Tool choice:** What is the smallest adequate tool for one task you do?
2. **Multiplier:** How often and how much?
3. **Estimate:** A rough energy range.

**Bridge (3 min).** Next week: why countries invest in AI so differently.
