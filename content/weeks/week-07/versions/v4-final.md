---
week: 7
module: 3
version: v4
status: draft-3-review
edition: 2026-draft-3
title: "Using Only as Much AI as the Job Needs"
---

# Week 7: Using Only as Much AI as the Job Needs

## Session title options

**Primary (syllabus):** Using Only as Much AI as the Job Needs

**Alternatives:**

- Seminar: The Right-Sized Tool
- LMS module: Week 7: Energy, Carbon and Right-Sizing
- Discussion-led: Nothing Went Wrong, and It Still Cost Too Much
- Short form: Count the Multiplier

## Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | The 400-request translation loop from Week 6; open Module 3; right-sizing, from thinking to computing power |
| 0:10–0:25 | 15 min | 2. New Ideas | Red and Green AI; measured energy per prompt; how costs multiply; carbon per task |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs judge three uses of computing power, with a short calculation (15 min), then build a Right-Sizing Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Estimate the computing for a real workflow; preview Week 8's evaluations |

## Detailed instructor guide

### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Extend Week 1's right-sizing from thinking to computing power.

- Read the bridge: was that much computing worth what it gained? Recall Week 6's 400 requests to raise a fluency score (3 min).
- Connect the terms clearly (4 min). In Week 1, **right-sizing** asked how much of the thinking to hand off, given the stakes and what you are trying to learn. This week asks the same question about computing: what size of model, how much thinking time, how often. Week 2's thinking time, Week 4's small models on your own computer, Week 5's always-on agents and Week 6's loops are all dials on the same budget.
- Open Module 3, Right-Sizing and Choosing a Model (3 min). This week counts the cost of computing. Next week asks how to show that a smaller, cheaper option is good enough, and Week 9 you run that test yourself.

### Part 2. New Ideas: Counting the Cost (15 minutes)

**Objective:** Give students working figures for what AI use costs, show where costs multiply, and introduce a way to measure carbon per unit of work.

**A. Red AI and Green AI (3 min)**

- Schwartz, Dodge, Smith and Etzioni (2020) named **Red AI**: research that buys accuracy with ever more computing. **Green AI** is research that counts efficiency as a result, alongside accuracy.
- The distinction is about what a field values when it judges results, not about good and bad models. A field that reports only accuracy rewards spending.

**B. What a prompt costs (6 min)**

| Kind of use | Reported energy | Source |
|---|---|---|
| Median text prompt, Gemini apps | 0.24 Wh; 0.03 g CO2e; 0.26 mL water | Google, measured in real use (2025) |
| Typical chatbot question to the most capable models | Median 0.31 Wh (range 0.16–0.60) | Microsoft Research estimate, *Joule* (2026) |
| Long answer with long thinking time (about 5,000 tokens written) | About 3.9 Wh, roughly 13 times a typical question | Same study |
| Long agent tasks | Commonly estimated at tens of Wh or more | Summaries of recent estimates (2026) |

- **What is counted changes the number.** Google's 0.24 Wh counts the whole serving system, including idle machines and cooling. Counting only the chips actively working gives about 0.10 Wh. Both are honest; they draw the line in different places.
- A single short prompt is small. The **multiplier** is how many times a task runs: thinking length, loops, schedules and volume. Small costs add up when an agent repeats them.
- Costs are also local. Water for cooling, and where data centers are built, fall on particular communities. That is why per-prompt water figures are now reported.
- Google reported that energy per median prompt fell 33-fold in one year, while total data center electricity demand kept growing. Efficiency per use and total use can move in opposite directions. Week 11 examines this pattern by name.

**C. Measuring carbon per task (6 min)**

- An international standard (ISO/IEC 21031:2024) measures carbon per task rather than a total: carbon = ((E × I) + M) per R. E is the energy used; I is how much carbon the electricity produces; M is the share of the hardware's manufacturing emissions; and R is the unit of work (per page, per user, per question).
- Read the formula as a set of choices, the way a historian reads any statistic: which energy is counted, which power grid is assumed, how much of the hardware's manufacture is assigned to this work, and per what unit. Each choice can be defended or challenged.
- In 2026 the Green Software Foundation approved a version for AI, extending the method across a model's whole life, from training to use.
- Why per task: it lets you compare designs for the same job, which is what right-sizing needs.

*Instructor note:* the standard is the Software Carbon Intensity (SCI) specification; students will see "SCI" in readings.

### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Judge whether the computing fit each task, using a short calculation where needed, and turn the judgments into a checklist.

**Setup (2 min).** Pairs, with calculators or phones. "Nothing in these cases is broken. Decide whether the computing fit the task." Protect about three minutes of the pair time for the Case 2 arithmetic.

#### Lab handout (constructed for teaching)

**Case 1. The Tiered Setup**

> An environmental history student is analyzing 5,000 pages of 1930s Soil Conservation Service field reports. Her design: a small model on her own computer sorts pages into relevant or not; a mid-size model pulls out dates, counties and conservation practices from the relevant pages; a large model with long thinking time handles only the 60 pages the smaller models flag as unclear. In her methods section she reports estimated energy per page analyzed, using Google's 0.24 Wh median per request for every stage.

