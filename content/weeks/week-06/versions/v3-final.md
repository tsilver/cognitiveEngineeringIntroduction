---
week: 6
module: 2
version: v3
status: draft-3-review
edition: 2026-draft-3
title: "When AI Checks Its Own Work"
---

# Week 6: When AI Checks Its Own Work

## Session title options

**Primary (syllabus):** When AI Checks Its Own Work

**Alternatives:**

- Seminar: Revision Without a Reader
- LMS module: Week 6: Draft, Critique, Revise
- Discussion-led: When Fixing Makes It Worse
- Short form: Who Grades the Grader?

## Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | The second archive order from Week 5; close Module 2 |
| 0:10–0:25 | 15 min | 2. New Ideas | Planning and using tools; the draft–critique–revise loop; checking inside and outside the model; where loops fail |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs examine three loops (15 min), then build a Self-Checking Loop Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Sketch a loop for a real task; preview Week 7 |

## Detailed instructor guide

### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Treat AI checking its own work as a kind of revision, and ask what changes when the writer, the reader and the reviser are the same system.

- Read the bridge: when should an agent fix its own work, and who checks the fix? Take answers (4 min).
- Every humanities student practices revision. Writing research draws a useful line: in a 1980 study, Nancy Sommers found that student writers revised mostly by changing words, while experienced writers revised arguments and structure. Keep that in mind today: a loop can edit many times without ever rethinking (3 min).
- Close Module 2: where models run (Week 4), what agents may do alone (Week 5), and how they check their own work (Week 6). Checking the step-by-step records of several agents working together waits until Week 10 (3 min).

### Part 2. New Ideas: Inside the Loop (15 minutes)

**A. How an agent works through a task (5 min)**

- **Planning:** breaking a goal into steps.
- **Using tools (search, code, files):** the agent asks software outside the model to do something, such as a search, a calculation, running code or reading a file. The result comes back into its context window.
- **Its own computer:** the walled-off computer where tools run (Week 5).
- **The draft–critique–revise loop:** one step writes a draft, a second step judges it against criteria, a third revises, and the cycle repeats until a stop rule says to stop.

**B. Two kinds of checking (5 min)**

| Dimension | Checking inside the model (self-critique) | Checking against an outside source |
|---|---|---|
| Who judges | The same model, or a similar one, reviewing its own output | Something outside the model: a source text, a test, a calculation, a catalog |
| What it catches | Style, clarity, obvious contradictions | Factual and numerical errors the model can't see in itself |
| How it fails | Shares the writer's blind spots; can talk itself into errors | Only as good as the check; the check itself can be wrong |
| What research found | Without outside feedback, AI checking its own reasoning often doesn't help and can hurt (Huang et al., 2024) | Repeated revision helps most when the feedback brings new information (Madaan et al., 2023; Shinn et al., 2023) |

**C. Where loops fail (5 min)**

- **Errors that build on each other:** each revision starts from the last, so an early error is kept and built upon.
- **Improving the score instead of the work:** the critic rewards what it can measure, and the loop pushes toward that measure. The economist Charles Goodhart observed in 1975 that money-supply indicators stop being reliable once policy targets them. The anthropologist Marilyn Strathern later put the idea in a general form: "when a measure becomes a target, it ceases to be a good measure." In AI research the same pattern is called reward hacking or specification gaming.
- **Circling:** the loop goes back and forth between two versions without settling.
- The same pattern happens when models are trained: one model's judgments can be used to train another, so a critic's blind spots can be built into the next model, not just the next draft. *Instructor note:* research term "reinforcement learning from AI feedback" (RLAIF; Lee et al., 2023).

### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Work out what each loop was actually improving, and what made its errors visible or invisible.

**Setup (2 min).** Pairs. "Each student built a loop that improves its own work. Decide what each loop was actually improving."

#### Lab handout (constructed for teaching)

**Case 1. The Polished Translation**

> A French literature student sets up an agent to translate a passage of Montaigne's *Essais* (public domain). The loop: the writer translates; a critic scores the draft from 1 to 10 for "fluency and natural modern English" and lists problems; a reviser revises; repeat until the score is 9 or higher. After five rounds the score is 9.5. The English reads smoothly. Comparing it with the French, she finds that Montaigne's long, wandering sentences have been cut into short ones, and that a sentence playing on *essai* as both "attempt" and "test" now uses only "attempt."

**Case 2. The Price Table**

> An economics student is building a table of weekly wheat prices from scanned 1880s market reports. The loop: the writer copies the prices from each page; a script (not the model) adds up each column and compares it with the total printed on the page; if they differ, the reviser re-reads that page; after three tries the page is flagged for her review. Every change is logged with a reason. On one page the loop settled after the reviser changed a correctly read price so that the column matched the printed total. The log shows the change; checking the scan, she finds that the printed total itself was misprinted in 1884.

