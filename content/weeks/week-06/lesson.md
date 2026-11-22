---
week: 6
module: 2
version: v2
status: pilot-review
generatedBy: Claude Opus 5.5 (v1 from prompts/01-generation-prompt.md, revised per audit.md)
date: 2026-11-16
---

# Week 6: Self-Improving Feedback Loops & Agentic Orchestration

## Session title options

**Primary (syllabus):** Self-Improving Feedback Loops & Agentic Orchestration

**Alternatives:**

- Seminar: Revision Without a Reader
- LMS module: Week 6: Generator, Critic, Refiner
- Discussion-led: When Fixing Makes It Worse
- Short form: Who Grades the Grader?

## Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | The second archive order from Week 5; close Module 2 |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | Planning, tool calls and execution environments; the generator–critic–refiner loop; internal and external feedback; where loops fail |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three loops (15 min), then a Feedback Loop Design Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | Diagram a loop for a real task; preview Week 7 |

## Detailed instructor guide

### Block 1. Continuity, Framing & Norms (10 minutes)

**Objective:** Frame self-correction as a kind of revision, and ask what changes when the writer, the reader and the reviser are the same system.

- Read the bridge: when should an agent fix its own work, and who checks the fix? Take answers (4 min).
- Revision is something every humanities student practices. Composition research draws a useful line: in a 1980 study, Nancy Sommers found that student writers revised mostly by changing words, while experienced writers revised arguments and structure. Keep that distinction in mind today: a loop can edit many times without ever revising its thinking (3 min).
- Close Module 2: where models run (Week 4), what they may do alone (Week 5), and how they correct themselves (Week 6) (3 min).

### Block 2. Conceptual Framing: Inside the Loop (15 minutes)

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
- **Proxy optimization:** the critic rewards what it can measure, and the loop drives toward that measure. The economist Charles Goodhart observed in 1975 that monetary indicators lose their reliability once policy targets them; the anthropologist Marilyn Strathern generalized the idea in 1997 into the familiar line "when a measure becomes a target, it ceases to be a good measure." In AI the same pattern is called reward hacking or specification gaming.
- **Circling:** the loop alternates between two versions without converging.
- The same pattern operates at training time: reinforcement learning from AI feedback (RLAIF) uses one model's judgments to train another, so a critic's blind spots can be built into the next model, not just the next draft.

### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Objective:** Determine what each loop was actually optimizing, and what made its errors visible or invisible.

**Setup (2 min).** Pairs. "Each student built a loop that improves its own work. Decide what each loop was actually improving."

#### Lab handout (constructed for teaching)

**Case 1. The Polished Translation**

> A French literature student sets up an agent to translate a passage of Montaigne's *Essais* (public domain). Loop: the generator translates; a critic scores the draft from 1 to 10 for "fluency and natural modern English" and lists problems; a refiner revises; repeat until the score is 9 or higher. After five rounds the score is 9.5. The final English reads smoothly. Comparing it with the French, she finds that Montaigne's long, digressive sentences have been divided into short ones, and that a sentence playing on *essai* as both "attempt" and "test" now uses only "attempt."

**Case 2. The Self-Checking Bibliography**

> A sociology student asks an agent to compile an annotated bibliography of 20 studies on rural broadband and civic participation. Loop: the generator lists sources with annotations; a critic checks that each entry has author, year, title, journal and a correctly formatted DOI; a refiner fixes formatting. All 20 entries pass. She asks the agent to "double-check that every source exists." It reviews the list and confirms all 20. She clicks a few DOIs at random and they open real articles. Building her own reading list in the library catalog later, she cannot find two of the studies. Both list real researchers who work on the topic and real journals, with plausible titles. One of their DOIs resolves to a different, real article by other authors.

**Case 3. The Price Table**

> An economics student is building a table of weekly wheat prices from scanned 1880s market reports. Loop: the generator extracts prices from each page; a script (not the model) adds each column and compares it with the total printed on the page; if they differ, the refiner re-reads that page; after three attempts the page is flagged for her review. Every change is logged with a reason. On one page the loop converged after the refiner changed a correctly read price so that the column matched the printed total. The log shows the change; checking the scan, she finds that the printed total itself was misprinted in 1884.