**Case 2. The Water-Policy Watch**

> A political science student sets an always-on agent to check 40 news sites every hour during a 15-week semester, and to summarize any article mentioning state water policy, using long thinking time on every check. In most hours nothing new appears.
>
> Calculate: the number of checks in the semester. The energy at 0.3 Wh per check, and at 3.9 Wh per check.

**Case 3. The Hymnal Index**

> A religious studies student is preparing an index of 2,000 hymn titles from a 19th-century hymnal collection: standardize capital letters, alphabetize ignoring "A" and "The" at the start, and merge duplicates. Remembering Week 2, she worries about the pull of the likely: many titles use old spellings, and about 40 are in Latin. To be safe, she uses the most capable model available, with long thinking time turned on, in batches of 100. The result is correct.

**Instructor key (not on the handout)**

- **Case 1. Good design, borrowed number.** Using a small model first and a large one only where needed is good design, and matches Week 4's advice to start on your own computer. But a median figure for short prompts doesn't fit long, whole-page inputs, and the long-thinking stage costs roughly ten times more per request; her estimate is likely low. She should report a range and state her assumptions, as the SCI approach requires. This is the strongest design of the three; it is Case 1 this week. Hold for the bridge the question of how she knew which small model was best.
- **Case 2. The multiplier.** 40 × 24 × 105 = 100,800 checks. At 0.3 Wh, about 30 kWh; at 3.9 Wh, about 393 kWh. For scale, 1 kWh runs a 1,000-watt microwave for an hour. Better design: start work when a new article appears rather than on the clock, filter with a cheap step, and use long thinking only on hits.
- **Case 3. A real risk, an oversized remedy.** Her worry was real, but long thinking on all 2,000 titles doesn't address it well: a model can still "correct" old spellings. A right-sized design sorts and merges with a spreadsheet or short script, which changes no spelling, and has a person check the 40 Latin titles and any merged duplicates. Listen for students who see that the smallest tool that does the job here isn't a model at all.

#### Pair discussion (13 min)

1. **Case 1:** What is good about the design? What is wrong with the estimate?
2. **Case 2:** Do the calculation. Which design changes would cut it most?
3. **Case 3:** Nothing went wrong. Why is this still a design problem?

#### Whole-class checklist (10 min)

Debrief each case for about a minute and a half, putting the Case 2 arithmetic on the board (5 min), then build the **Right-Sizing Checklist** (5 min):

1. **The smallest tool that does the job:** Consider a script or spreadsheet first, then a small model, then a large one, then long thinking time. Move up only when the task needs it.
2. **Count the multiplier:** How often × how much material × how long it thinks. Small costs per use add up in loops and schedules.
3. **Start on change, not on the clock:** Let new information start the work; filter cheaply before thinking expensively.
4. **Estimate and disclose:** Report cost per unit of work, with what you counted, your assumptions and a range.

### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: computing budget (7 min).** For one AI-assisted workflow you use or plan to use, write three lines:

1. **Smallest tool:** Which step could use a smaller tool, or no model at all?
2. **Multiplier:** How often does it run, on how much material, and with how much thinking time?
3. **Estimate:** A rough energy range per week, with the figure you borrowed and why it may not fit.

**Bridge to Week 8 (3 min).** Return to Case 1. She chose the small model at the first stage of her setup as "the best small model for the job." A member of her thesis committee asks two questions: how does she know it is good enough, and should she be using it at all, since it is an open model from a Chinese lab? Today's checklist says to use the smallest tool *that does the job*. Next week is about how you know it does the job: how to build a small evaluation on your own material, use it to choose among a model on your own computer, a hosted open model and a large commercial model, and weigh the result against cost, privacy, license and where a model comes from.

**Closing bridge question:** How would you show that a smaller model is good enough for your task?

## Sources

- Schwartz, R., Dodge, J., Smith, N. A., and Etzioni, O. "Green AI." *Communications of the ACM* 63, no. 12 (2020): 54–63. https://arxiv.org/abs/1907.10597 (accessed 2026-11-16).
- Google. Technical paper on measuring the energy, emissions and water of serving Gemini, arXiv:2508.15734, August 2025. https://arxiv.org/abs/2508.15734 (accessed 2026-11-16). 0.24 Wh, 0.03 g CO2e and 0.26 mL water per median Gemini Apps text prompt; 0.10 Wh under an active-chip-only boundary; 33-fold energy reduction over 12 months.
- Microsoft Research study in *Joule* (2026): median 0.31 Wh per typical frontier-model query (interquartile range 0.16–0.60), about 3.91 Wh for long reasoning answers, as summarized by IntuitionLabs (September 2026) and Global Footprint Network (August 2026). Secondary; confirm against the paper before teaching.
- Global Footprint Network. "Energy consumption of AI" (August 2026), for ranges for long reasoning and agentic tasks. Secondary.
- ISO/IEC 21031:2024, Software Carbon Intensity (SCI) specification (published May 2024); Green Software Foundation, "SCI for AI Specification Ratified" (2026). https://greensoftware.foundation/standards/sci-ai/ (accessed 2026-11-16).
