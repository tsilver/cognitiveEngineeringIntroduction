# Course Word List: Approved

Cognitive Engineering I, Wilmington College Honors. Edition 2026-draft-3 (Honors, 15 weeks). Proposed 2026-11-22; approved 2026-11-22.

**How to use this list.** This is the approved course word list. Every lesson, slide, handout and the syllabus in Draft 3 follow it, and the build checks against it. To change a term, comment here or edit content/lexicon/lexicon.json. Draft 2 stays unchanged as the base for the advanced version.

Week numbers follow the Draft 3 schedule (Section 5): Weeks 1–8 as before, a new Week 9, and Draft 2's Weeks 9–12 moved to 10–13. "Taught in" is the week that teaches a term; the number in brackets is the earliest week where Draft 2 already uses it. Those early uses get a short plain gloss or the plain wording (rule 2).

## What the scan found

- **87 terms reviewed.** 51 to replace with plain wording, 36 to keep and define once, and 0 for you to decide.
- **The replacements matter most in a few places.** The five most frequent: "cognitive / compute proportionality" (63); "block names: Continuity, Framing & Norms / Applied Lab & Synthesis" (56); "synthesis" (38); "harness / system harness" (36); "allocation / allocate" (31). Counts are uses across Draft 2's syllabus, lessons (instructor-only keys excluded) and slides.
- **Reading-level scores won't measure the change.** The syllabus scores grade 11.9 and Week 1 grade 13.8, but most lessons already score about grade 9–10 because they are built from short bullets. What makes them hard is vocabulary, so the word list is the main measure. The reading-level score stays as a secondary check.

## Writing rules for Draft 3

1. Define each kept term in plain words the first time it appears in the course, and add it to the glossary.
2. If a term appears before the week that teaches it, give a short plain gloss in brackets the first time, or use the plain wording instead.
3. Use the same word for the same idea everywhere: lesson, slides, handouts, syllabus.
4. One idea per sentence. Aim for 25 words or fewer.
5. No stacks of three or more nouns ("agent permission model design").
6. Prefer verbs to nouns made from verbs ("check the work", not "validation of the work").
7. Slides use the plain term only. The instructor guide may give the technical term once, in brackets, in an Instructor note.
8. Report reading level (Flesch-Kincaid grade, at or below 12) as a secondary check only. The vocabulary check against this list is the main measure.

## 1. Decisions

Approved 2026-11-22 (instructor: "This is excellent... Proceed with the rewrite.").

- **audit** stays, defined in Week 1.
- **productive friction**, **apparent authority** and **provenance** stay, each defined where it is taught (the instructor accepted the recommendation to keep all three).

## 2. Replace with plain wording

