# Week 10 Development Record

Full record of how the current Week 10 lesson was produced: the filled generation and audit prompts, the research notes, the audit findings and the first draft. The final lesson is in the Week 10 Lesson Plan document.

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
- **Incoming Bridge from Last Week:** Who is responsible when an agent acts in someone's name, and how would anyone know it was an agent?
- **Prior Checklists Established:** Week 1: Computation vs. Human Judgment: Accountability; Productive Friction; Conflict vs. Structure; Negative Constraints | Week 2: Context Economy: Relevance over Volume; Position; The Probable vs. the Particular; Deliberation Matched to the Task | Week 3: Harness Design: Separate rules from material; Examples illustrate, not define; Every schema needs an exit; Evidence before verdict | Week 4: Deployment Fit: Data first; Host, not license; Capability where it matters; Inheritance | Week 5: Delegation Boundaries: Read, write, send, spend; Voice; Totals, not just actions; Coverage | Week 6: Feedback Loop Design: External grounding; Proxy watch; Stop rules; Change log | Week 7: Compute Proportionality: Smallest adequate tool; Count the multiplier; Trigger on change, not on the clock; Estimate and disclose | Week 8: Strategy Claims: Primary documents first; Vantage points; Translation; Indicators | Week 9: Trace Audit & Containment: Find the first divergence; Provenance travels with claims; Content is data, not instructions; Check across the whole run
- **Case Topics Already Used (Do Not Repeat):** Sophocles, Antigone; Causes of the 1848 revolutions; Definitions of liberty in primary sources; Factory-closure oral-history interviews; 1810s Quaker merchant letter (constructed); Hume, Enquiry, Section IV Part II; Peer essay feedback with a rubric (education, writing); Framing in legislative floor speeches on a farm bill (political science); Provenance of a 19th-century painting with a 1938-1946 gap (art history); Code-switched community interview transcripts under a review-board protocol (anthropology); Town newspapers and donated family letters naming living descendants (local history, archives); Morphological tagging of medieval Latin charters (classics); Campus literary magazine submissions (creative writing, editing); Thesis research trip to a state archive with grant budget (history); City council agenda monitoring for the campus newspaper (journalism, civic life); Translating Montaigne's Essais (French literature, translation studies); Annotated bibliography on rural broadband and civic participation (sociology); 1880s wheat price tables from market reports (economic history); Index of 19th-century hymn titles (religious studies); Always-on monitoring of state water-policy news (political science); 1930s Soil Conservation Service field reports (environmental history); Campus op-ed on US and Chinese AI strategy (journalism, international relations); Word-frequency analysis of a translated Chinese policy document (translation, political science); Debate preparation on measures of technological leadership (rhetoric, economics); Annual report of a community history nonprofit (public history); Disputed origin of a town's name from genealogy sources (local history); Metadata for 400 folk song recordings (ethnomusicology)

#### Target Session Specification
- **Week & Title:** Week 10: Governance, Agent Identity & Societal Implications
- **Syllabus Focus:** Data sovereignty, training consent, labor disruption, and agent verification.
- **Session Goals:** (1) Analyze identity verification challenges for autonomous agents (proof of human, agent attribution on the open web). (2) Evaluate the macroeconomic impact of agentic automation across knowledge sectors, examining the Jevons paradox in cognitive work.

- **Prerequisite boundary:** Do not require students to design their capstone workflow (Week 11).

Generate the complete Session Title Options, 4-Row Overview Table, and Detailed Instructor Guide.


## Prompt: 02-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.


## Research notes


## Week 10 research notes

