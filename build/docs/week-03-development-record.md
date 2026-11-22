# Week 3 Development Record

Full record of how the current Week 3 lesson was produced: the filled generation and audit prompts, the research notes, the audit findings and the first draft. The final lesson is in the Week 03 Lesson Plan document.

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
- **Incoming Bridge from Last Week:** How could you design instructions that make a model show what it used before it answers?
- **Prior Checklists Established:** Week 1: Computation vs. Human Judgment: Accountability; Productive Friction; Conflict vs. Structure; Negative Constraints | Week 2: Context Economy: Relevance over Volume; Position; The Probable vs. the Particular; Deliberation Matched to the Task
- **Case Topics Already Used (Do Not Repeat):** Sophocles, Antigone; Causes of the 1848 revolutions; Definitions of liberty in primary sources; Factory-closure oral-history interviews; 1810s Quaker merchant letter (constructed); Hume, Enquiry, Section IV Part II

#### Target Session Specification
- **Week & Title:** Week 3: Interface Design: From Prompt Engineering to System Harnesses
- **Syllabus Focus:** System prompts, few-shot examples, deterministic constraints, and structured schema outputs.
- **Session Goals:** (1) Build system prompts using tagged sections (XML/JSON-style) to control model output structures. (2) Implement guardrails that force models to show intermediate validation before returning final outputs.

- **Prerequisite boundary:** Do not require open-weights or local models (Week 4), agents, tool calling or background execution (Weeks 5-6), or energy accounting (Week 7). Students write instructions by hand; no code required.
- **Forward commitment from earlier weeks:** Open with the Week 2 bridge (Case 1: unseen evidence). Teach system instructions, examples, constraints and required output formats.

Generate the complete Session Title Options, 4-Row Overview Table, and Detailed Instructor Guide.


## Prompt: 02-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.


## Research notes


## Week 3 research notes

- Concepts (system prompts, few-shot examples, tagged sections, structured outputs) are stable practice; background from Anthropic's prompt engineering documentation. No time-sensitive product claims are made in the lesson.
- Washington Conference Principles on Nazi-Confiscated Art: eleven non-binding principles endorsed by 44 governments on 3 December 1998 at the Washington Conference on Holocaust-Era Assets; the State Department published Best Practices for implementing them on 5 March 2024. https://www.state.gov/washington-conference-principles-on-nazi-confiscated-art/ (verified 2026-11-16).
- Census and form categories as a subject of historical and sociological study: cited as a general scholarly theme for discussion, not a specific claim.


## Audit findings


## Week 3 stress-test audit of draft v1

### Accuracy

1. **"Deterministic" is wrong.** v1 says a structured output "makes the output deterministic." Week 2 taught that generation is probabilistic; a required format makes outputs more consistent in shape, not fixed in content. The syllabus phrase "deterministic constraints" invites the same misreading. **Fix:** say "consistent in shape," and add a sentence in Block 2 that explicitly corrects the word.

### Pacing realism

2. **Part A lists seven terms in seven minutes with no demonstration.** **Fix:** group the components into three (standing instructions, examples, required output with a validation step) and add a 3-minute live rewrite of Week 2's archive request as a harness, which also serves continuity.
3. **Block 3 has no debrief plan or instructor key.** The Week 1 exemplar and Week 2 both split the synthesis 5/5 with listening cues. **Fix:** add the key and the split.

### Prerequisite leaks

4. None found. JSON-style schemas and tags are this week's subject; no tool calling, agents or local models are required. Keep the exit ticket explicitly code-free.

### Liberal arts depth

5. **Case 3's 1938–1946 gap is presented without its significance.** Ownership gaps in those years are the central problem of Nazi-era provenance research, which museums address under the 1998 Washington Conference Principles. **Fix:** give the instructor that context in the key, so the gap reads as the most consequential line rather than a technicality.
6. **The "standardized form" analogy is undeveloped.** Historians and sociologists have long examined how forms and census categories shape what can be recorded. Case 2's schema does the same thing. **Fix:** make this connection in Block 2 and in the Case 2 key.

### Overly obvious examples

7. **Case 3 is flawless.** A perfect example teaches that a validation step guarantees accuracy. **Fix:** one of the two citations she checks points to the wrong page; the evidence list is itself model output.
8. **Case 2's quote failure needs a design cause.** As written, the paraphrased quotes look like random error. **Fix:** make the cause visible in the key: the schema asked for a "supporting_quote" but never required verbatim text with a location, so the field could be filled with anything quote-shaped.

### Bridge

9. **The bridge is generic.** **Fix:** add a detail to Case 3 (two letters from a private family archive, shared under a confidentiality agreement, pasted into a commercial chatbot) and close on the question it raises: where did those letters go, and does the model have to run on someone else's computer?


## First draft (v1)


## Week 3: Interface Design: From Prompt Engineering to System Harnesses

### Session title options

**Primary (syllabus):** Interface Design: From Prompt Engineering to System Harnesses

**Alternatives:**

- Seminar: Writing the Job Description
- LMS module: Week 3: System Prompts, Examples and Structured Outputs
- Discussion-led: Perfectly Formatted, Quietly Wrong
- Short form: Show Your Evidence First

### Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | Return to the Week 2 archive case: the student could not see what the model used. Frame today as designing instructions that make the work visible |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | System prompts, tagged sections, few-shot examples, constraints, structured outputs and validation steps |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three instruction designs (15 min), then a Harness Design Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | Draft a three-line harness for a real task; preview Week 4 |

### Detailed instructor guide