| Taught in (first seen) | Current term | Use instead | Uses | Note |
|---|---|---|---|---|
| 1 | task-proportional cognitive partner | a tool you use on purpose, sized to the job | 5 |  |
| 1 | cognitive / compute proportionality | right-sizing | 63 | One term for both ideas. Week 7 applies it to computing power, Week 8 to model choice. |
| 1 | agency (losses of agency) | control over your own thinking | 11 | "Quiet losses of agency" becomes "moments when the tool decides for you without your noticing". "Agency law" (the legal doctrine, Weeks 5 and 11) is a different term and stays. |
| 1 | allocation / allocate | who does what | 31 | "Allocation with reasons" (rubric) becomes "Who does what, and why". |
| 1 | computation vs. human judgment | machine work vs. your judgment | 24 | Checklist renamed "Human or Machine? Checklist". |
| 1 | human-only phase / engineered compute phase | your step / the AI's step | 6 |  |
| 1 | negative constraints | "don't" rules | 6 |  |
| 1 | statistical token generation / next-token prediction | predicting the next word (or piece of a word) | 14 |  |
| 1 | block names: Continuity, Framing & Norms / Applied Lab & Synthesis | Recap and Today's Question / New Ideas / Lab: Try It, Then Build a Checklist / Exit Ticket and Next Week | 56 |  |
| 1 | synthesis | pulling it together | 38 | Except Module 5 if you want to keep it in the module title. |
| 2 (1) | context budget / context economics | using the model's working memory well | 12 | Week 2 title becomes "How a Model Writes: Tokens, Memory Limits and Thinking Time". |
| 2 | position effects | where you put information matters | 5 |  |
| 2 | probability hazard / the probable vs. the particular | the most likely answer isn't always the right one for your case | 5 |  |
| 2 | pretraining scale | what the model learned before you used it | 2 |  |
| 2 (1) | inference scaling / test-time reasoning / extended reasoning | thinking time | 20 |  |
| 3 (2) | harness / system harness | instructions and checks | 36 | Week 3 title becomes "Writing Instructions You Can Check". |
| 3 | few-shot examples | examples | 2 |  |
| 3 | structured outputs / tagged sections | a set format for the answer; labeled sections | 11 |  |
| 3 (2) | intermediate validation / intermediate work | checking the work along the way; showing its work | 5 |  |
| 3 | inspectable | checkable | 2 |  |
| 3 (1) | constrain | limit | 28 | "Constraints" as a noun may stay where it means stated limits (cost, privacy). The noun is allowed, as in the AI use policy's "what constraints you set". |
| 4 (1) | local inference / local execution | running a model on your own computer | 12 | Week 4 title becomes "Models You Can Run Yourself". |
| 4 (3) | infrastructure | hardware | 7 |  |
| 4 | hyperscaler | large commercial model (from the big cloud companies) | 0 |  |
| 5 | agentic | agent (as a noun); done by agents | 17 |  |
| 5 | permission model | what an agent is allowed to do | 10 |  |
| 5 | approval rule / mandatory approval / independent gate | approval step; a separate check before it acts | 5 | "Approval agent" stays where it names Meta Muse's actual feature. |
| 5 | standing delegation | standing permission | 4 |  |
| 6 (5) | orchestration | coordinating steps | 5 |  |
| 6 | generator–critic–refiner loop | draft–critique–revise loop | 15 | Week 6 title becomes "When AI Checks Its Own Work". |
| 6 (1) | self-correction / self-improving feedback loop | AI checking its own work | 26 |  |
| 6 | tool calls | using tools (search, code, files) | 5 |  |
| 6 (2) | grounding / external grounding | checking against an outside source | 7 |  |
| 6 | proxy optimization | improving the score instead of the work | 2 |  |
| 6 | compounding | errors that build on each other | 8 |  |
| 7 | carbon intensity / Software Carbon Intensity | carbon per task | 8 | Keep the standard's name in instructor notes only. |
| 7 | smallest adequate tool / model | the smallest model that does the job | 21 |  |
| 7 | brute-force scaling | making models ever bigger | 1 | Week 7 title becomes "Using Only as Much AI as the Job Needs". |
| 8 | threshold | pass mark | 5 |  |
| 8 | judge model / LLM-as-judge | using an AI to grade another AI | 5 |  |
| 8 | self-preference bias | AI graders favor answers like their own | 2 |  |
| 8 | data jurisdiction | which country's laws cover your data | 2 |  |
| 10 (1) | failure mode | way things go wrong | 8 | Week 10 title becomes "How Agents Fail and How Errors Spread". |
| 10 (8) | compounding vulnerabilities | (drop) | 5 | Cut from the title. |
| 10 | root error / first divergence | the first mistake | 7 |  |
| 10 | containment | stopping errors from spreading | 13 |  |
| 11 (1) | agent identity / agent attribution | knowing whether a person or an agent is acting, and for whom | 12 |  |
| 11 (10) | societal implications | effects on society | 5 |  |
| 12 (11) | Deliberate (Cognitive Engineering) Workflow | your AI workflow | 5 | Week 12 title becomes "Designing Your Own AI Workflow". |
| 13 | engineer the middle | design the steps in between | 3 |  |
| 13 | capability horizons / human cognitive agency | what AI may do next, and how to keep thinking for yourself | 7 |  |

## 3. Keep, and define once

Each term gets this definition the first time it appears, and goes into the student glossary.

