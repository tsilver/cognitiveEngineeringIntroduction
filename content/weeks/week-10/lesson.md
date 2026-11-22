---
week: 10
module: 4
version: v2
status: pilot-review
generatedBy: Claude Opus 5.5 (v1 from prompts/01-generation-prompt.md, revised per audit.md)
date: 2026-11-16
---

# Week 10: Governance, Agent Identity & Societal Implications

## Session title options

**Primary (syllabus):** Governance, Agent Identity & Societal Implications

**Alternatives:**

- Seminar: Who Is Behind the Agent?
- LMS module: Week 10: Agent Identity, Consent and Work
- Discussion-led: Verified, Authorized, Accountable
- Short form: Identity Is Not Permission

## Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | The grant report sent in the director's name; close Module 4 |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | Agent identity and proof of human; consent and data; labor effects and the Jevons paradox |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three governance cases (15 min), then an Agent Accountability Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | Accountability map for one delegation; preview Week 11 |

## Detailed instructor guide

### Block 1. Continuity, Framing & Norms (10 minutes)

**Objective:** Move from auditing failures to asking who answers for them, and close Module 4.

- Read the bridge: who is responsible when an agent acts in someone's name, and how would anyone know it was an agent? Take answers (4 min).
- Recall Week 5's principal and agent: the law has long held principals responsible for agents acting within their authority (3 min).
- Close Module 4: last week we audited failures; this week asks who answers for them and what agents do to work and consent (3 min).

### Block 2. Conceptual Framing: Identity, Consent and Work (15 minutes)

**Objective:** Separate the questions of identity, human backing, authorization and liability; connect agents to consent; and examine evidence on work.

**Part A. Three questions about an agent online, and a fourth (6 min)**

| Question | What answers it | Example in 2026 | What it does not answer |
|---|---|---|---|
| Which software is this? | Signed requests that prove an agent's identity | Web Bot Auth, an IETF draft standard built on HTTP Message Signatures (RFC 9421), authored by engineers at Cloudflare and Google, with signatures checked by networks such as Cloudflare and Akamai | Whether it should be doing this |
| Is a real person behind it? | Proof of human linked to an agent | World's AgentKit, launched in beta on March 17, 2026, which lets a person delegate an iris-verified World ID to an agent | Whether that person made this decision |
| What may it do? | Permissions and payment authorization | Agentic commerce programs from the card networks; Week 5's permission models | Who is liable when it goes wrong |

- **Critics and alternatives.** World's iris-based ID has faced regulatory scrutiny and privacy concerns as it has expanded. Identity practitioners argue that agents need accountable delegation, matched to the context, more than a universal proof of humanity: a ticket sale, a bank and a forum need different assurances.
- **The fourth question: who is liable?** It is unsettled. Positions students will meet: the principal is responsible for an agent acting within its authority (agency law, Week 5); developers and platforms share responsibility, as with other products; responsibility follows whoever set the permissions. Present these as positions, not answers.

**Part B. Consent and data (4 min)**

- Agents read and collect at scale. Whether the people whose words or records are collected consented to that use, especially for training models, is unsettled.
- Week 4's research-ethics idea applies: consent attaches to a specific use.

**Part C. Work: efficiency and total demand (5 min)**

- **Labor effects.** Using payroll data, Brynjolfsson, Chandar and Chen found that early-career workers (ages 22–25) in the most AI-exposed occupations experienced a relative employment decline after generative AI spread: 13 percent in the August 2025 version of their working paper, revised to 16 percent in November 2025. Employment for experienced workers in the same occupations held steady; adjustment came through employment rather than wages; and declines concentrated where AI automates work rather than augments it. Note the revision: working papers change, and a careful reader cites the version.
- **The Jevons paradox.** In *The Coal Question* (1865), William Stanley Jevons argued that more efficient use of coal would increase, not reduce, total coal consumption. Economists call the general pattern a rebound effect; Jevons's case is the extreme one, where the rebound exceeds the saving. Week 7 showed it in energy: energy per prompt fell while total demand rose. Applied to cognitive work: cheaper drafting can increase how much drafting is demanded.

### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Objective:** Distinguish what verification, permission and efficiency establish from what they leave open, and build a checklist for accountability.

**Setup (2 min).** Pairs. "Each case involves a verified, permitted or efficient system. Decide who is accountable for what."

#### Lab handout (constructed for teaching)

**Case 1. The Group Tickets**

> A theater studies student organizes a class trip to a popular play. The box office sells one ticket per verified human to stop scalping and accepts agents that carry proof of human. Eleven classmates each link their verified identity to her agent, which buys twelve tickets in four seconds when sales open. Every check passes.

