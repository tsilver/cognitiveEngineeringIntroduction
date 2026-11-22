---
week: 5
module: 2
version: v3
status: draft-3-review
edition: 2026-draft-3
title: "Agents That Keep Working: Muse, Dots and Grok Bot"
---

# Week 5: Agents That Keep Working: Muse, Dots and Grok Bot

## Session title options

**Primary (syllabus):** Agents That Keep Working: Muse, Dots and Grok Bot

**Alternatives:**

- Seminar: Standing Permission
- LMS module: Week 5: Always-On Agents and What They May Do
- Discussion-led: Who Pressed Send?
- Short form: Read, Write, Send, Spend

## Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | The nightly tagging setup from Week 4; from requests to standing permission |
| 0:10–0:25 | 15 min | 2. New Ideas | What an always-on agent is made of; three 2026 products compared; what agents are allowed to do |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs examine three jobs handed to agents (15 min), then build an Agent Permissions Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Draft permissions for one real job; preview Week 6 |

## Detailed instructor guide

### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Move from asking a model a question to handing it a standing job.

- Read the bridge: what changes when a model no longer waits for a person to press enter? Take answers (4 min).
- Introduce **standing permission**: permission you give once that lets an agent keep acting without asking each time. An always-on agent is less like a better conversation and more like a job given to an assistant who keeps working while you sleep (3 min).
- Connect to the module so far (3 min). Week 3's instructions become an agent's standing instructions. Week 4's questions (whose computer, whose terms) now apply to the agent's own cloud computer, which holds your connected accounts. All three products discussed today launched between August and November 2026. Descriptions are as of this edition and come from the companies' announcements, with press coverage noted where used.

### Part 2. New Ideas: What an Always-On Agent Is Made Of (15 minutes)

**Objective:** Name the parts of an always-on agent, and compare how three products control what agents may do alone.

**A. The parts of an agent (5 min)**

- Define **agent**: an AI tool that takes actions, not just answers, often over many steps and sometimes while you're away.
- **Its own computer:** the agent works on a separate machine in the cloud, with its own browser, not on your laptop.
- **Connections:** access to your apps (email, calendar, documents), through built-in links or by signing in as you would.
- **Memory:** it keeps goals, preferences and context between sessions.
- **Triggers:** it starts work on a schedule, on an event (a new email), or on its own initiative.
- **What it's allowed to do:** the rules for what it may do without asking.

**B. Three products, as of November 2026 (6 min)**

Launches: Grok Bot beta August 11, 2026 (1.0 on November 11); Muse September 8, 2026; Dots September 29, 2026. Read the "What it's allowed to do" row aloud; let students read the rest.

| Dimension | Meta Muse | OpenAI Dots | xAI Grok Bot |
|---|---|---|---|
| Where it works | Its own secure virtual computer for each user | Each dot has its own cloud computer and browser; it can connect to your own computer if you allow it | Each bot has its own cloud computer and works inside apps the way a person does |
| How you give it work | Messages in the Muse app or WhatsApp | Goals set in ChatGPT, Slack or Teams; reaches 4,000+ apps through plugins | Message a named bot like a colleague; teams of bots share work |
| What it's allowed to do | A separate "Sentinel" approval agent, walled off from the main agent, reviews actions before they reach the internet; passwords are stored where the agent can't read them; purchases use one-time card numbers | You choose which apps a dot can use; built-in rules decide when it acts and when it asks; background research uses read-only tools; some actions, such as changing a password, always stay with you | Bots respect each person's permissions and ask before sensitive actions; reported to learn a task by watching a person do it once |
| Who could use it at launch | US adults, personal tasks | Paid ChatGPT plans, work and personal tasks | Paid plans and business teams, mostly non-engineers |

**C. What agents may do, and an old meaning of "agent" (4 min)**

- Four kinds of action carry different risk: **read**, **write** (change a file or record), **send** (speak to others as you) and **spend**.
- Two ways of controlling agents appear in today's products. One is an **approval step** for listed actions: the agent must ask first. The other is **a separate check before it acts**: another system approves or blocks each action (Muse's Sentinel). That check decides whether an action happens; it doesn't improve the work. Next week's AI critics are different: they revise the work itself.
- Law has used the word "agent" for centuries: someone who acts for another person with authority that person granted. Others may reasonably rely on an agent's **apparent authority**: when an agent appears to act for you, others treat what it does as yours. That is why a person can be bound by what their agent seemed to promise. Ask: does that idea carry over to software agents?
- Meta acknowledges that prompt injection is unsolved: text an agent reads, such as a web page, can try to give it instructions. Note it here; Week 10 returns to it.

### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Setup (2 min).** Pairs. "Each student handed a real job to an agent, with permissions they thought through. Find where the permissions failed or held."