### Agent identity
- Web Bot Auth: draft-ietf-webbotauth-httpsig-protocol (IETF webbotauth WG), authors Thibault Meunier (Cloudflare) and Sandor Major (Google), revised Sept 1, 2026; built on RFC 9421 HTTP Message Signatures; Cloudflare "signed agents" category; supported by Akamai; Google began using it in June 2026 (CHEQ, secondary). Identity, not intent ("answers identity, never worth" — ContextBolt).
- World AgentKit: beta launched March 17, 2026 (TechCrunch, Decrypt); integrates World ID with x402 (Coinbase/Cloudflare protocol); delegating a World ID to an agent; strongest World ID from Orb iris scan. Semafor (Oct 23, 2026): new tools linking proof of humanity to agents for agentic commerce. Ars Technica summary: ~18 million iris scans in 160 countries; regulatory scrutiny and privacy concerns.
- Dock Labs (Feb 2026): agents need accountable delegation more than proof of human; match credential to context.
- Agentic commerce: Visa, Mastercard and American Express programs (Mastercard developer docs); OpenAI and Stripe Agentic Commerce Protocol (2025); Google and Shopify Universal Commerce Protocol (AAIF).

### Labor
- Brynjolfsson, Chandar, Chen, "Canaries in the Coal Mine?" (Stanford Digital Economy Lab): ADP payroll data; early-career (22-25) workers in most AI-exposed occupations: 13% relative employment decline (Aug 2025 version), 16% (Nov 2025 update); experienced workers stable; adjustment via employment, not compensation; concentrated where AI automates rather than augments.

### Jevons
- Jevons, The Coal Question (1865); rebound effect in energy economics.


## Audit findings


## Week 10 stress-test audit of draft v1

### Sourcing and accuracy

1. **No Sources section, and the labor finding lacks its numbers and history.** The Stanford working paper reported a 13 percent relative decline in its August 2025 version and 16 percent in its November 2025 update, with adjustment through employment rather than wages and declines concentrated where AI automates rather than augments work. The revision is itself instructive: working papers change. **Fix:** give both figures, the augmentation distinction, and full sources for World AgentKit, Web Bot Auth and Jevons.

### Balance

2. **Proof of human is presented without its critics.** World's iris-based ID has faced regulatory scrutiny and privacy concerns, and identity practitioners argue that agents need accountable delegation, matched to context, more than a universal proof of humanity. **Fix:** add both, attributed.
3. **Liability is posed but not mapped.** **Fix:** lay out the main positions neutrally in Part A: the principal is responsible (agency law, Week 5); the developer or platform shares responsibility (product-safety reasoning); responsibility follows whoever set the permissions. Note that this is unsettled.

### Pacing realism

4. **Block 1 lacks an objective; Block 3 lacks the debrief split; the key is thin.** **Fix:** add them.

### Prerequisite leaks

5. None. Students do not design workflows until Week 11.

### Liberal arts depth

6. **Jevons is stated, not connected.** **Fix:** connect to Week 7, where energy per prompt fell while total data center demand rose, and note that economists call the general pattern a rebound effect, of which Jevons's case is the extreme.

### Overly obvious examples

7. **Case 2 is too easy to condemn.** Downloading obituaries with living relatives' addresses for model training looks plainly wrong. **Fix:** make the case harder: the society's terms permit "research use," the project is academic research, and the question is whether research use covers training a model, and what the people named in the newsletters were ever asked. Add that the site slowed for a day, a cost borne by a small volunteer organization.

### Bridge

8. **The bridge is generic.** **Fix:** extend Case 3: impressed by her memo, the supervisor asks the intern to design the office's AI-assisted reporting workflow. Where would she put the human checkpoints? That is Week 11's task.


## First draft (v1)


## Week 10: Governance, Agent Identity & Societal Implications

### Session title options

**Primary (syllabus):** Governance, Agent Identity & Societal Implications

**Alternatives:**

- Seminar: Who Is Behind the Agent?
- LMS module: Week 10: Agent Identity, Consent and Work
- Discussion-led: Verified, Authorized, Accountable
- Short form: Identity Is Not Permission

### Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | The grant report sent in the director's name; close Module 4 |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | Agent identity and proof of human; consent and data; labor effects and the Jevons paradox |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three governance cases (15 min), then an Agent Accountability Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | Accountability map for one delegation; preview Week 11 |

### Detailed instructor guide

#### Block 1. Continuity, Framing & Norms (10 minutes)

