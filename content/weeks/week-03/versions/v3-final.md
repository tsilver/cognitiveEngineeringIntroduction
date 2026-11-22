---
week: 3
module: 1
version: v3
status: draft-3-review
edition: 2026-draft-3
title: "Writing Instructions You Can Check"
---

# Week 3: Writing Instructions You Can Check

## Session title options

**Primary (syllabus):** Writing Instructions You Can Check

**Alternatives:**

- Seminar: Writing the Job Description
- LMS module: Week 3: System Prompts, Examples and Set Formats
- Discussion-led: Perfectly Formatted, Quietly Wrong
- Short form: Show Your Evidence First

## Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | Return to the Week 2 archive case: the student couldn't see what the model used. Today is about instructions that make the work visible |
| 0:10–0:25 | 15 min | 2. New Ideas | System prompts, labeled sections, examples, "don't" rules, a set format for the answer, and an evidence step |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs examine three instruction designs (15 min), then build an Instruction Design Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Draft three lines of instructions for a real task; preview Week 4 |

## Detailed instructor guide

### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Turn the Week 2 bridge into today's design problem, and close Module 1 by moving from what the model does to how we instruct it.

**Return to the bridge (4 min).** Read last week's closing question: *How could you design instructions that make a model show what it used before it answers?* Take answers. Most will be single sentences a student would type into a chat box. Write two or three on the board.

**Name the shift (3 min).** A chat message is a request. Today is about designing what surrounds the request: standing instructions, examples, a required format and points where the work is checked. Keep the stance from Weeks 1 and 2: when an output goes wrong, ask what in the design allowed it, not who was careless.

**Place the week (3 min).** This closes Module 1. Week 1 asked who should do the thinking; Week 2 asked what the model does with what it is given; Week 3 asks how to instruct it so its work can be checked. Module 2 then asks where models run and what happens when they act on their own.

### Part 2. New Ideas: Requests, Instructions and Forms (15 minutes)

**Objective:** Name the parts of well-designed instructions, and be precise about what each part can and can't guarantee.

**A. Three parts of instructions and checks (5 min)**

- A **prompt** is the instruction you give an AI tool. A **system prompt** is a set of standing instructions the tool follows in every reply: the model's role, the scope of the task, and the rules, including Week 1's "don't" rules. Labels such as `<instructions>`, `<sources>` and `<question>` mark **labeled sections**. They keep the rules apart from the material being worked on, so neither the model nor the reader confuses the two.
- **Examples.** One or more worked examples of an input and the answer you want. Examples are powerful because the model imitates them. That is also their risk.
- **A set format and an evidence step.** A fixed format for the answer, such as a table with set columns or a form with named fields, plus a step the model must complete before concluding, such as listing its evidence with locations. That step is a **checkpoint**: a point where a person reviews the work before it continues.

Together, these make up the model's **instructions and checks**: everything around a request that shapes how the model works.

*Instructor note:* four terms land in these 5 minutes. "Prompt" needs only a sentence, since students already use the word; spend the time on the system prompt and the checkpoint. [Research term for the whole set: harness.]

**A correction to carry all term (1 min).** You may read that a required format makes a model's answers "deterministic", meaning always the same. It doesn't. A required format makes answers more consistent in shape. Week 2 still applies: the content is still predicted word by word, so the same instructions can give different content on different runs, and a perfectly formatted answer can be wrong.

**B. Live rewrite (3 min).** Take Week 2's archive request ("Which interviewees talk about the union, and what do they say?") and rebuild it on the board: transcripts in labeled sections with IDs; step one, list every transcript checked and every mention with its location, writing NONE where there is none; step two, only then summarize. Ask: what could the student now see that she couldn't see before?

**C. Three kinds of instruction (4 min)**

| Dimension | A chat request | Standing instructions (system prompt) | A set format for the answer |
|---|---|---|---|
| What it controls | The task in front of you | Role, scope and rules for every reply | The shape of the answer |
| What it does well | Flexibility and speed | Consistency across many similar tasks | Comparing and checking at a glance |
| What it can't guarantee | The same result twice | That the rules are followed | That the content is true |
| Analogy | Asking a research assistant a question | A job description | A standard form |

**D. Connections (2 min)**

- Forms shape what can be recorded. Historians of the census and sociologists of bureaucracy have long shown that the categories on a form decide what counts as a fact. A model's answer form does the same: a field with four allowed values can't record a fifth possibility.
- Week 2's lesson about placement comes back as a design choice: labels and a fixed order (sources first, question last) control what the model weighs.

### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Find where an instruction design caused, revealed or hid an error, and turn what you find into design criteria.

**Setup (2 min).** Pairs. Tell students: "All three students designed their instructions carefully. Find where the design itself caused a problem, revealed one, or hid one."

#### Lab handout (constructed for teaching)

**Case 1. The Rubric Grader**

> An education student is building a tool to give first-round feedback on peer essays in a writing seminar. Her system prompt:
>
> `<role>` You are a writing tutor giving feedback on undergraduate argumentative essays. `</role>`
> `<rubric>` Thesis clarity; use of evidence; counterargument; organization. Score each 1–4. `</rubric>`
> `<example>` *(One full essay on school uniform policy that earned 4s across the rubric, followed by the ideal feedback.)* `</example>`
> `<rules>` Be encouraging. Do not rewrite the student's sentences. `</rules>`
>
> She runs it on twelve essays. Feedback is consistent and well formatted. An essay that opens with a personal story and states its thesis in the third paragraph receives a 2 for thesis clarity and organization, with the comment "Consider stating your thesis in the first paragraph, as strong essays do." Her instructor considers it one of the strongest essays in the set.

