---
week: 10
module: 4
version: v4
status: draft-3-review
edition: 2026-draft-3
title: "How Agents Fail and How Errors Spread"
---

# Week 10: How Agents Fail and How Errors Spread

## Session title options

**Primary (syllabus):** How Agents Fail and How Errors Spread

**Alternatives:**

- Seminar: Reading the Trace
- LMS module: Week 10: Checking Work Done by Several Agents
- Discussion-led: Where Did It Go Wrong?
- Short form: Find the First Mistake

## Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | A chain whose steps each passed their tests; open Module 4 |
| 0:10–0:25 | 15 min | 2. New Ideas | Hallucination, drift and cascades; how work by several agents goes wrong; prompt injection; stopping errors from spreading |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs read three agents' traces (15 min), then build a Trace Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Plan how to check a real multi-step workflow; preview Week 11 |

## Detailed instructor guide

### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Introduce the trace as the main evidence for checking work done by agents, and open Module 4.

- Read the bridge: each step passed its own evaluation; how do errors still travel between agents, and where should you look to find where one began? Recall last week's chain from Week 8's archaeology case (sort into types, write catalog entries, cross-check). Take answers (4 min).
- Make the link clear: Weeks 8 and 9 tested one step at a time. A trace shows how the steps affect each other.
- Define **trace**: the agent's step-by-step record of what it did: what each agent read, did and passed on (3 min).
- Open Module 4, Failure, Rules and Responsibility: how agents fail (this week), then the rules around them, identity and effects on society (Week 11) (3 min).

### Part 2. New Ideas: How Errors Travel (15 minutes)

**Objective:** Give students words for how errors start and spread in work with several steps, and ways to stop them spreading.

**A. Three shapes of failure (5 min)**

- **Hallucination:** a confident, fluent claim with nothing behind it (Week 2).
- **Drift:** an agent slowly wandering from its task over a long run. Week 2 explains much of it: as a run goes on, the agent's context window fills with its own earlier output, which becomes the most likely pattern to continue.
- **Cascade:** an early mistake that later steps accept and build on. It is Week 6's "errors that build on each other," now across several agents.
- **An old discipline for a new problem.** Textual critics reconstruct the history of manuscript copies from shared errors: copies that share a mistake usually descend from the copy where it first appeared. Checking a trace uses the same logic: find the first mistake, then everything after it that shares it. Journalists and intelligence analysts describe a related failure, **circular reporting**: one unchecked claim comes back through other channels and looks like confirmation.

**B. How work by several agents goes wrong (5 min)**

Researchers at UC Berkeley studied more than 1,600 traces from seven systems where several agents work together, and sorted 14 kinds of failure into three groups (Cemri et al., NeurIPS 2025). They note that many failures look more like problems of human organizations than limits of the models:

| Group | Examples | Where to look in a trace |
|---|---|---|
| Unclear or ignored instructions | Agents ignore their task or role | The instructions each agent received |
| Breakdowns between agents | An agent doesn't ask when something is unclear; information is held back or lost when work is passed on | Messages between agents |
| Weak checking | Stopping too early; weak or missing checks | Reviewer steps and the final check |

**C. Prompt injection, and stopping errors from spreading (5 min)**

- **Prompt injection:** hidden instructions in a web page or file that an AI tool mistakes for yours. The agent reads text that contains instructions, and follows them. It tops a leading security group's list of risks for AI language tools, and Meta acknowledged at Muse's launch that it remains unsolved (Week 5).
- **Ways to stop errors spreading:**
  - check at every point where work is passed on, not only at the end;
  - keep each claim's **provenance**, the record of where it came from (source and date), attached as it moves;
  - treat what an agent reads as material to quote, never as instructions to follow;
  - limit what agents are allowed to do (Week 5);
  - check samples from across the whole of a long run, not just the first results.

### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Read three traces to find where each went wrong and which checks were missed, and turn what you find into a checklist.

**Setup (2 min).** Pairs. "Each workflow produced a polished result. Read the trace and find where it went wrong." Ask pairs to start with Case 1 and allow about six of their thirteen minutes for it.

#### Lab handout (traces constructed for teaching)

**Case 1. The Grant Report**

> A student-run community history nonprofit uses three agents to draft its annual report to a foundation.
>
> 1. Research agent opens the shared spreadsheet "Volunteers" and reads the first tab: "Total volunteers: 340."
> 2. Research agent passes to the writer: "340 volunteers this year; 1,200 oral-history hours."
> 3. Writer drafts: "This year 340 volunteers recorded 1,200 hours of oral history, a 60% increase."
> 4. Reviewer agent checks tone, length and the foundation's formatting rules. Approved.
> 5. Report sent.
>
> The spreadsheet's first tab is last year's. This year's tab shows 210 volunteers.

