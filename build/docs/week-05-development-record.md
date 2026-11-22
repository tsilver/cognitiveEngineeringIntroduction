# Week 5 Development Record

Full record of how the current Week 5 lesson was produced: every filled prompt (generation, audit and, from edition 2026-draft-3, the plain-language rewrite), the research notes, the audit findings and the latest draft before its audit. The final lesson is in the Week 05 Lesson Plan document.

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


## Prompt: 03-d3-rewrite-prompt


You are revising one week of the 60-minute university lesson plan for "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts" for the Wilmington College Honors 15-week edition (2026-draft-3).

#### Source
- The current Instructor Guide for this week: content/weeks/week-05/lesson.md (edition 2026-draft-2, v2).
- The course word list, approved by the instructor: content/lexicon/lexicon.json.
- The Draft 3 syllabus: content/syllabus.md.

#### What to change
1. Rewrite all student-facing text in plain language: slides, handouts, cases, discussion questions, checklist and exit ticket. Follow the word list: use the plain wording for every "replace" term; define each "keep" term in plain words the first time it appears in the course, and gloss it if it appears before the week that teaches it.
2. Follow the writing rules in the word list: one idea per sentence, about 25 words or fewer; no stacks of three or more nouns; verbs over nouns made from verbs.
3. Instructor-only notes may keep a technical term once, in brackets, so the instructor can connect to the literature.
4. Renumber every week reference for the 15-week schedule: Weeks 1-8 keep their numbers; Draft 2 Weeks 9, 10, 11 and 12 become Weeks 10, 11, 12 and 13; Week 9 (Run Your Evaluation) and Weeks 14-15 (Oral Defenses) are new.
5. Use the plain block names: 1. Recap and Today's Question; 2. New Ideas; 3. Lab: Try It, Then Build a Checklist; 4. Exit Ticket and Next Week.

#### What to keep
- The four-block 60-minute structure and its timings, the three lab cases and their instructor key, the 3 pair-discussion questions, the 4-point checklist, the exit ticket and the closing bridge question.
- Every fact, source and citation. Do not add new factual claims; if a sentence cannot be simplified without changing its meaning, keep the meaning.
- Labels marking constructed artifacts as constructed for teaching.
- The liberal arts depth: cross-disciplinary connections stay, in plain words.

#### This week
- **Week 5 (Draft 3): Agents That Keep Working: Muse, Dots and Grok Bot**
- **Syllabus entry:** **Week 5. Agents That Keep Working: Muse, Dots and Grok Bot.** The move from single questions to agents that keep working in the background. Goals: compare three 2026 products, as of the course date: Meta's Muse (a consumer agent that runs on its own secure cloud computer, with a separate approval agent that reviews actions before they reach the internet), OpenAI's Dots (always-on agents inside ChatGPT that work across thousands of connected apps) and xAI's Grok Bot (named "teammate" agents, each with its own cloud computer, that can learn a task by watching a person do it once); decide when an agent may act alone and when a person must approve.
- **Incoming bridge (from the previous week):** What changes when a model no longer waits for a person to press enter?
- **Week-specific changes:** Week 5 teaches agent and apparent authority, and introduces standing permission. Replace 'agentic', 'permission model', 'mandatory approval', 'independent gate' and 'standing delegation'. Keep the product descriptions (Muse, Dots, Grok Bot) and their sources as they are. Title 'Agents That Keep Working: Muse, Dots and Grok Bot'. Bridge from Week 4 now builds on Case 2 (Latin tagging).

Output the complete revised Instructor Guide.


## Prompt: 04-d3-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.

[ADDED 2026-draft-3] Also check the draft against the approved course word list (content/lexicon/lexicon.json, checked by scripts/lint_lexicon.py): no replaced terms in student-facing text, kept terms defined at first use, and every week reference renumbered for the 15-week schedule.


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


## Audit findings (Draft 3 plain-language rewrite)


## Week 5 audit (Draft 3)