**Case 2. The Speech Coder**

> A political science student is classifying ("coding") 30 speeches on a farm bill from the floor of a legislature, by how each frames the issue. Her system prompt defines four frames (economic, moral, security, local identity) and requires this form for each speech:
>
> `{"speech_id": "", "frame": "economic | moral | security | local identity", "supporting_quote": ""}`
>
> All 30 answers fill in the form correctly. Spot-checking, she finds that two "supporting quotes" are paraphrases presented as quotations, and that a procedural speech about amendment timing has been coded "economic."

**Case 3. The Ownership Record**

> An art history student is reconstructing the provenance of a 19th-century landscape painting (the record of who owned it, and when) for a museum internship. Her sources are scanned auction catalogs, dealer stock books, and two letters from a private family archive that the family shared with her under a confidentiality agreement. She pastes all of them into a commercial chatbot with this system prompt:
>
> `<sources>` *(each excerpt labeled with an ID and page)* `</sources>`
> `<step_1>` For each change of ownership, list the source ID and page that supports it. If no source supports a date, write NOT FOUND. Do not infer. `</step_1>`
> `<step_2>` Only after step 1, produce a timeline. Any period with no supporting source appears as a GAP row. `</step_2>`
> `<example>` *(A short worked example from a different painting, including one GAP row.)* `</example>`
>
> The timeline shows a GAP from 1938 to 1946. She checks two of the cited pages herself: one is correct; the other cites page 14 of a dealer stock book where the entry is on page 41.

**Instructor key (not on the handout)**

- **Case 1. The example became the rubric.** The single example was a conventional essay with the thesis first, so "strong" came to mean "resembles the example." The rubric words didn't change; the standard did. Listen for students who propose adding a second, unconventional strong example, and a rule saying what not to copy from examples (topic, structure, length). [few-shot examples]
- **Case 2. A form that can't say "none."** Two design causes. The frame field allowed only four values, so a procedural speech had to be forced into one: the form had no way out. The quote field asked for a "supporting_quote" but didn't require exact text with a location, so anything that looked like a quote satisfied it. The answer was correctly formatted and wrong. Connect to Part 2D: the form decided what could be recorded. [structured output; schema]
- **Case 3. Evidence first, and still checked.** The design made the most important finding visible: a 1938–1946 gap is the central problem in research on art taken during the Nazi era, and museums investigate such gaps under the 1998 Washington Conference Principles on Nazi-Confiscated Art. A design that let the model fill the gap with a likely owner would have hidden it. But the evidence list is also model output, and one citation was wrong; only her spot check caught it. Hold the confidentiality detail for the bridge.

#### Pair discussion (13 min)

1. **Case 1:** The rubric never says where a thesis should appear. Where did the scoring standard actually come from, and what two changes to the prompt would you make?
2. **Case 2:** Every answer filled in the form correctly. What did the form fail to guarantee, and what in the form pushed the model to code a procedural speech as "economic"?
3. **Case 3:** Why might the GAP row be the most valuable line in the answer? The design required evidence before conclusions; why was her spot check still necessary?

#### Whole-class checklist (10 min)

Debrief each case for about a minute and a half (5 min) using the key, then build the **Instruction Design Checklist** with the class (5 min):

1. **Separate rules from material:** Label what is instruction and what is source, and give every source an ID.
2. **Examples illustrate; they don't define:** Use more than one example where variety matters, and say what not to copy from them.
3. **Every form needs a way out:** Include "none," "unclear" or "not found," and require exact text with a location wherever a field claims to quote.
4. **Evidence before verdict, then your own check:** Require the evidence step first, and spot-check it yourself. The evidence step is still model output.

### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: three lines of instructions (7 min).** For a real task in any course this week, write three lines (no code needed):

1. **Role and limits:** What is the model doing, and what is it clearly not doing?
2. **Answer format with a way out:** What fields or columns will you require, including a "not found" or "unclear" option?
3. **Evidence step and your check:** What must it show before concluding, and which items will you check yourself?

**Bridge to Week 4 (3 min).** Return to Case 3. The design worked, but the student pasted two letters from a family archive, shared with her under a confidentiality agreement, into a commercial chatbot running on a company's computers. Ask: where did those letters go, who can see them, and under what terms? Next week opens Module 2 with a question students rarely ask: does the model have to run on someone else's computer? We will compare closed commercial models with open models that can run on your own machine.

**Closing bridge question:** Where did the confidential letters go, and does a model have to run on someone else's computer?

## Sources

- Anthropic. "Prompt engineering overview." Claude documentation. https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview (accessed 2026-11-16). Background on system prompts, examples, tags and structured outputs.
- U.S. Department of State. "Washington Conference Principles on Nazi-Confiscated Art" (1998). https://www.state.gov/washington-conference-principles-on-nazi-confiscated-art/ (accessed 2026-11-16).
