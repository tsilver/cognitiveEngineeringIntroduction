---
week: 6
module: 2
version: v1
status: draft
generatedBy: Claude Opus 5.5 from prompts/01-generation-prompt.md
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

- Read the bridge: when should an agent fix its own work, and who checks the fix? Take answers (4 min).
- Note that revision is something every humanities student practices: drafting, getting feedback, revising. Today asks what changes when the writer, the reader and the reviser are the same system (3 min).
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
- **Proxy optimization:** the critic rewards what it can measure, and the loop drives toward that measure. Economists call this Goodhart's law: when a measure becomes a target, it ceases to be a good measure. In AI this is called reward hacking or specification gaming.
- **Circling:** the loop alternates between two versions without converging.
- The same idea is used in training: reinforcement learning from AI feedback (RLAIF) uses a model's judgments to train another model.

### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Setup (2 min).** Pairs. "Each student built a loop that improves its own work. Decide what each loop was actually improving."

#### Lab handout (constructed for teaching)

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

#### Pair discussion (13 min)

1. **Case 1:** What was the loop actually optimizing? What would a better critic check?
2. **Case 2:** Why did "double-check" fail? What tool call would have helped?
3. **Case 3:** The loop "succeeded" and was still wrong. What made the error catchable?

#### Whole-class synthesis: Feedback Loop Design Checklist (10 min)

1. **External grounding:** The critic checks against something outside the model.
2. **Proxy watch:** Know what the critic rewards and what it ignores.
3. **Stop rules:** Limit iterations and send non-converging work to a human.
4. **Change log:** Record every revision and its reason.

### Block 4. Exit Ticket & Week 7 Bridge (10 minutes)

**Exit ticket (7 min).** For a real task, sketch a loop:

1. **Generator and critic:** What produces, and what checks?
2. **Grounding:** What outside evidence does the critic use?
3. **Stop and log:** When does it stop, and what is recorded?

**Bridge (3 min).** Case 1's loop ran five times per passage. Next week: what that computation costs, in energy and carbon.