#### Block 1. Continuity, Framing & Norms (10 minutes)

**Objective:** Connect the Week 2 problem to today's design tools.

- Read the bridge question: how could you design instructions that make a model show what it used before it answers? Take answers for 4 minutes.
- Note that most students' answers will be sentences they would type into a chat box. Today is about the difference between a request and a designed interface (3 min).
- Situate: this is the last week of Module 1. Next week the course moves from how a model is used to where it runs (3 min).

#### Block 2. Conceptual Framing: Requests, Harnesses and Forms (15 minutes)

**Objective:** Define the components of a deliberate interface and what each can and cannot guarantee.

**Part A. Components (7 min)**

- **System prompt:** standing instructions that apply to the whole conversation: role, scope, rules. Separate from the material being worked on.
- **Tagged sections:** labels such as `<instructions>`, `<sources>`, `<question>` that mark which text is instruction and which is material. They help the model, and you, see the structure.
- **Few-shot examples:** one or more worked examples of input and desired output.
- **Constraints:** what the model must and must not do. Week 1's negative constraints belong here.
- **Structured output:** a required format, such as a table with fixed columns or a JSON object with named fields. This makes the output deterministic and easy to check.
- **Validation step:** a required intermediate output, such as a list of evidence with locations, produced before any conclusion.
- **Harness:** all of the above together: the designed environment the model works inside.

**Part B. Comparison (5 min)**

| Dimension | Conversational request | System harness | Structured output |
|---|---|---|---|
| What it controls | The immediate task | Role, scope, rules for every turn | The shape of the answer |
| Strength | Flexible, fast | Consistency across many tasks | Easy to compare and check |
| What it cannot guarantee | Consistency | That the rules are followed | That the content is true |
| Analogy | Asking a research assistant a question | A job description | A standardized form |

**Part C. Connections (3 min)**

- Week 1's negative constraints are now one component among several.
- Week 2's position effects: tags and a fixed order (sources first, question last) are a way to manage context deliberately.

#### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Setup (2 min).** Pairs. "All three students designed their instructions carefully. Find where the design itself caused the problem, or prevented one."

##### Lab handout (constructed for teaching)

**Case 1. The Rubric Grader**

> An education student is building a tool to give first-round feedback on peer essays in a writing seminar. Her system prompt:
>
> `<role>` You are a writing tutor giving feedback on undergraduate argumentative essays. `</role>`
> `<rubric>` Thesis clarity; use of evidence; counterargument; organization. Score each 1–4. `</rubric>`
> `<example>` *(One full essay on school uniform policy that earned 4s across the rubric, followed by the ideal feedback.)* `</example>`
> `<rules>` Be encouraging. Do not rewrite the student's sentences. `</rules>`
>
> She runs it on twelve essays. Feedback is consistent and well formatted. An essay that opens with a personal narrative and states its thesis in the third paragraph receives a 2 for thesis clarity and organization, with the comment "Consider stating your thesis in the first paragraph, as strong essays do." Her instructor considers it one of the strongest essays in the set.

**Case 2. The Speech Coder**

> A political science student is classifying 30 legislative floor speeches on a farm bill by how they frame the issue. Her system prompt defines four frames (economic, moral, security, local identity) and requires this output for each speech:
>
> `{"speech_id": "", "frame": "economic | moral | security | local identity", "supporting_quote": ""}`
>
> All 30 outputs are valid and complete. Spot-checking, she finds that two "supporting quotes" are paraphrases presented as quotations, and that a procedural speech about amendment timing has been coded "economic."

**Case 3. The Provenance Gate**

> An art history student is reconstructing the ownership history of a 19th-century landscape painting from scanned auction catalogs and dealer records. Her system prompt says:
>
> `<sources>` *(catalog and letter excerpts, each labeled with an ID and page)* `</sources>`
> `<step_1>` For each ownership change, list the source ID and page. If no source supports a date, write NOT FOUND. Do not infer. `</step_1>`
> `<step_2>` Only after step 1, produce a timeline. Any period without a source appears as a GAP row. `</step_2>`
> `<example>` *(A short worked example from a different painting, including one GAP row.)* `</example>`
>
> The output shows a GAP from 1938 to 1946. She checks two of the cited pages herself.

##### Pair discussion (13 min)

1. **Case 1:** Where did the scoring standard actually come from? What would you change in the prompt?
2. **Case 2:** The output passed every format check. What did the format fail to guarantee, and what in the design pushed the model to code the procedural speech as "economic"?
3. **Case 3:** What makes this design different from Cases 1 and 2? Why is the gap the most valuable line in the output?

##### Whole-class synthesis: Harness Design Checklist (10 min)

1. **Separate instructions from material:** tag what is a rule and what is a source.
2. **Examples illustrate, they don't define:** vary examples and say what not to copy.
3. **Every schema needs an exit:** include "none," "unclear" or "not found."
4. **Evidence before verdict:** require the evidence step first, and check it yourself.

#### Block 4. Exit Ticket & Week 4 Bridge (10 minutes)

**Exit ticket (7 min).** For one real task, write a three-line harness:

1. **Role and boundaries:** what the model is and is not doing.
2. **Output format with an exit:** the fields, including a "not found" option.
3. **Validation and your check:** what evidence it must show first, and what you will check by hand.

**Bridge (3 min).** Next week we move from how instructions are written to where the model runs: open-weights models and local computing.


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 9 findings, including a factual correction ('deterministic'), a live rewrite of Week 2's case, an instructor key, a flaw added to the model-good case, and a lab-based bridge.
