# Week 11 Development Record

Full record of how the current Week 11 lesson was produced: every filled prompt (generation, audit and, from edition 2026-draft-3, the plain-language rewrite), the research notes, the audit findings and the latest draft before its audit. The final lesson is in the Week 11 Lesson Plan document.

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


## Prompt: 03-d3-rewrite-prompt


You are revising one week of the 60-minute university lesson plan for "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts" for the Wilmington College Honors 15-week edition (2026-draft-3).

#### Source
- The current Instructor Guide for this week: content/weeks/week-11/lesson.md (edition 2026-draft-2, v2).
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
- **Week 11 (Draft 3): Rules, Identity and Effects on Society**
- **Syllabus entry:** **Week 11. Rules, Identity and Effects on Society.** Data rights, consent to training, effects on work, and knowing whether a person or an agent is acting online. Goals: analyze proof-of-human proposals and proposals for labeling agents; weigh the effect of agents on knowledge work, including the Jevons paradox.
- **Incoming bridge (from the previous week):** Who is responsible when an agent acts in someone's name, and how would anyone know it was an agent?
- **Week-specific changes:** Draft 2 Week 10, renumbered to Week 11. Teaches governance, proof of human and the Jevons paradox; returns to apparent authority from Week 5. Replace 'agent identity/attribution', 'societal implications', 'agentic'. Title 'Rules, Identity and Effects on Society'. Renumber all week references.

Output the complete revised Instructor Guide.


## Prompt: 04-d3-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.

[ADDED 2026-draft-3] Also check the draft against the approved course word list (content/lexicon/lexicon.json, checked by scripts/lint_lexicon.py): no replaced terms in student-facing text, kept terms defined at first use, and every week reference renumbered for the 15-week schedule.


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


## Audit findings (Draft 3 plain-language rewrite)


## Week 11 audit (Draft 3)

1. **Lint false positive.** The word list replaces "agency" in the sense of "loss of agency" (control over your own thinking). "Agency law", the legal doctrine behind apparent authority, is a different term. **Fix:** the word-list pattern now excludes "agency law", and a note explains why.
2. **Renumbering.** The draft calls itself Week 11, closes Module 4 (Weeks 10–11), recalls Week 5's apparent authority (the word list's kept term), and bridges to Week 12, where Module 5 begins. References to Weeks 4 and 7 are unchanged; "Week 7's proportionality" became "Week 7's right-sizing".
3. **Obvious lab examples.** In Draft 2 the well-designed piece of work, the Housing Office memo, was Case 3. **Fix, made in the draft:** it is now Case 1, and the bridge builds on it. The Group Tickets case is Case 2 and the Verified Collector Case 3.
4. **Definitions.** Governance is defined in Part 1. Proof of human and the Jevons paradox use the word-list definitions. "Principal" is glossed, and "rebound effect" is explained.
5. **Plain language.** "Agent identity/attribution", "agentic commerce", "societal implications", "IETF/RFC", "fine-tune" and "confound" were replaced or moved to the instructor key. Checklist renamed "Agent Responsibility Checklist".
6. **Pacing.** Part 2A's table is unchanged in size, and Part 1 gained one definition. It fits in the 3 minutes Draft 2 spent closing the module.
7. **Facts and sources.** The working-paper revision (13 percent to 16 percent), the AgentKit date and the Web Bot Auth description are unchanged from Draft 2.


## First draft (v3)


## Week 11: Rules, Identity and Effects on Society

### Session title options

**Primary (syllabus):** Rules, Identity and Effects on Society

**Alternatives:**

- Seminar: Who Is Behind the Agent?
- LMS module: Week 11: Identity, Consent and Work
- Discussion-led: Verified, Allowed, Answerable
- Short form: Identity Is Not Permission

### Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | The grant report sent in the director's name; close Module 4 |
| 0:10–0:25 | 15 min | 2. New Ideas | Knowing which agent is acting, and proof of human; consent and data; effects on work and the Jevons paradox |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs examine three cases about rules and responsibility (15 min), then build an Agent Responsibility Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Map who answers for one job handed to an agent; preview Week 12 |

### Detailed instructor guide

#### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Move from finding failures to asking who answers for them, and close Module 4.

- Read the bridge: who is responsible when an agent acts in someone's name, and how would anyone know it was an agent? Take answers (4 min).
- Recall Week 5's apparent authority. The law has long held a person (the "principal") responsible for an agent acting within the authority they gave it (3 min).
- Define **governance**: the rules for a technology and who enforces them. It includes laws, company policies, school rules and professional norms. Close Module 4: last week we traced failures; this week asks who answers for them, and what agents do to work and consent (3 min).