1. **Obvious lab examples.** In Draft 2 the strongest design, the Council Watcher, was again Case 3. **Fix, made in the draft:** it is now Case 1, with an instructor note to listen for pairs who hunt for a hidden disaster in the safe case. The Magazine Assistant moves to Case 3. The Archive Trip stays Case 2, so the bridge to Week 6 is unchanged.
2. **Renumbering.** Prompt injection now points forward to Week 10, not Week 9. Checked against the Draft 3 schedule.
3. **Definitions.** "Agent" is defined in Part 2A with the word-list definition. "Apparent authority" (kept at the instructor's approval) now has the plain definition from the word list, together with its legal history. "Standing permission" replaces "standing delegation" and is defined in Part 1.
4. **Plain language.** "Permission model", "mandatory approval" and "independent gate" became "what it's allowed to do", "approval step" and "a separate check before it acts". Muse's Sentinel is described as a "separate approval agent", the product's own framing. "VM" became "virtual computer". Checklist renamed "Agent Permissions Checklist".
5. **Facts and currency.** Product descriptions, launch dates and sources are unchanged from Draft 2. The note to re-check Grok Bot's "learns by watching" claim before teaching stays.
6. **Pacing.** Part 2A gained one definition (agent). It replaces time Draft 2 spent explaining "permission model", so the total is unchanged.


## First draft (v3)


## Week 5: Agents That Keep Working: Muse, Dots and Grok Bot

### Session title options

**Primary (syllabus):** Agents That Keep Working: Muse, Dots and Grok Bot

**Alternatives:**

- Seminar: Standing Permission
- LMS module: Week 5: Always-On Agents and What They May Do
- Discussion-led: Who Pressed Send?
- Short form: Read, Write, Send, Spend

### Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | The nightly tagging setup from Week 4; from requests to standing permission |
| 0:10–0:25 | 15 min | 2. New Ideas | What an always-on agent is made of; three 2026 products compared; what agents are allowed to do |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs examine three jobs handed to agents (15 min), then build an Agent Permissions Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Draft permissions for one real job; preview Week 6 |

### Detailed instructor guide

#### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Move from asking a model a question to handing it a standing job.

- Read the bridge: what changes when a model no longer waits for a person to press enter? Take answers (4 min).
- Introduce **standing permission**: permission you give once that lets an agent keep acting without asking each time. An always-on agent is less like a better conversation and more like a job given to an assistant who keeps working while you sleep (3 min).
- Connect to the module so far (3 min). Week 3's instructions become an agent's standing instructions. Week 4's questions (whose computer, whose terms) now apply to the agent's own cloud computer, which holds your connected accounts. All three products discussed today launched between August and November 2026. Descriptions are as of this edition and come from the companies' announcements, with press coverage noted where used.

#### Part 2. New Ideas: What an Always-On Agent Is Made Of (15 minutes)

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

#### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Setup (2 min).** Pairs. "Each student handed a real job to an agent, with permissions they thought through. Find where the permissions failed or held."

##### Lab handout (constructed for teaching)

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

##### Pair discussion (13 min)

1. **Case 1:** What made this design safe? What did it still miss?
2. **Case 2:** Every purchase followed the rule. Why did the rule fail?
3. **Case 3:** The agent did what it was allowed to do. What was wrong with the permission?

##### Whole-class checklist (10 min)

Debrief (5 min), then build the **Agent Permissions Checklist** (5 min):

1. **Read, write, send, spend:** Grant each one separately.
2. **Voice:** May it speak or make promises for you?
3. **Totals, not just actions:** Set limits on total spending and total actions.
4. **Coverage:** What does its schedule miss, and when will you look yourself?

#### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: permissions draft (7 min).** Pick one repeating task in your life or studies that you might hand to an always-on agent. Write three lines:

1. **Permissions:** Which of read, write, send and spend would you grant, and on which accounts?
2. **Approval step:** What must it ask you about first, including any total it may not go over?
3. **Your check:** When and how will you review its work, and what would its schedule miss?

**Bridge to Week 6 (3 min).** Return to Case 2. When the archive's confirmation arrived, the agent noticed its own mistake and fixed it by placing a second order. The fix followed the rules and doubled the cost of the error. Ask: when should an agent fix its own work, and who checks the fix? Next week looks inside an agent's work cycle: how it plans, uses tools, critiques its own output and revises, and where that cycle helps or makes things worse.

**Closing bridge question:** When should an agent fix its own work, and who checks the fix?

### Sources

- Meta. "Introducing Muse: The World's First Personal AI Agent Built for Everyone." September 2026. https://about.fb.com/newsroom/2026/09/introducing-muse-personal-ai-agent/ (accessed 2026-11-16). Sentinel, secure VM and payment details also reported by Tom's Guide and VKTR, September 8, 2026.
- OpenAI. "Introducing dots." September 29, 2026. https://openai.com/index/introducing-dots/ (accessed 2026-11-16). App permissions and approval rules; other details per The Next Web and DataCamp coverage, September 29, 2026.
- xAI. "Introducing Grok Bot." August 11, 2026. https://x.ai/news/introducing-grok-bot and "Introducing Grok Bot 1.0." November 11, 2026. https://x.ai/news/grok-bot-1-0 (accessed 2026-11-16). "Learns by watching" as reported in third-party explainers (MindStudio, 2026); re-check before teaching.
- Associated Press reporting (via Let's Data Science, September 2026) for Muse availability to US adults 18 and older; Meta's statement that prompt injection remains unsolved as reported by The Rundown AI.


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 11 findings, including primary sources for all three products, corrected Grok Bot description, permission details, a Week 6 boundary clarification, agency-law framing and a developed bridge.
- **v3**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Draft 3 plain-language rewrite for the 15-week Honors edition.
  - All student-facing text rewritten in plain language against the approved word list (0 replaced terms; reading level grade 7.9).
  - Title: 'Agents That Keep Working: Muse, Dots and Grok Bot'. Defines agent, standing permission and apparent authority.
  - 'Permission model', 'mandatory approval', 'independent gate' and 'standing delegation' replaced.
  - Lab cases reordered: the strongest design (Council Watcher) is now Case 1; Magazine Assistant is Case 3.
  - Checklist renamed 'Agent Permissions Checklist'. Forward reference to prompt injection now Week 10.