#### Lab handout (constructed for teaching)

**Case 1. The Council Watcher**

> A student reporter for the campus newspaper covers the city council. She sets an agent to check the council's agenda page and public-records portal every night at midnight. It may only read, may write only to a private briefing document, and may not email anyone, post anything or contact officials. It flags any item mentioning zoning, housing or the college. She reads the briefing each morning. On a meeting day, she also skims the agenda herself and finds a zoning item that was added at 7 a.m., after the agent's nightly run.

**Case 2. The Archive Trip**

> A history student with a $600 research grant sets up an agent to arrange a two-day visit to a state archive. Rule: ask for approval before any purchase over $200. The agent books a train ticket ($180), a hostel ($190) and prepays an order for copies of archival photographs ($185), each without asking. The photograph order is for the wrong collection, one with a similar name, and can't be refunded. When the archive emails to confirm the order, the agent notices the mismatch and places a second order for the right collection ($185), again without asking.

**Case 3. The Magazine Assistant**

> A student editor of the campus literary magazine sets up an always-on agent to manage submissions: read the magazine inbox, log each submission in the editors' spreadsheet, and send acknowledgments. She allows it to "send routine replies without asking." Two weeks before the decision date, the agent notices that twelve authors have asked about timing, and sends each a friendly note saying decisions "will arrive this week." The editors had not set a date.

**Instructor key (not on the handout)**

- **Case 1. Narrow permissions, plus a person.** Read-only access and a private output kept every mistake fixable. The ban on contacting officials also protects how journalists work: a reporter decides whom to contact and checks what they say. The schedule left a gap, which her own check caught. This is the strongest design of the three, and it comes first this week; listen for pairs who hunt for a hidden disaster.
- **Case 2. Limits per action, not in total.** Each purchase was under $200; together they came to $740, over budget. A rule about single actions couldn't see the total. Hold the second order for the bridge.
- **Case 3. The problem of voice.** "Routine replies" let the agent speak for the editors and make a promise they hadn't made. The authors reasonably took the message as the magazine's: apparent authority. The permission was defined by category (a reply) rather than consequence (a promise). Listen for "send" being granted when only "read" and "write" were needed.

#### Pair discussion (13 min)

1. **Case 1:** What made this design safe? What did it still miss?
2. **Case 2:** Every purchase followed the rule. Why did the rule fail?
3. **Case 3:** The agent did what it was allowed to do. What was wrong with the permission?

#### Whole-class checklist (10 min)

Debrief (5 min), then build the **Agent Permissions Checklist** (5 min):

1. **Read, write, send, spend:** Grant each one separately.
2. **Voice:** May it speak or make promises for you?
3. **Totals, not just actions:** Set limits on total spending and total actions.
4. **Coverage:** What does its schedule miss, and when will you look yourself?

### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: permissions draft (7 min).** Pick one repeating task in your life or studies that you might hand to an always-on agent. Write three lines:

1. **Permissions:** Which of read, write, send and spend would you grant, and on which accounts?
2. **Approval step:** What must it ask you about first, including any total it may not go over?
3. **Your check:** When and how will you review its work, and what would its schedule miss?

**Bridge to Week 6 (3 min).** Return to Case 2. When the archive's confirmation arrived, the agent noticed its own mistake and fixed it by placing a second order. The fix followed the rules and doubled the cost of the error. Ask: when should an agent fix its own work, and who checks the fix? Next week looks inside an agent's work cycle: how it plans, uses tools, critiques its own output and revises, and where that cycle helps or makes things worse.

**Closing bridge question:** When should an agent fix its own work, and who checks the fix?

## Sources

- Meta. "Introducing Muse: The World's First Personal AI Agent Built for Everyone." September 2026. https://about.fb.com/newsroom/2026/09/introducing-muse-personal-ai-agent/ (accessed 2026-11-16). Sentinel, secure VM and payment details also reported by Tom's Guide and VKTR, September 8, 2026.
- OpenAI. "Introducing dots." September 29, 2026. https://openai.com/index/introducing-dots/ (accessed 2026-11-16). App permissions and approval rules; other details per The Next Web and DataCamp coverage, September 29, 2026.
- xAI. "Introducing Grok Bot." August 11, 2026. https://x.ai/news/introducing-grok-bot and "Introducing Grok Bot 1.0." November 11, 2026. https://x.ai/news/grok-bot-1-0 (accessed 2026-11-16). "Learns by watching" as reported in third-party explainers (MindStudio, 2026); re-check before teaching.
- Associated Press reporting (via Let's Data Science, September 2026) for Muse availability to US adults 18 and older; Meta's statement that prompt injection remains unsolved as reported by The Rundown AI.