#### Part 2. New Ideas: Identity, Consent and Work (15 minutes)

**Objective:** Separate four questions (which agent, whether a person is behind it, what it may do, who is liable); connect agents to consent; and look at evidence about work.

**A. Three questions about an agent online, and a fourth (6 min)**

| Question | What answers it | Example in 2026 | What it doesn't answer |
|---|---|---|---|
| Which software is this? | Signed requests that prove which agent is asking | Web Bot Auth, a draft internet standard written by engineers at Cloudflare and Google; networks such as Cloudflare and Akamai check the signatures | Whether it should be doing this |
| Is a real person behind it? | **Proof of human**: ways to show online that a real person is there, linked to an agent | World's AgentKit, launched in beta on March 17, 2026, which lets a person lend an iris-verified World ID to an agent | Whether that person made this decision |
| What may it do? | Permissions and payment approval | Shopping-agent programs from the card networks; Week 5's permissions | Who is liable when it goes wrong |

- **Critics and alternatives.** World's iris-based ID has faced scrutiny from regulators and privacy concerns as it has grown. People who work on digital identity argue that agents need accountable permission, matched to the setting, more than one universal proof of being human: a ticket sale, a bank and a forum need different assurances.
- **The fourth question: who is liable?** It is unsettled. Positions students will meet: the person is responsible for an agent acting within its authority (agency law, Week 5); the companies that make and run the agent share responsibility, as with other products; responsibility follows whoever set the permissions. Present these as positions, not answers.

**B. Consent and data (4 min)**

- Agents read and collect at scale. Whether the people whose words or records are collected agreed to that use, especially for training models, is unsettled.
- Week 4's lesson from research ethics applies: consent is given for a specific use.

**C. Work: efficiency and total demand (5 min)**

- **Effects on work.** Using payroll data, Brynjolfsson, Chandar and Chen found that early-career workers (ages 22–25) in the jobs most exposed to AI saw a relative drop in employment after generative AI spread: 13 percent in the August 2025 version of their working paper, revised to 16 percent in November 2025. Employment for experienced workers in the same jobs held steady. The change came through jobs rather than wages, and the drops were concentrated where AI does the work rather than helping people do it. Note the revision: working papers change, and a careful reader cites the version.
- **The Jevons paradox.** In *The Coal Question* (1865), William Stanley Jevons argued that using coal more efficiently would increase, not reduce, total coal use. In short: when something gets cheaper to do, people often do so much more of it that total use goes up. Economists call the general pattern a rebound effect; Jevons's case is the extreme one, where the rebound is bigger than the saving. Week 7 showed it in energy: energy per prompt fell while total demand rose. Applied to knowledge work: cheaper drafting can increase how much drafting is asked for.

#### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Tell apart what checking identity, giving permission and gaining efficiency establish from what they leave open, and build a checklist for responsibility.

**Setup (2 min).** Pairs. "Each case involves a system that is verified, permitted or efficient. Decide who is responsible for what."

##### Lab handout (constructed for teaching)

**Case 1. The Housing Office**

> A sociology student interning at a city housing office studies the effect of AI drafting. Time to write an inspection report fell from 90 to 20 minutes. The supervisor then required reports for every inspection, not only violations, and added two new report types. Total report-writing hours rose. That year the office didn't fill an entry-level writer position. The student's memo measures time per report and total hours, interviews staff, and notes that the city cut the department's budget the same year.

**Case 2. The Group Tickets**

> A theater studies student organizes a class trip to a popular play. The box office sells one ticket per verified human, to stop scalping, and accepts agents that carry proof of human. Eleven classmates each link their verified identity to her agent, which buys twelve tickets in four seconds when sales open. Every check passes.

**Case 3. The Verified Collector**

> A digital humanities project's agent signs its requests as a verified agent. A small county historical society's website allows verified agents, and its terms permit "research use" of its digitized newsletters. The project, an academic study of rural community life, has its agent download all 40,000 pages over one night; the volunteer-run site is slow the next day. The newsletters include decades of obituaries naming surviving relatives and their towns. The team plans to train a model further on the collection and release it to other researchers.

**Instructor key (not on the handout)**