- Read the bridge: who is responsible when an agent acts in someone's name, and how would anyone know it was an agent? Take answers (4 min).
- Recall Week 5's principal and agent: the law has long held principals responsible for agents acting within their authority (3 min).
- Close Module 4: last week we audited failures; this week asks who answers for them and what agents do to work and consent (3 min).

#### Block 2. Conceptual Framing: Identity, Consent and Work (15 minutes)

**Part A. Three questions about an agent online (6 min)**

| Question | What answers it | Example in 2026 | What it does not answer |
|---|---|---|---|
| Which software is this? | Signed requests that prove an agent's identity | Web Bot Auth, an IETF draft standard used by Cloudflare and others | Whether it should be doing this |
| Is a real person behind it? | Proof of human linked to an agent | World's AgentKit, launched in beta March 2026, using iris-verified World ID | Whether that person made this decision |
| What may it do? | Permissions and payment authorization | Agentic commerce programs from the card networks; Week 5's permission models | Who is liable when it goes wrong |

**Part B. Consent and data (4 min)**

- Agents read and collect at scale. Whether the people whose words or records are collected consented to that use, especially for training models, is unsettled.
- Week 4's research-ethics idea applies: consent attaches to a specific use.

**Part C. Work: efficiency and total demand (5 min)**

- **Labor effects:** Brynjolfsson, Chandar and Chen found that early-career workers (ages 22–25) in the most AI-exposed occupations saw a relative employment decline after generative AI's spread, while experienced workers did not.
- **The Jevons paradox:** in 1865 William Stanley Jevons argued that more efficient use of coal would increase, not reduce, total coal consumption. Applied to cognitive work: cheaper drafting can increase how much drafting is demanded.

#### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Setup (2 min).** Pairs. "Each case involves a verified, permitted or efficient system. Decide who is accountable for what."

##### Lab handout (constructed for teaching)

**Case 1. The Group Tickets**

> A theater studies student organizes a class trip to a popular play. The box office sells one ticket per verified human to stop scalping and accepts agents that carry proof of human. Eleven classmates each link their verified identity to her agent, which buys twelve tickets in four seconds when sales open. Every check passes.

**Case 2. The Verified Collector**

> A digital humanities project's agent signs its requests as a verified agent. A small county historical society's website allows verified agents. The agent downloads 40,000 pages of the society's digitized newsletters, including obituaries listing living relatives' addresses. The project plans to fine-tune a model on the collection.

**Case 3. The Housing Office**

> A sociology student interning at a city housing office studies the effect of AI drafting. Time to write an inspection report fell from 90 to 20 minutes. The supervisor then required reports for every inspection, not only violations, and added two new report types. Total report-writing hours rose. That year the office did not fill an entry-level writer position. The student's memo measures time per report and total hours, interviews staff, and notes that the city cut the department's budget the same year.

**Instructor key (not on the handout)**

- **Case 1.** Proof of human verified twelve humans; one agent made one decision. The policy's purpose (fair access per person) was met in form.
- **Case 2.** Identity verified; permission, proportion and consent were not.
- **Case 3.** Jevons in an office; the budget cut is a confound for the hiring decision.

##### Pair discussion (13 min)

1. **Case 1:** Every check passed. Was the box office's goal met?
2. **Case 2:** What did verification establish, and what did it not?
3. **Case 3:** What did the efficiency gain cause, and what can the student conclude about the unfilled position?

##### Whole-class synthesis: Agent Accountability Checklist (10 min)

1. **Identity is not permission.**
2. **A human behind it is not a human deciding.**
3. **Consent travels with data.**
4. **Count total effects.**

#### Block 4. Exit Ticket & Week 11 Bridge (10 minutes)

**Exit ticket (7 min).**

1. **Delegation:** one task you would hand to an agent.
2. **Accountable party:** who answers if it goes wrong?
3. **Affected others:** whose data or work does it touch?

**Bridge (3 min).** Next week: design your own workflow.


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 8 findings, including sourced figures with the working paper's revision, critics of proof of human, neutral liability positions, a harder Case 2 and a bridge into workflow design.