**Case 2. The Verified Collector**

> A digital humanities project's agent signs its requests as a verified agent. A small county historical society's website allows verified agents, and its terms permit "research use" of the digitized newsletters. The project, an academic study of rural community life, has its agent download all 40,000 pages over one night; the volunteer-run site is slow the next day. The newsletters include decades of obituaries naming surviving relatives and their towns. The team plans to fine-tune a model on the collection and release it to other researchers.

**Case 3. The Housing Office**

> A sociology student interning at a city housing office studies the effect of AI drafting. Time to write an inspection report fell from 90 to 20 minutes. The supervisor then required reports for every inspection, not only violations, and added two new report types. Total report-writing hours rose. That year the office did not fill an entry-level writer position. The student's memo measures time per report and total hours, interviews staff, and notes that the city cut the department's budget the same year.

**Instructor key (not on the handout)**

- **Case 1. Twelve humans, one decision.** Every proof was genuine, and arguably the policy's purpose (one ticket per person who wants to attend) was honored. But the check verified twelve humans behind one agent, not twelve decisions. Ask whether that matters for a class trip and whether it would matter for a scalper with twelve willing friends. Listen for students who distinguish human backing from human deciding.
- **Case 2. Verified, permitted, and still unresolved.** Identity was verified and research use was permitted. Whether "research use" covers training and releasing a model is contestable, and the people named in the obituaries were never asked anything. The overnight download also imposed a cost on a small volunteer organization (Week 7's proportionality). Connect to Week 4: consent attaches to a specific use.
- **Case 3. Jevons in an office, and a careful memo.** Cheaper reports led to more reports and more total hours, the rebound pattern. The unfilled entry-level position fits the Stanford finding, but the budget cut is a confound; her memo is right to name it rather than claim a cause. This is the case where the student's analysis is the well-engineered artifact.

#### Pair discussion (13 min)

1. **Case 1:** Every check passed. Was the box office's goal met?
2. **Case 2:** What did verification establish, and what did it not?
3. **Case 3:** What did the efficiency gain cause, and what can the student conclude about the unfilled position?

#### Whole-class synthesis: Agent Accountability Checklist (10 min)

Debrief each case for about a minute and a half (5 min), then build the checklist (5 min):

1. **Identity is not permission:** Knowing which agent this is does not settle whether it should be doing this, at this scale.
2. **A human behind it is not a human deciding:** Ask whether each delegated action traces back to a person's actual decision.
3. **Consent travels with data:** Permission for one use, such as reading for research, does not automatically extend to another, such as training and release.
4. **Count total effects:** Efficiency per task can raise total demand, and the costs of change may fall on people entering the field.

### Block 4. Exit Ticket & Week 11 Bridge (10 minutes)

**Exit ticket: Accountability Map (7 min).** For one task you would hand to an agent, write three lines:

1. **Delegation:** What exactly would it do, and in whose name?
2. **Accountable party:** If it went wrong, who should answer, and would the people affected know an agent was involved?
3. **Affected others:** Whose data, time or work does it touch, and were they asked?

**Bridge to Week 11 (3 min).** Return to Case 3. Impressed by her memo, the supervisor asks the intern to design the office's AI-assisted reporting workflow for next year. Ask: where would you put the human checkpoints, what would run locally or in the cloud, and how would you audit it? Module 5 begins next week with exactly that task: designing a deliberate workflow of your own, using every checklist from the term.

**Closing bridge question:** If you had to design the workflow, where would the human checkpoints go?

## Sources

- Brynjolfsson, E., Chandar, B., and Chen, R. "Canaries in the Coal Mine? Six Facts about the Recent Employment Effects of Artificial Intelligence." Stanford Digital Economy Lab working paper, August 2025; updated November 2025. https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/ (accessed 2026-11-16).
- Jevons, W. S. *The Coal Question*. London: Macmillan, 1865.
- TechCrunch. "World launches tool to verify humans behind AI shopping agents." March 17, 2026. https://techcrunch.com/2026/03/17/world-launches-tool-to-verify-humans-behind-ai-shopping-agents/ (accessed 2026-11-16).
- WorkOS. "Web Bot Auth: How to identify AI agents and set policy for them." October 19, 2026 (draft-ietf-webbotauth-httpsig-protocol, authors at Cloudflare and Google). https://workos.com/blog/web-bot-auth-identify-ai-agents (accessed 2026-11-16).
- Dock Labs. "Inside World ID: How 'Proof of Human' Works." February 23, 2026 (accountable delegation and context-matched credentials). https://www.dock.io/post/inside-world-id-how-proof-of-human-works-video-and-takeaways (accessed 2026-11-16).
