# Week 3 Development Record

Full record of how the current Week 3 lesson was produced: every filled prompt (generation, audit and, from edition 2026-draft-3, the plain-language rewrite), the research notes, the audit findings and the latest draft before its audit. The final lesson is in the Week 03 Lesson Plan document.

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


## Prompt: 03-d3-rewrite-prompt


You are revising one week of the 60-minute university lesson plan for "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts" for the Wilmington College Honors 15-week edition (2026-draft-3).

#### Source
- The current Instructor Guide for this week: content/weeks/week-03/lesson.md (edition 2026-draft-2, v2).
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
- **Week 3 (Draft 3): Writing Instructions You Can Check**
- **Syllabus entry:** **Week 3. Writing Instructions You Can Check.** System prompts, examples, rules and a set format for the answer. Goals: write instructions with labeled sections and a required format, so a model's work can be checked; require the model to show its work before its final answer.
- **Incoming bridge (from the previous week):** How could you design instructions that make a model show what it used before it answers?
- **Week-specific changes:** Week 3 teaches prompt, system prompt and checkpoint. Replace 'harness', 'few-shot', 'structured outputs', 'tagged sections', 'intermediate validation' and 'constrain' (verb). Title becomes 'Writing Instructions You Can Check'. Opens with the Week 2 bridge.

Output the complete revised Instructor Guide.


## Prompt: 04-d3-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.

[ADDED 2026-draft-3] Also check the draft against the approved course word list (content/lexicon/lexicon.json, checked by scripts/lint_lexicon.py): no replaced terms in student-facing text, kept terms defined at first use, and every week reference renumbered for the 15-week schedule.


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


## Audit findings (Draft 3 plain-language rewrite)


## Week 3 audit (Draft 3)

1. **Pacing: Part 2A now defines four terms in 5 minutes** (prompt, system prompt, labeled sections, checkpoint), because the word list assigns prompt, system prompt and checkpoint to Week 3. **Fix:** an instructor note says "prompt" needs only a sentence, and puts the time on the system prompt and the checkpoint.
2. **Prerequisite leak: "provenance".** It is taught in Week 10 but is the subject of Case 3. **Fix:** the case title changed from "The Provenance Gate" to "The Ownership Record", and the term is glossed in the case ("the record of who owned it, and when"). Art history students will know the word already.
3. **Plain language.** "Harness" became "instructions and checks" throughout student text, with the research term kept once in an instructor note. "Few-shot", "structured output", "schema" and "validation step" were replaced with "examples", "a set format", "form" and "evidence step". "Deterministic" is now explained ("always the same") and corrected. Checklist renamed "Instruction Design Checklist"; item 3 became "Every form needs a way out".
4. **Obvious lab examples: a pattern across Weeks 1–3.** In each week, Case 3 is the deliberate design with one hidden flaw. Students may learn to expect it. Here the setup already says every design "caused a problem, revealed one, or hid one", and Case 3 carries two problems (a wrong page and the confidentiality issue), so no change this week. *Course-wide note:* later weeks should vary which case is the strongest.
5. **Liberal arts depth.** Census categories and the sociology of bureaucracy stay in Part 2D, in plain words. Kept.
6. **Facts and sources.** The 1998 Washington Conference Principles and the prompt-engineering documentation are unchanged from Draft 2.


## First draft (v3)


## Week 3: Writing Instructions You Can Check

### Session title options

**Primary (syllabus):** Writing Instructions You Can Check

**Alternatives:**

- Seminar: Writing the Job Description
- LMS module: Week 3: System Prompts, Examples and Set Formats
- Discussion-led: Perfectly Formatted, Quietly Wrong
- Short form: Show Your Evidence First

### Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | Return to the Week 2 archive case: the student couldn't see what the model used. Today is about instructions that make the work visible |
| 0:10–0:25 | 15 min | 2. New Ideas | System prompts, labeled sections, examples, "don't" rules, a set format for the answer, and an evidence step |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs examine three instruction designs (15 min), then build an Instruction Design Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Draft three lines of instructions for a real task; preview Week 4 |

### Detailed instructor guide

#### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Turn the Week 2 bridge into today's design problem, and close Module 1 by moving from what the model does to how we instruct it.

**Return to the bridge (4 min).** Read last week's closing question: *How could you design instructions that make a model show what it used before it answers?* Take answers. Most will be single sentences a student would type into a chat box. Write two or three on the board.

**Name the shift (3 min).** A chat message is a request. Today is about designing what surrounds the request: standing instructions, examples, a required format and points where the work is checked. Keep the stance from Weeks 1 and 2: when an output goes wrong, ask what in the design allowed it, not who was careless.

