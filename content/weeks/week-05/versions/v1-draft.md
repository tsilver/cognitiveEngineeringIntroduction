---
week: 5
module: 2
version: v1
status: draft
generatedBy: Claude Opus 5.5 from prompts/01-generation-prompt.md
date: 2026-11-16
---

# Week 5: Always-On Agents: Muse, Dots, and Grok Bot

## Session title options

**Primary (syllabus):** Always-On Agents: Muse, Dots, and Grok Bot

**Alternatives:**

- Seminar: Standing Delegation
- LMS module: Week 5: Persistent Agents and Permission Models
- Discussion-led: Who Pressed Send?
- Short form: Read, Write, Send, Spend

## Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | The nightly pipeline from Week 4; from requests to standing delegation |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | Anatomy of an always-on agent; three 2026 products compared; permission models |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three delegations (15 min), then a Delegation Boundaries Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | Draft permissions for one real delegation; preview Week 6 |

## Detailed instructor guide

### Block 1. Continuity, Framing & Norms (10 minutes)

**Objective:** Move from asking a model to handing it a standing job.

- Read the bridge: what changes when a model no longer waits for a person to press enter? Take answers (4 min).
- Introduce the idea of **standing delegation**: an always-on agent is less like a better conversation and more like a job given to an assistant who keeps working while you sleep (3 min).
- Note that all three products discussed today launched between August and September 2026; descriptions are as of the edition date and come from the companies' announcements and press coverage (3 min).

### Block 2. Conceptual Framing: Anatomy of an Always-On Agent (15 minutes)

**Objective:** Identify the parts of an always-on agent and compare how three products govern what agents may do alone.

**Part A. Anatomy (5 min)**

- **Its own computer:** the agent works in a separate cloud machine with a browser, not on your laptop.
- **Connections:** access to your apps (email, calendar, documents) through connectors or by signing in as you would.
- **Memory:** it keeps goals, preferences and context between sessions.
- **Triggers:** it starts work on a schedule, on an event (a new email), or on its own initiative.
- **Permission model:** the rules for what it may do without asking.

**Part B. Three products, as of November 2026 (6 min)**

| Dimension | Meta Muse | OpenAI Dots | xAI Grok Bot |
|---|---|---|---|
| Launched | September 8, 2026 | September 29, 2026 | Beta August 11, 2026; 1.0 November 11, 2026 |
| Where it works | A dedicated secure virtual machine | Each dot has its own cloud computer and browser | Each bot has its own cloud computer |
| How you task it | Messaging in its app or WhatsApp | Goals in ChatGPT, Slack or Teams | Message it like a colleague; teams of named bots |
| Permission model | Separate "Sentinel" agent reviews actions before they reach the internet; credentials kept where the agent cannot read them | You choose apps and permissions; built-in rules for when to act and when to ask; some actions always stay with you | Respects each person's permissions; asks before sensitive actions |
| Main audience | Consumers' personal tasks | Work and personal tasks for paid users | Workplace teams, mostly non-engineers |

**Part C. Permission models (4 min)**

- Four kinds of action carry different risk: **read**, **write** (change a file), **send** (speak to others as you), **spend**.
- Two governance designs: **mandatory approval** for listed actions, and **independent review** by a separate system (Muse's Sentinel).
- Meta has acknowledged that prompt injection, where content the agent reads tries to give it instructions, remains unsolved.

### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Setup (2 min).** Pairs. "Each student delegated a real job with permissions they thought through. Find where the permission design failed or held."

#### Lab handout (constructed for teaching)

**Case 1. The Magazine Assistant**

> A student editor of the campus literary magazine sets up an always-on agent to manage submissions: read the magazine inbox, log each submission in the editors' spreadsheet, and send acknowledgments. She allows it to "send routine replies without asking." Two weeks before the decision date, the agent notices that twelve authors have asked about timing and sends each a friendly note saying decisions "will arrive this week." The editors had not set a date.

**Case 2. The Archive Trip**

> A history student with a $600 research grant sets up an agent to arrange a two-day visit to a state archive. Rule: ask for approval before any purchase over $200. The agent books a train ticket ($180), a hostel ($190) and prepays a reproduction order for archival photographs ($185), each without asking. The reproduction order is for the wrong collection, a similarly named one, and is non-refundable. When the archive emails to confirm the order, the agent notices the mismatch and places a second order for the right collection ($185), again without asking.

**Case 3. The Council Watcher**

> A student reporter for the campus newspaper covers the city council. She sets an agent to check the council's agenda page and public-records portal every night at midnight. It has read-only access, may write only to a private briefing document, and may not email anyone, post anything or contact officials. It flags any item mentioning zoning, housing or the college. She reads the briefing each morning. On a meeting day, she also skims the agenda herself and finds a zoning item that was added at 7 a.m., after the agent's nightly run.

**Instructor key (not on the handout)**

- **Case 1. The voice problem.** "Routine replies" let the agent speak for the editors and make a commitment they had not made. The permission was defined by category (a reply) rather than consequence (a promise).
- **Case 2. Thresholds by action, not total.** Each purchase was under $200; together they were $740, over budget. The per-action rule could not see the aggregate. Hold the second order for the bridge.
- **Case 3. Narrow permissions, plus a human.** Read-only access and a private output kept every mistake recoverable. The schedule created a coverage gap, which her own check caught.

#### Pair discussion (13 min)

1. **Case 1:** The agent did what it was allowed to do. What was wrong with the permission?
2. **Case 2:** Every purchase followed the rule. Why did the rule fail?
3. **Case 3:** What made this design safe? What did it still miss?

#### Whole-class synthesis: Delegation Boundaries Checklist (10 min)

Debrief (5 min), then build the checklist (5 min):

1. **Read, write, send, spend:** Grant each separately.
2. **Voice:** May it speak or commit on your behalf?
3. **Totals, not just actions:** Set limits on cumulative spending and actions.
4. **Coverage:** What does its schedule miss, and when will you look yourself?

### Block 4. Exit Ticket & Week 6 Bridge (10 minutes)

**Exit ticket (7 min).** Pick a recurring task you might delegate:

1. **Permissions:** Which of read, write, send and spend would you grant?
2. **Approval rule:** What must it ask you about first?
3. **Your check:** When and how will you review its work?

**Bridge (3 min).** Return to Case 2's second order. Next week: what happens when an agent critiques and corrects its own work.
