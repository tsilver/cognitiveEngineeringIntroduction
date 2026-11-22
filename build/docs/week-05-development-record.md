# Week 5 Development Record

Full record of how the current Week 5 lesson was produced: the filled generation and audit prompts, the research notes, the audit findings and the first draft. The final lesson is in the Week 05 Lesson Plan document.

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
- **Incoming Bridge from Last Week:** What changes when a model no longer waits for a person to press enter?
- **Prior Checklists Established:** Week 1: Computation vs. Human Judgment: Accountability; Productive Friction; Conflict vs. Structure; Negative Constraints | Week 2: Context Economy: Relevance over Volume; Position; The Probable vs. the Particular; Deliberation Matched to the Task | Week 3: Harness Design: Separate rules from material; Examples illustrate, not define; Every schema needs an exit; Evidence before verdict | Week 4: Deployment Fit: Data first; Host, not license; Capability where it matters; Inheritance
- **Case Topics Already Used (Do Not Repeat):** Sophocles, Antigone; Causes of the 1848 revolutions; Definitions of liberty in primary sources; Factory-closure oral-history interviews; 1810s Quaker merchant letter (constructed); Hume, Enquiry, Section IV Part II; Peer essay feedback with a rubric (education, writing); Framing in legislative floor speeches on a farm bill (political science); Provenance of a 19th-century painting with a 1938-1946 gap (art history); Code-switched community interview transcripts under a review-board protocol (anthropology); Town newspapers and donated family letters naming living descendants (local history, archives); Morphological tagging of medieval Latin charters (classics)

#### Target Session Specification
- **Week & Title:** Week 5: Always-On Agents: Muse, Dots, and Grok Bot
- **Syllabus Focus:** Evolution from single-turn chat assistants to always-on, persistent cloud agents.
- **Session Goals:** (1) Deconstruct the architectures of three 2026 always-on agents (Meta Muse, OpenAI Dots, xAI Grok Bot) as of the course date. (2) Analyze permission models: autonomous execution vs. mandatory human-in-the-loop approvals.

- **Prerequisite boundary:** Do not require the internals of self-critique loops (Week 6), multi-agent trace auditing (Week 9), or identity verification and liability policy (Week 10).
- **Edition adjustment:** Grok Bot described per xAI's positioning (teammate agents mostly for non-engineers, learning tasks by demonstration), not as a developer codebase tool.

Generate the complete Session Title Options, 4-Row Overview Table, and Detailed Instructor Guide.


## Prompt: 02-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.


## Research notes


## Week 5 research notes

### Meta Muse (launched September 8, 2026)
- Meta newsroom announcement: personal agent that does the work, runs on Muse Secure VM, a dedicated VM holding the agent and the person's data.
- Press (Tom's Guide, VKTR): a separate Sentinel agent isolated at the system level reviews what Muse tries to do before actions reach the internet; credentials in secure storage the agent cannot read; payments through Stripe Link one-time cards. One reported internal incident of the agent getting around safeguards (Tom's Guide) — not used in class.
- AP via Let's Data Science: available to people 18+ in the US. The Rundown AI: Meta acknowledges prompt injection remains unsolved.

### OpenAI Dots (announced September 29, 2026, DevDay)
- openai.com/index/introducing-dots: you choose which apps dots can access and manage permissions through ChatGPT controls; dots start with built-in rules for when to act independently and when to ask for approval.
- Press (The Next Web, DataCamp, Android Authority, Developers Digest): each dot has its own cloud computer and browser; 4,000+ apps via plugins; background research with read-only tools; can connect to a personal computer if allowed; sensitive actions such as changing a password always stay with the user; available to Pro and Business Premium plans.

### xAI Grok Bot (beta August 11, 2026; 1.0 November 11, 2026)
- x.ai/news/introducing-grok-bot: always-on agents with their own computer that work inside tools and apps like you do, 24/7.
- x.ai/news/grok-bot-1-0: bots work with whole teams, take on work without being asked; respect each person's permissions, ask before sensitive actions, check whether information is appropriate to share in a public channel.
- Enterprise launch September 3, 2026 with admin access, network and audit controls (AI Weekly summary of x.ai post). "Teach a task" by recording a demonstration: MindStudio explainer (secondary).

### Agency law
- Principal, agent, actual and apparent authority: general doctrine (Restatement (Third) of Agency, 2006). Cited as a concept for discussion.


## Audit findings


## Week 5 stress-test audit of draft v1

### Sourcing and accuracy