| Taught in (first seen) | Term | Student definition | Note |
|---|---|---|---|
| 1 | **Cognitive Engineering** | Designing, on purpose, how you and AI tools share the work of thinking, so the result can be checked. | Course name; define once in Week 1. |
| 1 | **oracle** | Treating AI as a source of answers you accept without checking. | Vivid and plain; keep as the course's opening image. |
| 1 | **useful effort** | The effort that does the learning, and so shouldn't be handed off. | Approved 2026-11-22: keep and define (instructor accepted the recommendation). it is an established term in education writing.  |
| 1 | **audit** | A careful check of AI output against sources and your own rules, written down so someone else can follow it. | Decided 2026-11-22: keep "audit"; define in Week 1. |
| 1 | **hand off (prose) / delegate** | Giving part of a task to a tool or agent. | Plain enough. Prefer "hand off" in student prose. Week 11 keeps "delegation" in its legal sense. |
| 2 (1) | **token** | A chunk of text, often part of a word. A model reads and writes text one token at a time. |  |
| 2 (1) | **context window** | How much text a model can take in at once: its working memory for one conversation. |  |
| 2 (1) | **attention** | How a model weighs each earlier word when choosing the next one. | Define once; no math. |
| 2 | **hallucination** | A confident, fluent claim with nothing behind it. |  |
| 3 (2) | **prompt; writing instructions** | A prompt is the instruction you give an AI tool. | Drop "engineering" from student text; keep "prompt". |
| 3 | **system prompt** | Standing instructions a tool follows in every reply. |  |
| 3 (1) | **checkpoint** | A point where a person must review the work before it continues. |  |
| 4 (3) | **closed model** | A model you can only use through the company's service. You can't download it. |  |
| 4 (3) | **open model (open-weights)** | A model whose trained numbers are published, so anyone can download and run it. | Say "open model" after the first use. |
| 4 (1) | **weights** | The numbers a model learns in training. They are the model. |  |
| 4 | **quantization** | Shrinking a model so it fits on smaller hardware, at some cost in quality. |  |
| 4 | **distillation** | Training a small model to copy a large one on a narrow task. |  |
| 5 (1) | **agent** | An AI tool that takes actions, not just answers, often over many steps and sometimes while you're away. | "Autonomous agent" becomes just "agent". |
| 5 | **seeming to speak for you** | When an agent appears to act for you, so others treat what it does as yours. | Approved 2026-11-22: keep and define (instructor accepted the recommendation). A real legal term. since the Week 11 liability question uses it. |
| 7 (6) | **Green AI / Red AI** | Research that counts efficiency as a result (green), compared with research that buys accuracy with ever more computing (red). | Named research terms; keep. |
| 7 | **multiplier** | How many times a task runs. Small costs add up when an agent repeats them. |  |
| 8 (7) | **evaluation** | A small test you build from your own material to see whether a model does your task well enough. | The new Week 9 (Run Your Evaluation) is built on this term. |
| 8 (4) | **benchmark; leaderboard** | A benchmark is a public test; a leaderboard ranks models on it. |  |
| 8 (4) | **license** | The terms that say what you may do with a model. |  |
| 10 (2) | **drift** | An agent slowly wandering from its task over a long run. |  |
| 10 | **cascade** | An early mistake that later steps accept and build on. |  |
| 10 (8) | **trace** | The agent's step-by-step record of what it did. | "Execution" dropped. |
| 10 (5) | **prompt injection** | Hidden instructions in a web page or file that an AI tool mistakes for yours. |  |
| 10 (3) | **where it came from** | The record of where a claim or item came from. | Approved 2026-11-22: keep and define (instructor accepted the recommendation). humanities students meet it in archives and art history.  |
| 10 | **circular reporting** | One unchecked claim that comes back through other channels and looks like confirmation. |  |
| 11 (1) | **governance** | The rules for a technology and who enforces them. |  |
| 11 | **proof of human** | Ways to show online that a real person is there. |  |
| 11 | **Jevons paradox** | When something gets cheaper to do, people often do so much more of it that total use goes up. |  |
| 12 | **Deliberate AI Toolkit** | Your capstone: a documented workflow showing which tools you use, their limits and how you check them. | Course product name. |
| 13 | **oral defense** | Explaining and defending your work out loud and answering questions on it. | New in Draft 3: Weeks 14-15. |
| 13 | **peer examiner** | A classmate assigned to read your toolkit in advance and question you at your defense. | New in Draft 3. |