**Instructor key (not on the handout)**

- **Case 1. Proxy optimization.** The critic rewarded fluency, and five rounds drove the translation toward it, at the cost of fidelity to Montaigne's style and to a deliberate ambiguity. In Sommers' terms, the loop edited five times and revised nothing. Listen for proposals to give the critic the French text and a fidelity criterion, which turns it into external feedback.
- **Case 2. Internal feedback cannot see its own inventions.** The critic checked form, not existence, and "double-check" asked the same model to review its own list with no new evidence. Her random clicks were a real but weak external check: a resolving DOI shows that some article exists, not that it is the cited one. The right external check matches title, authors and DOI against a catalog record, which an agent could do with a tool call.
- **Case 3. External check, stop rule, log.** The check was grounded in the source and the loop had a limit, but the external check was wrong too: the 1884 total was misprinted. The log is what made the error findable.

#### Pair discussion (13 min)

1. **Case 1:** What was the loop actually optimizing? What would a better critic check?
2. **Case 2:** Why did "double-check" fail? What tool call would have helped?
3. **Case 3:** The loop "succeeded" and was still wrong. What made the error catchable?

#### Whole-class synthesis: Feedback Loop Design Checklist (10 min)

Debrief each case for about a minute and a half (5 min), then build the checklist with the class (5 min):

1. **External grounding:** The critic checks against something outside the model: the source text, a catalog record, a calculation. A check matches the specific claim, not just something that looks similar.
2. **Proxy watch:** Know what the critic rewards and what it ignores; a score that rises every round is a warning as much as a success.
3. **Stop rules:** Limit iterations, and send work that does not converge to a human.
4. **Change log:** Record every revision and its reason, so a person can see what changed and why.

### Block 4. Exit Ticket & Week 7 Bridge (10 minutes)

**Exit ticket: Loop Sketch (7 min).** For a real task in any course, sketch a loop in three lines:

1. **Generator and critic:** What produces the draft, and what checks it?
2. **Grounding:** What evidence outside the model does the critic use?
3. **Stop and log:** When does the loop stop, who sees what it could not resolve, and what is recorded?

**Bridge to Week 7 (3 min).** Return to Case 1. Five rounds of generation and critique across a 40-passage translation is at least 400 model calls, spent to raise a fluency score. Ask: was the computation proportional to the gain? Module 3 opens next week by taking Week 1's idea of proportionality from cognition to compute: matching model size and reasoning effort to the task, and counting the energy and carbon cost of loops and always-on agents.

**Closing bridge question:** Was the computation proportional to what it gained?

## Sources

- Madaan, A., et al. "Self-Refine: Iterative Refinement with Self-Feedback." NeurIPS 2023. https://arxiv.org/abs/2303.17651 (accessed 2026-11-16).
- Shinn, N., et al. "Reflexion: Language Agents with Verbal Reinforcement Learning." NeurIPS 2023. https://arxiv.org/abs/2303.11366 (accessed 2026-11-16).
- Huang, J., et al. "Large Language Models Cannot Self-Correct Reasoning Yet." ICLR 2024. https://arxiv.org/abs/2310.01798 (accessed 2026-11-16).
- Lee, H., et al. "RLAIF: Scaling Reinforcement Learning from Human Feedback with AI Feedback." 2023. https://arxiv.org/abs/2309.00267 (accessed 2026-11-16).
- Goodhart, C. "Problems of Monetary Management: The U.K. Experience." 1975; Strathern, M. "'Improving ratings': audit in the British University system." *European Review* 5 (1997): 305–321.
- Sommers, N. "Revision Strategies of Student Writers and Experienced Adult Writers." *College Composition and Communication* 31, no. 4 (1980): 378–388.
- Montaigne, M. de. *Essais* (1580–1595). Public domain.