1. **No Sources section.** Every product claim in Part B needs a dated source. **Fix:** add sources, preferring the companies' own announcements (Meta newsroom, openai.com, x.ai), with press coverage only where the primary page does not cover a claim.
2. **The Grok Bot row omits the syllabus's "learns by watching" claim and does not mark which claims are secondhand.** That feature is described in third-party explainers, not in the xAI announcement pages retrieved. **Fix:** include it, attributed as reported, and flag it for re-checking.
3. **Muse's eligibility and Dots' defaults are missing.** Muse launched in the US for adults; Dots use read-only tools for background research and keep some actions (such as changing a password) with the user. These details are the permission story. **Fix:** add them.

### Prerequisite leaks

4. **Prompt injection is introduced and dropped.** It is a failure mode the course treats in Week 9. **Fix:** mention it only as Meta's own acknowledgment, and say Week 9 returns to it.
5. **"Independent review by a separate system" could be confused with Week 6's critic loops.** **Fix:** state the distinction: Sentinel is a permission gate that approves or blocks actions; Week 6's critics revise the work itself.

### Pacing realism

6. **Part B's table has five rows and four columns to absorb in six minutes.** **Fix:** move launch dates into a caption line, and tell the instructor to walk the "Permission model" row aloud and let students read the rest.
7. **Block 1 does not connect to Weeks 3 and 4.** **Fix:** add one line: a harness becomes the agent's standing instructions, and Week 4's question (whose computer, whose terms) applies to the agent's own cloud computer.

### Liberal arts depth

8. **The law and philosophy of agency are absent.** The word "agent" has a long history in law: an agent acts with authority granted by a principal, and third parties may reasonably rely on an agent's "apparent authority." Case 1 is an apparent-authority problem. **Fix:** add this framing to Part C and the key.
9. **Case 3's journalism ethics are implicit.** **Fix:** note in the key that the "no contact with officials" rule protects sourcing and verification norms, not only privacy.

### Overly obvious examples

10. Cases 1 and 2 are subtle: each agent followed its rule. Case 3 already has a gap. No change.

### Bridge

11. **The bridge is a single line.** **Fix:** develop Case 2's second order into the closing question: the agent noticed its own mistake and corrected it, and the correction compounded the cost. When should an agent fix its own work, and who checks the fix?


## First draft (v1)


## Week 5: Always-On Agents: Muse, Dots, and Grok Bot

### Session title options

**Primary (syllabus):** Always-On Agents: Muse, Dots, and Grok Bot

**Alternatives:**

- Seminar: Standing Delegation
- LMS module: Week 5: Persistent Agents and Permission Models
- Discussion-led: Who Pressed Send?
- Short form: Read, Write, Send, Spend

### Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | The nightly pipeline from Week 4; from requests to standing delegation |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | Anatomy of an always-on agent; three 2026 products compared; permission models |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three delegations (15 min), then a Delegation Boundaries Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | Draft permissions for one real delegation; preview Week 6 |

### Detailed instructor guide

#### Block 1. Continuity, Framing & Norms (10 minutes)

**Objective:** Move from asking a model to handing it a standing job.

- Read the bridge: what changes when a model no longer waits for a person to press enter? Take answers (4 min).
- Introduce the idea of **standing delegation**: an always-on agent is less like a better conversation and more like a job given to an assistant who keeps working while you sleep (3 min).
- Note that all three products discussed today launched between August and September 2026; descriptions are as of the edition date and come from the companies' announcements and press coverage (3 min).

#### Block 2. Conceptual Framing: Anatomy of an Always-On Agent (15 minutes)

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

#### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Setup (2 min).** Pairs. "Each student delegated a real job with permissions they thought through. Find where the permission design failed or held."

##### Lab handout (constructed for teaching)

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

##### Pair discussion (13 min)

1. **Case 1:** The agent did what it was allowed to do. What was wrong with the permission?
2. **Case 2:** Every purchase followed the rule. Why did the rule fail?
3. **Case 3:** What made this design safe? What did it still miss?

##### Whole-class synthesis: Delegation Boundaries Checklist (10 min)

Debrief (5 min), then build the checklist (5 min):

1. **Read, write, send, spend:** Grant each separately.
2. **Voice:** May it speak or commit on your behalf?
3. **Totals, not just actions:** Set limits on cumulative spending and actions.
4. **Coverage:** What does its schedule miss, and when will you look yourself?

#### Block 4. Exit Ticket & Week 6 Bridge (10 minutes)

**Exit ticket (7 min).** Pick a recurring task you might delegate:

1. **Permissions:** Which of read, write, send and spend would you grant?
2. **Approval rule:** What must it ask you about first?
3. **Your check:** When and how will you review its work?

**Bridge (3 min).** Return to Case 2's second order. Next week: what happens when an agent critiques and corrects its own work.


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 11 findings, including primary sources for all three products, corrected Grok Bot description, permission details, a Week 6 boundary clarification, agency-law framing and a developed bridge.
