---
week: 5
module: 2
version: v2
status: pilot-review
generatedBy: Claude Opus 5.5 (v1 from prompts/01-generation-prompt.md, revised per audit.md)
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
- Connect to the module so far (3 min). Week 3's harness becomes an agent's standing instructions. Week 4's questions (whose computer, whose terms) now apply to the agent's own cloud computer, which holds your connected accounts. All three products discussed today launched between August and November 2026; descriptions are as of this edition and come from the companies' announcements, with press coverage noted where used.

### Block 2. Conceptual Framing: Anatomy of an Always-On Agent (15 minutes)

**Objective:** Identify the parts of an always-on agent and compare how three products govern what agents may do alone.

**Part A. Anatomy (5 min)**

- **Its own computer:** the agent works in a separate cloud machine with a browser, not on your laptop.
- **Connections:** access to your apps (email, calendar, documents) through connectors or by signing in as you would.
- **Memory:** it keeps goals, preferences and context between sessions.
- **Triggers:** it starts work on a schedule, on an event (a new email), or on its own initiative.
- **Permission model:** the rules for what it may do without asking.

**Part B. Three products, as of November 2026 (6 min)**

Launches: Grok Bot beta August 11, 2026 (1.0 on November 11); Muse September 8, 2026; Dots September 29, 2026. Walk the "Permission model" row aloud; let students read the rest.

| Dimension | Meta Muse | OpenAI Dots | xAI Grok Bot |
|---|---|---|---|
| Where it works | A dedicated secure virtual machine per user | Each dot has its own cloud computer and browser; can connect to your own computer if you allow it | Each bot has its own cloud computer and works inside apps the way a person does |
| How you task it | Messages in the Muse app or WhatsApp | Goals set in ChatGPT, Slack or Teams; reaches 4,000+ apps through plugins | Message a named bot like a colleague; teams of bots share work |
| Permission model | A separate "Sentinel" agent, isolated at the system level, reviews actions before they reach the internet; credentials are stored where the agent cannot read them; purchases use one-time card numbers | You choose which apps a dot can access; built-in rules decide when it acts and when it asks; background research uses read-only tools; some actions, such as changing a password, always stay with you | Bots respect each person's permissions and ask before sensitive actions; reported to learn a task by watching a person do it once |
| Audience at launch | US adults, personal tasks | Paid ChatGPT plans, work and personal tasks | Paid plans and enterprise teams, mostly non-engineers |

**Part C. Permission models and the old meaning of "agent" (4 min)**

- Four kinds of action carry different risk: **read**, **write** (change a file or record), **send** (speak to others as you) and **spend**.
- Two governance designs appear in today's products: **mandatory approval** for listed actions, and an **independent gate**, a separate system that approves or blocks actions (Muse's Sentinel). A gate decides whether an action happens; it does not revise the work. Next week's critics are different: they revise the work itself.
- Law has used the word "agent" for centuries: someone who acts for a principal with granted authority. Third parties may reasonably rely on an agent's **apparent authority**, which is why a principal can be bound by what an agent appeared to promise. Ask: does that concept transfer to software agents?
- Meta acknowledges that prompt injection, where content an agent reads tries to instruct it, is unsolved. Note it here; Week 9 returns to it.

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

- **Case 1. The voice problem.** "Routine replies" let the agent speak for the editors and make a commitment they had not made. The authors reasonably took the message as the magazine's: apparent authority. The permission was defined by category (a reply) rather than consequence (a promise). Listen for "send" being granted when only "read" and "write" were needed.
- **Case 2. Thresholds by action, not total.** Each purchase was under $200; together they were $740, over budget. The per-action rule could not see the aggregate. Hold the second order for the bridge.
- **Case 3. Narrow permissions, plus a human.** Read-only access and a private output kept every mistake recoverable. The ban on contacting officials also protects journalistic norms: a reporter decides whom to contact and verifies what they say. The schedule created a coverage gap, which her own check caught.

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

**Exit ticket: Delegation Draft (7 min).** Pick one recurring task in your life or studies you might hand to an always-on agent. Write three lines:

1. **Permissions:** Which of read, write, send and spend would you grant, and on which accounts?
2. **Approval rule:** What must it ask you about first, including any total it may not exceed?
3. **Your check:** When and how will you review its work, and what would its schedule miss?

**Bridge to Week 6 (3 min).** Return to Case 2. When the archive's confirmation arrived, the agent noticed its own mistake and corrected it by placing a second order. The correction followed the rules and doubled the cost of the error. Ask: when should an agent fix its own work, and who checks the fix? Next week looks inside an agent's loop: how it plans, uses tools, critiques its own output and revises, and where that loop helps or makes things worse.

**Closing bridge question:** When should an agent fix its own work, and who checks the fix?

## Sources

- Meta. "Introducing Muse: The World's First Personal AI Agent Built for Everyone." September 2026. https://about.fb.com/newsroom/2026/09/introducing-muse-personal-ai-agent/ (accessed 2026-11-16). Sentinel, secure VM and payment details also reported by Tom's Guide and VKTR, September 8, 2026.
- OpenAI. "Introducing dots." September 29, 2026. https://openai.com/index/introducing-dots/ (accessed 2026-11-16). App permissions and approval rules; other details per The Next Web and DataCamp coverage, September 29, 2026.
- xAI. "Introducing Grok Bot." August 11, 2026. https://x.ai/news/introducing-grok-bot and "Introducing Grok Bot 1.0." November 11, 2026. https://x.ai/news/grok-bot-1-0 (accessed 2026-11-16). "Learns by watching" as reported in third-party explainers (MindStudio, 2026); re-check before teaching.
- Associated Press reporting (via Let's Data Science, September 2026) for Muse availability to US adults 18 and older; Meta's statement that prompt injection remains unsolved as reported by The Rundown AI.
