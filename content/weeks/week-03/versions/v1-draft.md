---
week: 3
module: 1
version: v1
status: draft
generatedBy: Claude Opus 5.5 from prompts/01-generation-prompt.md
date: 2026-11-16
---

# Week 3: Interface Design: From Prompt Engineering to System Harnesses

## Session title options

**Primary (syllabus):** Interface Design: From Prompt Engineering to System Harnesses

**Alternatives:**

- Seminar: Writing the Job Description
- LMS module: Week 3: System Prompts, Examples and Structured Outputs
- Discussion-led: Perfectly Formatted, Quietly Wrong
- Short form: Show Your Evidence First

## Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | Return to the Week 2 archive case: the student could not see what the model used. Frame today as designing instructions that make the work visible |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | System prompts, tagged sections, few-shot examples, constraints, structured outputs and validation steps |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three instruction designs (15 min), then a Harness Design Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | Draft a three-line harness for a real task; preview Week 4 |

## Detailed instructor guide

### Block 1. Continuity, Framing & Norms (10 minutes)

**Objective:** Connect the Week 2 problem to today's design tools.

- Read the bridge question: how could you design instructions that make a model show what it used before it answers? Take answers for 4 minutes.
- Note that most students' answers will be sentences they would type into a chat box. Today is about the difference between a request and a designed interface (3 min).
- Situate: this is the last week of Module 1. Next week the course moves from how a model is used to where it runs (3 min).

### Block 2. Conceptual Framing: Requests, Harnesses and Forms (15 minutes)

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

### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Setup (2 min).** Pairs. "All three students designed their instructions carefully. Find where the design itself caused the problem, or prevented one."

#### Lab handout (constructed for teaching)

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

#### Pair discussion (13 min)

1. **Case 1:** Where did the scoring standard actually come from? What would you change in the prompt?
2. **Case 2:** The output passed every format check. What did the format fail to guarantee, and what in the design pushed the model to code the procedural speech as "economic"?
3. **Case 3:** What makes this design different from Cases 1 and 2? Why is the gap the most valuable line in the output?

#### Whole-class synthesis: Harness Design Checklist (10 min)

1. **Separate instructions from material:** tag what is a rule and what is a source.
2. **Examples illustrate, they don't define:** vary examples and say what not to copy.
3. **Every schema needs an exit:** include "none," "unclear" or "not found."
4. **Evidence before verdict:** require the evidence step first, and check it yourself.

### Block 4. Exit Ticket & Week 4 Bridge (10 minutes)

**Exit ticket (7 min).** For one real task, write a three-line harness:

1. **Role and boundaries:** what the model is and is not doing.
2. **Output format with an exit:** the fields, including a "not found" option.
3. **Validation and your check:** what evidence it must show first, and what you will check by hand.

**Bridge (3 min).** Next week we move from how instructions are written to where the model runs: open-weights models and local computing.
