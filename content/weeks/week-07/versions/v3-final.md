---
week: 7
module: 3
version: v3
status: pilot-review
generatedBy: Claude Opus 5.5 (v1 from prompts/01-generation-prompt.md, revised per audit.md)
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
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | Estimate the compute for a real workflow; preview Week 8's evaluations |

## Detailed instructor guide

### Block 1. Continuity, Framing & Norms (10 minutes)

**Objective:** Extend Week 1's proportionality from cognition to compute.

- Read the bridge: was the computation proportional to what it gained? Recall Week 6's 400 calls to raise a fluency score (3 min).
- Reconcile terms explicitly (4 min). In Week 1, **cognitive proportionality** asked how much of the thinking to delegate, given the stakes and learning goals. **Compute proportionality** asks how much computation a delegated task deserves: what size of model, how much reasoning time, how often. Week 2's answer-time reasoning, Week 4's small local models, Week 5's always-on agents and Week 6's loops are all dials on the same budget.
- Open Module 3 (3 min): this week counts the cost of computation; next week asks how to show that a smaller, cheaper option is good enough.

### Block 2. Conceptual Framing: Counting the Cost (15 minutes)

**Objective:** Give students working figures for what AI use costs, show where costs multiply, and introduce a way to measure carbon per unit of work.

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

- **What is counted changes the number.** Google's 0.24 Wh counts the whole serving system, including idle machines and cooling; counting only the chips actively working gives about 0.10 Wh. Both are honest; they draw the boundary in different places.
- A single short prompt is small. Multipliers (reasoning length, loops, schedules, volume) are where cost accumulates.
- Costs are also local. Water for cooling and the siting of data centers fall on particular communities, which is why per-prompt water figures are now reported.
- Google reported that energy per median prompt fell 33-fold in one year, while total data center electricity demand kept growing. Efficiency per use and total use can move in opposite directions; Week 10 examines this pattern by name.

**Part C. Measuring carbon intensity (6 min)**

- The **Software Carbon Intensity** (SCI) specification, published as ISO/IEC 21031:2024, defines a rate rather than a total: SCI = ((E × I) + M) per R, where E is energy used, I is the carbon intensity of the electricity, M is the embodied emissions of the hardware, and R is a functional unit (per page, per user, per query).
- Read the formula as a set of choices, as a historian reads any statistic: which energy is included, which grid's intensity is used, how much of the hardware's manufacture is assigned to this work, and per what unit. Each choice can be defended or contested.
- In 2026 the Green Software Foundation ratified SCI for AI, extending the method across the AI lifecycle.
- Why a rate: it lets you compare designs for the same job, which is what proportionality needs.

### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Objective:** Judge whether computation fit each task, using a short calculation where needed, and turn the judgments into a checklist.

**Setup (2 min).** Pairs, with calculators or phones. "Nothing in these cases is broken. Decide whether the computation fit the task." Protect about three minutes of the pair time for the Case 2 arithmetic.

#### Lab handout (constructed for teaching)

**Case 1. The Hymnal Index**

> A religious studies student is preparing an index of 2,000 hymn titles from a 19th-century hymnal collection: standardize capitalization, alphabetize ignoring leading articles, and merge duplicates. Remembering Week 2, she worries about the pull of the probable: many titles use archaic spellings, and about 40 are in Latin. To be safe, she uses the most capable model available with extended reasoning turned on, in batches of 100. The result is correct.

**Case 2. The Water-Policy Watch**

> A political science student sets an always-on agent to check 40 news sites every hour during a 15-week semester and summarize any article mentioning state water policy, using extended reasoning on every check. In most hours nothing new appears.
>
> Calculate: number of checks in the semester. Energy at 0.3 Wh per check, and at 3.9 Wh per check.

**Case 3. The Tiered Pipeline**

> An environmental history student is analyzing 5,000 pages of 1930s Soil Conservation Service field reports. Her design: a small local model sorts pages into relevant or not; a mid-size model extracts dates, counties and conservation practices from the relevant pages; a large model with extended reasoning handles only the 60 pages the smaller models flag as ambiguous. In her methods section she reports estimated energy per page analyzed, using Google's 0.24 Wh median per call for every stage.

**Instructor key (not on the handout)**