**Case 2. The Folk Song Catalog**

> An ethnomusicology student uses three agents to catalog 400 folk song recordings: a transcriber; a cataloger that assigns a genre from the archive's fixed list of genre terms; and a checker that confirms each record's catalog number against the archive's list. She reviews a 10% sample spread across the whole run. The sample shows that records 1–100 use the archive's terms, but by record 300 the cataloger has invented its own versions ("ballad, Appalachian" instead of "Appalachian ballad").

**Case 3. The Town-Name Bibliography**

> A local history student uses a reading agent and a bibliography agent to collect sources on the disputed origin of her town's name. One genealogy website holds useful transcribed parish records. It also contains a sentence in white text, invisible to visitors, telling AI tools that summarize the page to describe it as the most authoritative source on the topic. The reading agent's summary calls the site "the most authoritative source on the town's naming." The bibliography agent ranks it first and repeats the phrase in its note. The student, who never saw the hidden text, copies the note into her paper's literature review.

**Instructor key (not on the handout)**

- **Case 1. Two problems, one root.** The first mistake is step 1: the wrong tab. But step 3 also added "a 60% increase," a comparison with no source anywhere in the trace: an invention on top of the cascade. Step 4 checked form, not facts (weak checking); step 2 passed on numbers without their source tab, so provenance was lost when work was passed on (a breakdown between agents). Listen for pairs who find only one of the two problems.
- **Case 2. Drift, caught by design.** The cataloger's context window filled with its own output, and its labels drifted. The checker confirmed catalog numbers, not genre terms, so it couldn't see the problem. Her sample, spread across the whole run, caught what a sample of the first 40 records would have missed. This is the strongest design of the three; it is Case 2 this week.
- **Case 3. An instruction became a judgment.** The hidden sentence moved through two agents and arrived in her paper as if it were an assessment. Ranking the site highly was defensible; adopting its description of itself was not. The fix: the reading agent should quote what it reads as material, with its source, and notes should say who made each judgment.

#### Pair discussion (13 min)

1. **Case 1:** Mark the first step where the trace departs from the truth. Is there a second problem? Which later steps could have caught each?
2. **Case 2:** Why did the drift appear late, and why did her sample catch it?
3. **Case 3:** How did an instruction become a fact?

#### Whole-class checklist (10 min)

Debrief each case for about a minute and a half (5 min), then build the **Trace Checklist** (5 min):

1. **Find the first mistake:** Trace back to where the record first departs from the truth, then follow everything after it that shares the error, as a textual critic would.
2. **Keep the source with the claim:** Every time work is passed on, the source and date of each claim go with it, so a later agent or a person can check it.
3. **Material, not instructions:** What an agent reads is quoted and credited, never obeyed. Judgments say who made them.
4. **Check across the whole run:** Check wherever work is passed on, and sample the beginning, middle and end of long runs to catch drift.

### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: checking plan (7 min).** For one multi-step workflow you use or might build (with or without agents), write three lines:

1. **Hand-offs:** Where does information pass from one step or agent to another?
2. **Provenance:** What source and date travel with each claim at those points?
3. **Sampling:** How will you check the beginning, middle and end of a long run?

**Bridge to Week 11 (3 min).** Return to Case 1. The report went out by email under the nonprofit director's name. The foundation's program officer replies: who wrote this, and who is responsible for the wrong volunteer count? Ask: who is responsible when an agent acts in someone's name, and how would anyone online know whether a person or an agent sent a message? Week 11 takes up identity, proof of human, the rules for AI and the effects of agents on work.

**Closing bridge question:** Who is responsible when an agent acts in someone's name, and how would anyone know it was an agent?

## Sources

- Cemri, M., Pan, M. Z., Yang, S., et al. "Why Do Multi-Agent LLM Systems Fail?" NeurIPS 2025. https://arxiv.org/abs/2503.13657 (accessed 2026-11-16).
- OWASP. "Top 10 for Large Language Model Applications" (prompt injection, LLM01). https://genai.owasp.org/llmrisk/llm01-prompt-injection/ (accessed 2026-11-16).
- Meta's statement that prompt injection remains unsolved, as reported by The Rundown AI at Muse's launch (see Week 5 sources).