**Place the week (3 min).** This closes Module 1. Week 1 asked who should do the thinking; Week 2 asked what the model does with what it is given; Week 3 asks how to instruct it so its work can be checked. Module 2 then asks where models run and what happens when they act on their own.

#### Part 2. New Ideas: Requests, Instructions and Forms (15 minutes)

**Objective:** Name the parts of well-designed instructions, and be precise about what each part can and can't guarantee.

**A. Three parts of instructions and checks (5 min)**

- A **prompt** is the instruction you give an AI tool. A **system prompt** is a set of standing instructions the tool follows in every reply: the model's role, the scope of the task, and the rules, including Week 1's "don't" rules. Labels such as `<instructions>`, `<sources>` and `<question>` mark **labeled sections**. They keep the rules apart from the material being worked on, so neither the model nor the reader confuses the two.
- **Examples.** One or more worked examples of an input and the answer you want. Examples are powerful because the model imitates them. That is also their risk.
- **A set format and an evidence step.** A fixed format for the answer, such as a table with set columns or a form with named fields, plus a step the model must complete before concluding, such as listing its evidence with locations. That step is a **checkpoint**: a point where a person reviews the work before it continues.

Together, these make up the model's **instructions and checks**: everything around a request that shapes how the model works.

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

#### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Find where an instruction design caused, revealed or hid an error, and turn what you find into design criteria.

**Setup (2 min).** Pairs. Tell students: "All three students designed their instructions carefully. Find where the design itself caused a problem, revealed one, or hid one."

##### Lab handout (constructed for teaching)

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

##### Pair discussion (13 min)

1. **Case 1:** The rubric never says where a thesis should appear. Where did the scoring standard actually come from, and what two changes to the prompt would you make?
2. **Case 2:** Every answer filled in the form correctly. What did the form fail to guarantee, and what in the form pushed the model to code a procedural speech as "economic"?
3. **Case 3:** Why might the GAP row be the most valuable line in the answer? The design required evidence before conclusions; why was her spot check still necessary?

##### Whole-class checklist (10 min)

Debrief each case for about a minute and a half (5 min) using the key, then build the **Instruction Design Checklist** with the class (5 min):

1. **Separate rules from material:** Label what is instruction and what is source, and give every source an ID.
2. **Examples illustrate; they don't define:** Use more than one example where variety matters, and say what not to copy from them.
3. **Every form needs a way out:** Include "none," "unclear" or "not found," and require exact text with a location wherever a field claims to quote.
4. **Evidence before verdict, then your own check:** Require the evidence step first, and spot-check it yourself. The evidence step is still model output.

#### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: three lines of instructions (7 min).** For a real task in any course this week, write three lines (no code needed):

1. **Role and limits:** What is the model doing, and what is it clearly not doing?
2. **Answer format with a way out:** What fields or columns will you require, including a "not found" or "unclear" option?
3. **Evidence step and your check:** What must it show before concluding, and which items will you check yourself?

**Bridge to Week 4 (3 min).** Return to Case 3. The design worked, but the student pasted two letters from a family archive, shared with her under a confidentiality agreement, into a commercial chatbot running on a company's computers. Ask: where did those letters go, who can see them, and under what terms? Next week opens Module 2 with a question students rarely ask: does the model have to run on someone else's computer? We will compare closed commercial models with open models that can run on your own machine.

**Closing bridge question:** Where did the confidential letters go, and does a model have to run on someone else's computer?

### Sources

- Anthropic. "Prompt engineering overview." Claude documentation. https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview (accessed 2026-11-16). Background on system prompts, examples, tags and structured outputs.
- U.S. Department of State. "Washington Conference Principles on Nazi-Confiscated Art" (1998). https://www.state.gov/washington-conference-principles-on-nazi-confiscated-art/ (accessed 2026-11-16).


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 9 findings, including a factual correction ('deterministic'), a live rewrite of Week 2's case, an instructor key, a flaw added to the model-good case, and a lab-based bridge.
- **v3**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Draft 3 plain-language rewrite for the 15-week Honors edition.
  - All student-facing text rewritten in plain language against the approved word list (0 replaced terms; reading level grade 8.3).
  - Title: 'Writing Instructions You Can Check'. 'Harness' becomes 'instructions and checks'; 'few-shot', 'structured output', 'schema' and 'validation step' replaced.
  - Defines prompt, system prompt and checkpoint (the word list assigns them to Week 3).
  - Case 3 renamed 'The Ownership Record' with a gloss for provenance (taught in Week 10).
  - Checklist renamed 'Instruction Design Checklist'; item 3 'Every form needs a way out'.
  - Audit fixes: instructor pacing note for Part 2A; course-wide note to vary which lab case is strongest.