- **Case 1. A real risk, a disproportionate remedy.** Her worry was legitimate, but extended reasoning on all 2,000 titles does not address it well: a model can still "correct" archaic spellings. A proportionate design sorts and merges with a spreadsheet or short script, which changes no spelling, and has a person check the 40 Latin titles and any merged duplicates. Listen for students who see that the smallest adequate tool here is not a model at all.
- **Case 2. The multiplier.** 40 × 24 × 105 = 100,800 checks. At 0.3 Wh, about 30 kWh; at 3.9 Wh, about 393 kWh. For scale, 1 kWh runs a 1,000-watt microwave for an hour. Better design: trigger on new articles rather than on the clock, filter with a cheap step, and reason only on hits.
- **Case 3. Proportionate design, borrowed number.** Tiering is good design and matches Week 4's local-first principle. But a median figure for short prompts does not fit long, whole-page inputs, and the reasoning stage costs roughly an order of magnitude more per call; her estimate is likely low. She should report a range and state her assumptions, as the SCI approach requires. Hold for the bridge the question of how she knew which small model was best.

#### Pair discussion (13 min)

1. **Case 1:** Nothing went wrong. Why is this still a design problem?
2. **Case 2:** Do the calculation. Which design changes would cut it most?
3. **Case 3:** What is good about the design? What is wrong with the estimate?

#### Whole-class synthesis: Compute Proportionality Checklist (10 min)

Debrief each case for about a minute and a half, putting the Case 2 arithmetic on the board (5 min), then build the checklist (5 min):

1. **Smallest adequate tool:** Consider a script or spreadsheet first, then a small model, then a large one, then extended reasoning, and move up only when the task needs it.
2. **Count the multiplier:** Frequency × volume × reasoning length. Small per-use costs add up in loops and schedules.
3. **Trigger on change, not on the clock:** Let new information start the work; filter cheaply before reasoning expensively.
4. **Estimate and disclose:** Report cost per unit of work, with the boundary you drew, your assumptions and a range.

### Block 4. Exit Ticket & Week 8 Bridge (10 minutes)

**Exit ticket: Compute Budget (7 min).** For one AI-assisted workflow you use or plan to use, write three lines:

1. **Smallest adequate tool:** Which step could use a smaller tool, or no model at all?
2. **Multiplier:** How often does it run, on how much material, and with how much reasoning?
3. **Estimate:** A rough energy range per week, with the figure you borrowed and why it may not fit.

**Bridge to Week 8 (3 min).** Return to Case 3. She chose the small local model at the first stage of her pipeline as "the best small model for the job." A member of her thesis committee asks two questions: how does she know it is good enough, and should she be using it at all, since it is an open-weights model from a Chinese lab? Today's checklist says to use the smallest *adequate* tool. Next week is about the word "adequate": how to build a small evaluation on your own material, use it to choose among a local model, a hosted open model and a large commercial model, and weigh the result against cost, privacy, license and where a model comes from.

**Closing bridge question:** How would you show that a smaller model is good enough for your task?

## Sources

- Schwartz, R., Dodge, J., Smith, N. A., and Etzioni, O. "Green AI." *Communications of the ACM* 63, no. 12 (2020): 54–63. https://arxiv.org/abs/1907.10597 (accessed 2026-11-16).
- Google. Technical paper on measuring the energy, emissions and water of serving Gemini, arXiv:2508.15734, August 2025. https://arxiv.org/abs/2508.15734 (accessed 2026-11-16). 0.24 Wh, 0.03 g CO2e and 0.26 mL water per median Gemini Apps text prompt; 0.10 Wh under an active-chip-only boundary; 33-fold energy reduction over 12 months.
- Microsoft Research study in *Joule* (2026): median 0.31 Wh per typical frontier-model query (interquartile range 0.16–0.60), about 3.91 Wh for long reasoning answers, as summarized by IntuitionLabs (September 2026) and Global Footprint Network (August 2026). Secondary; confirm against the paper before teaching.
- Global Footprint Network. "Energy consumption of AI" (August 2026), for ranges for long reasoning and agentic tasks. Secondary.
- ISO/IEC 21031:2024, Software Carbon Intensity (SCI) specification (published May 2024); Green Software Foundation, "SCI for AI Specification Ratified" (2026). https://greensoftware.foundation/standards/sci-ai/ (accessed 2026-11-16).