- **Case 1. Jevons in an office, and a careful memo.** Cheaper reports led to more reports and more total hours: the rebound pattern. The unfilled entry-level position fits the Stanford finding, but the budget cut is another possible cause [a confound]; her memo is right to name it rather than claim a cause. This is the case where the student's analysis is the well-designed piece of work, and it comes first this week.
- **Case 2. Twelve humans, one decision.** Every proof was genuine, and arguably the policy's purpose (one ticket per person who wants to attend) was honored. But the check confirmed twelve humans behind one agent, not twelve decisions. Ask whether that matters for a class trip, and whether it would matter for a scalper with twelve willing friends. Listen for students who distinguish a person behind it from a person deciding.
- **Case 3. Verified, permitted, and still unresolved.** Identity was verified and research use was permitted. Whether "research use" covers training and releasing a model is open to dispute, and the people named in the obituaries were never asked anything. The overnight download also put a cost on a small volunteer organization (Week 7's right-sizing). Connect to Week 4: consent is given for a specific use.

##### Pair discussion (13 min)

1. **Case 1:** What did the efficiency gain cause, and what can the student conclude about the unfilled position?
2. **Case 2:** Every check passed. Was the box office's goal met?
3. **Case 3:** What did verification establish, and what did it not?

##### Whole-class checklist (10 min)

Debrief each case for about a minute and a half (5 min), then build the **Agent Responsibility Checklist** (5 min):

1. **Identity is not permission:** Knowing which agent this is doesn't settle whether it should be doing this, at this scale.
2. **A person behind it is not a person deciding:** Ask whether each action handed to an agent traces back to a person's actual decision.
3. **Consent goes with the data:** Permission for one use, such as reading for research, doesn't automatically extend to another, such as training and release.
4. **Count total effects:** Efficiency per task can raise total demand, and the costs of change may fall on people entering the field.

#### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: who answers for it? (7 min).** For one task you would hand to an agent, write three lines:

1. **The job:** What exactly would it do, and in whose name?
2. **Who answers:** If it went wrong, who should answer, and would the people affected know an agent was involved?
3. **Others affected:** Whose data, time or work does it touch, and were they asked?

**Bridge to Week 12 (3 min).** Return to Case 1. Impressed by her memo, the supervisor asks the intern to design the office's AI-assisted reporting workflow for next year. Ask: where would you put the human checkpoints, what would run on the office's own computers or in the cloud, and how would you audit it? Module 5 begins next week with exactly that task: designing a deliberate workflow of your own, using every checklist from the term.

**Closing bridge question:** If you had to design the workflow, where would the human checkpoints go?

### Sources

- Brynjolfsson, E., Chandar, B., and Chen, R. "Canaries in the Coal Mine? Six Facts about the Recent Employment Effects of Artificial Intelligence." Stanford Digital Economy Lab working paper, August 2025; updated November 2025. https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/ (accessed 2026-11-16).
- Jevons, W. S. *The Coal Question*. London: Macmillan, 1865.
- TechCrunch. "World launches tool to verify humans behind AI shopping agents." March 17, 2026. https://techcrunch.com/2026/03/17/world-launches-tool-to-verify-humans-behind-ai-shopping-agents/ (accessed 2026-11-16).
- WorkOS. "Web Bot Auth: How to identify AI agents and set policy for them." October 19, 2026 (draft-ietf-webbotauth-httpsig-protocol, authors at Cloudflare and Google). https://workos.com/blog/web-bot-auth-identify-ai-agents (accessed 2026-11-16).
- Dock Labs. "Inside World ID: How 'Proof of Human' Works." February 23, 2026 (accountable delegation and context-matched credentials). https://www.dock.io/post/inside-world-id-how-proof-of-human-works-video-and-takeaways (accessed 2026-11-16).


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 8 findings, including sourced figures with the working paper's revision, critics of proof of human, neutral liability positions, a harder Case 2 and a bridge into workflow design.
- **v3**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Draft 3: renumbered from Draft 2 Week 10 and rewritten in plain language for the 15-week Honors edition.
  - Renumbered to Week 11; closes Module 4; bridges to Week 12.
  - All student-facing text rewritten in plain language against the approved word list (0 replaced terms; reading level grade 8.9).
  - Defines governance; uses the word-list definitions of proof of human and the Jevons paradox; returns to apparent authority (Week 5).
  - Lab cases reordered: the well-designed memo (Housing Office) is now Case 1; the bridge builds on it.
  - Checklist renamed 'Agent Responsibility Checklist'.