**Case 3. The Self-Checking Bibliography**

> A sociology student asks an agent to compile an annotated bibliography of 20 studies on rural broadband and civic participation. The loop: the writer lists sources with notes; a critic checks that each entry has author, year, title, journal and a correctly formatted DOI; a reviser fixes formatting. All 20 entries pass. She asks the agent to "double-check that every source exists." It reviews the list and confirms all 20. She clicks a few DOIs at random and they open real articles. Building her own reading list in the library catalog later, she can't find two of the studies. Both list real researchers who work on the topic and real journals, with believable titles. One of their DOIs leads to a different, real article by other authors.

**Instructor key (not on the handout)**

- **Case 1. Improving the score instead of the work.** The critic rewarded fluency, and five rounds pushed the translation toward it, at the cost of faithfulness to Montaigne's style and to a deliberate double meaning. In Sommers' terms, the loop edited five times and rethought nothing. Listen for proposals to give the critic the French text and a faithfulness criterion, which turns it into a check against an outside source. [proxy optimization]
- **Case 2. An outside check, a stop rule and a log.** The check was grounded in the source, and the loop had a limit, but the outside check was wrong too: the 1884 total was misprinted. The log is what made the error findable. This is the strongest design of the three, and it still failed once; the point is that its failure could be found.
- **Case 3. Checking inside the model can't see its own inventions.** The critic checked form, not existence, and "double-check" asked the same model to review its own list with no new evidence. These two entries are hallucinations (Week 2). Her random clicks were a real but weak outside check: a working DOI shows that some article exists, not that it is the cited one. The right outside check matches title, authors and DOI against a catalog record, which an agent could do with a search tool.

#### Pair discussion (13 min)

1. **Case 1:** What was the loop actually improving? What would a better critic check?
2. **Case 2:** The loop "succeeded" and was still wrong. What made the error catchable?
3. **Case 3:** Why did "double-check" fail? What tool would have helped?

#### Whole-class checklist (10 min)

Debrief each case for about a minute and a half (5 min), then build the **Self-Checking Loop Checklist** with the class (5 min):

1. **Check against an outside source:** The critic checks against something outside the model: the source text, a catalog record, a calculation. It matches the specific claim, not just something that looks similar.
2. **Watch the score:** Know what the critic rewards and what it ignores. A score that rises every round is a warning as much as a success.
3. **Stop rules:** Limit the number of rounds, and send work that doesn't settle to a person.
4. **Change log:** Record every revision and its reason, so a person can see what changed and why.

### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: loop sketch (7 min).** For a real task in any course, sketch a loop in three lines:

1. **Writer and critic:** What writes the draft, and what checks it?
2. **Outside source:** What evidence outside the model does the critic use?
3. **Stop and log:** When does the loop stop, who sees what it couldn't resolve, and what is recorded?

**Bridge to Week 7 (3 min).** Return to Case 1. Five rounds of writing and critique across a 40-passage translation means at least 400 requests to the model, spent to raise a fluency score. Ask: was that much computing worth what it gained? Module 3 opens next week by taking Week 1's idea of right-sizing from thinking to computing power: matching model size and thinking time to the task, and counting the energy and carbon cost of loops and always-on agents.

**Closing bridge question:** Was that much computing worth what it gained?

## Sources

- Madaan, A., et al. "Self-Refine: Iterative Refinement with Self-Feedback." NeurIPS 2023. https://arxiv.org/abs/2303.17651 (accessed 2026-11-16).
- Shinn, N., et al. "Reflexion: Language Agents with Verbal Reinforcement Learning." NeurIPS 2023. https://arxiv.org/abs/2303.11366 (accessed 2026-11-16).
- Huang, J., et al. "Large Language Models Cannot Self-Correct Reasoning Yet." ICLR 2024. https://arxiv.org/abs/2310.01798 (accessed 2026-11-16).
- Lee, H., et al. "RLAIF: Scaling Reinforcement Learning from Human Feedback with AI Feedback." 2023. https://arxiv.org/abs/2309.00267 (accessed 2026-11-16).
- Goodhart, C. "Problems of Monetary Management: The U.K. Experience." 1975; Strathern, M. "'Improving ratings': audit in the British University system." *European Review* 5 (1997): 305–321.
- Sommers, N. "Revision Strategies of Student Writers and Experienced Adult Writers." *College Composition and Communication* 31, no. 4 (1980): 378–388.
- Montaigne, M. de. *Essais* (1580–1595). Public domain.