## 4. Module and week titles in plain language

| Week | Draft 2 title | Proposed Draft 3 title |
|---|---|---|
| 1 | Beyond the Oracle: Foundations of Cognitive Engineering | Beyond the Oracle: What Cognitive Engineering Is |
| 2 | Under the Hood: Tokens, Context Economics & Inference Scaling | How a Model Writes: Tokens, Memory Limits and Thinking Time |
| 3 | Interface Design: From Prompt Engineering to System Harnesses | Writing Instructions You Can Check |
| 4 | The Open-Weights Revolution & Local Infrastructure | Models You Can Run Yourself |
| 5 | Always-On Agents: Muse, Dots, and Grok Bot | Agents That Keep Working: Muse, Dots and Grok Bot |
| 6 | Self-Improving Feedback Loops & Agentic Orchestration | When AI Checks Its Own Work |
| 7 | Compute Proportionality & "Green AI" | Using Only as Much AI as the Job Needs |
| 8 | Right-Sizing the Model: Evaluations for Proportional Choice | Right-Sizing the Model: Test Before You Choose |
| 9 | (new) | Run Your Evaluation |
| 10 | Week 9: Agentic Failure Modes, Drift & Compounding Vulnerabilities | How Agents Fail and How Errors Spread |
| 11 | Week 10: Governance, Agent Identity & Societal Implications | Rules, Identity and Effects on Society |
| 12 | Week 11: Designing a Deliberate Cognitive Engineering Workflow | Designing Your Own AI Workflow |
| 13 | Week 12: Capstone Portfolio Defense & Future Horizons | Workshop: Peer Review, Practice Questions, Looking Ahead |
| 14 | (new) | Oral Defenses I |
| 15 | (new) | Oral Defenses II |

| Module | Draft 2 | Proposed Draft 3 |
|---|---|---|
| 1 | Foundations of Cognitive Engineering & Model Mechanics | How AI Models Work (Weeks 1–3) |
| 2 | Architectures of Autonomy & Self-Correction | Agents and Self-Checking (Weeks 4–6) |
| 3 | Proportionality & Model Selection | Right-Sizing and Choosing a Model (Weeks 7–9) |
| 4 | Governance, Auditing & Agentic Responsibility | Failure, Rules and Responsibility (Weeks 10–11) |
| 5 | Applied Synthesis & Evaluation | Your Workflow and Its Defense (Weeks 12–15) |

## 5. Draft 3 schedule (agreed 2026-11-22)

- Weeks 1–8: as in Draft 2, rewritten in plain language.
- Week 9 (new): Run Your Evaluation. Students run the Week 8 method on their own course material.
- Weeks 10–12: Draft 2 Weeks 9–11. Toolkit draft due Week 12.
- Week 13 (new): Workshop. Peer review of toolkits, a practice round of questioning in pairs, why oral exams test understanding, and the look ahead from Draft 2 Week 12. Final toolkit due, so examiners can read it before Week 14.
- Weeks 14–15: Oral defenses, six students per session, within the 60-minute meeting. Each gets 10 minutes: 3 presenting, 5 of questions from two assigned peer examiners and then the instructor, 1 scoring, 1 changeover.
- Each student examines two classmates; the quality of their questions counts toward participation. Rubric: explain the workflow, justify the choices, answer a challenge, name its limits. [PLACEHOLDER: accommodations and alternative format.]

## 6. Status

The list is approved. All Draft 3 student material passes the check (scripts/lint_lexicon.py --strict): 0 replaced terms in the syllabus and all 15 weeks. Uses in the tables above are Draft 2 counts, kept as the baseline. New terms are added to content/lexicon/lexicon.json and, for students, to the Course Lexicon.

