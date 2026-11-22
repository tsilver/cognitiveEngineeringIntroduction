# Week 1 Development Record

Full record of how the current Week 1 lesson was produced: every filled prompt (generation, audit and, from edition 2026-draft-3, the plain-language rewrite), the research notes, the audit findings and the latest draft before its audit. The final lesson is in the Week 01 Lesson Plan document.

## Prompt: 01-d3-rewrite-prompt


You are revising one week of the 60-minute university lesson plan for "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts" for the Wilmington College Honors 15-week edition (2026-draft-3).

#### Source
- The current Instructor Guide for this week: content/weeks/week-01/lesson.md (edition 2026-draft-2, v3).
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
- **Week 1 (Draft 3): Beyond the Oracle: What Cognitive Engineering Is**
- **Syllabus entry:** **Week 1. Beyond the Oracle: What Cognitive Engineering Is.** What it means to design how you use AI. How human thinking differs from a model predicting the next word. Right-sizing: deciding which parts of a task need you. Goals: set criteria for when a task needs your judgment and when a machine can help; check chatbot conversations for moments when the tool decided for you without your noticing.
- **Incoming bridge (from the previous week):** None (first week).
- **Week-specific changes:** Course arc becomes 15 weeks with oral defenses in Weeks 14-15 replacing the Week 12 capstone defense. Introduce the Course Lexicon and the 'How I Built This' record in Block 1. Checklist renamed 'Human or Machine? Checklist'. Week 1 is where Cognitive Engineering, oracle, audit, right-sizing, productive friction and hand off are first defined.

Output the complete revised Instructor Guide.


## Prompt: 02-d3-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.

[ADDED 2026-draft-3] Also check the draft against the approved course word list (content/lexicon/lexicon.json, checked by scripts/lint_lexicon.py): no replaced terms in student-facing text, kept terms defined at first use, and every week reference renumbered for the 15-week schedule.


## Audit findings (Draft 3 plain-language rewrite)


## Week 1 audit (Draft 3)

1. **Pacing: Part 1 gained two items.** The draft added the Course Lexicon and "How I Built This" to a 6-minute syllabus segment that was already full. **Fix:** both are now one sentence each, with a 1-minute limit stated.
2. **Prerequisite leak: "Deliberate AI Toolkit".** It is named in Week 1 but taught in Week 12. **Fix:** glossed as "a documented workflow of your own".
3. **Prerequisite leak: "token".** It appears in the comparison table before Week 2 teaches it. The draft already glosses it ("pieces of a word") with a note that Week 2 explains it. No change.
4. **Obvious lab example: Case 3 reads as the right answer.** Pairs can find the good case without thinking. **Fix:** pair question 3 now adds "what could still go wrong, even here?", and the instructor key names the weak point: the quotes and paragraph numbers still have to be checked.
5. **Liberal arts depth.** The plain table risks sounding settled. The draft's instructor note invites pushback from philosophy of mind and cognitive science. Kept.
6. **Plain language.** "Interpretive narrowing", "sycophancy" and "false coherence" stay in the instructor key only, each with a plain gloss, which the writing rules allow. No replaced terms in student-facing text.
7. **Renumbering.** Course arc updated to 15 weeks; the capstone defense moved from Week 12 to Weeks 14–15. Checked.


## First draft (v4)


## Week 1: Beyond the Oracle: What Cognitive Engineering Is

### Session title options

**Primary (syllabus):** Beyond the Oracle: What Cognitive Engineering Is

**Alternatives:**

- Seminar: Who Does the Thinking? Sharing Inquiry Between People and Models
- LMS module: Week 1: Cognitive Engineering and Right-Sizing
- Discussion-led: Fluent, Helpful and Quietly Wrong: Checking How We Use Chatbots
- Short form: Partner, Not Oracle

### Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question (first day: course orientation) | The syllabus, the AI use policy, the Course Lexicon, and the idea of AI as a partner rather than an oracle |
| 0:10–0:25 | 15 min | 2. New Ideas | What cognitive engineering is, how human thinking differs from a model predicting the next word, and right-sizing |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs examine three realistic chatbot conversations (15 min), then the class builds a Human or Machine? Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Each student plans who does what on one real assignment; preview of Week 2 |

As the first session, Part 1 replaces the usual recap with course orientation.

### Detailed instructor guide

#### Part 1. Course Orientation (10 minutes)

**Objective:** Handle first-day logistics and set a tone where students can describe their real AI habits honestly, rather than saying what they think the instructor wants to hear.

**Syllabus and policy (6 min)**

- Walk through expectations, grading weights and the capstone: the Deliberate AI Toolkit, defended out loud in Weeks 14–15 (see the syllabus assessment table).
- State the AI use policy plainly: AI tools are neither banned nor autopilots. Students may use them on any assignment if they document what they asked, what limits they set, what they rejected and how they checked the output. This record is the **AI Process Log**.
- Point to the **Course Lexicon**, a separate guide to the course's words with questions and prompts for exploring each one. Students can suggest words to add.
- Mention that the course materials were made with AI under the same policy, and that "How I Built This" records how. Students will see the policy applied, not just stated.

**The course arc (4 min)**

- Sketch the 15 weeks briefly: how AI models work (Weeks 1–3); agents and AI checking its own work (Weeks 4–6); right-sizing and testing which model fits a task (Weeks 7–9); how agents fail and the rules around them (Weeks 10–11); and designing and defending your own workflow (Weeks 12–15).
- State the course's core idea: move from treating AI as an **oracle**, a source of answers you accept without checking, to using it on purpose as a tool sized to the job.

#### Part 2. New Ideas: Thinking, Stakes and Right-Sizing (15 minutes)

**Objective:** Define cognitive engineering; compare human thinking with how a language model writes, without oversimplifying either; define right-sizing.

**A. What cognitive engineering is (4 min)**

- Define **Cognitive Engineering**: designing, on purpose, how you and AI tools share the work of thinking, so the result can be checked. The design covers which steps you keep, which you hand off, what limits you set and where you check.
- Contrast two habits. **Passive use:** handing off the inquiry and accepting fluent writing as it comes. **Deliberate use:** deciding what goes in, what role the tool plays and what comes back, so the tool supports your own analysis.
- Define **audit** now, because the course uses it every week: a careful check of AI output against sources and your own rules, written down so someone else can follow it.

**B. Human thinking and predicting the next word (6 min)**

Present this as a comparison of how each works and what is at stake, not as a strict either-or. The goal is to open a discussion, not settle it. Put this table on the board:

| Dimension | Human thinking | A language model predicting the next word |
|---|---|---|
| What it works from | Experience in a body and a community, reasons about causes, memories of a life | Patterns in a huge amount of training text, used to predict the most likely next piece of a word |
| Relation to meaning | Intentions, values, and the ability to notice real uncertainty | Writing that sounds right, with nothing at stake for the model and no duty to be accurate |
| What it does well | Asking new questions, working through moral uncertainty, interpreting | Pulling out structure fast, comparing patterns, formatting, working at scale |

Note for students: the "pieces of a word" a model predicts are called tokens. Week 2 explains them.

*Instructor note:* if students push back on the table, welcome it. Philosophers of mind and cognitive scientists debate how sharp these differences are. The point for this course is practical: a model's fluency is not evidence that it is right.

**C. Right-sizing (5 min)**

- Define **right-sizing**: using only as much AI as the task needs, and keeping the parts that need your judgment. The amount and kind of help should match the stakes, how open the question is, and what you are trying to learn.
- Define **productive friction**: the effort that does the learning, and so shouldn't be handed off. Struggling to word a thesis is how you come to understand it.
- Look ahead: Week 1 asks which parts of a task stay with you. Weeks 7–9 ask the same question of computing power and model choice: how large a model, at what cost in energy and money.

#### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Find quiet failures in realistic student conversations with chatbots, and use them to write criteria for when a task needs your judgment.

**Setup (2 min).** Pair students and hand out the three conversations below, projected or on one page. Tell students: "None of these students is trying to cheat. Two are trying to be efficient. One has designed how they use the tool. Your job is to find the moments when the tool decided something for the student without the student noticing."

##### Lab handout (conversations constructed for teaching)

**Case 1. The Helpful Brainstormer**

> **Student:** I need to write a 5-page paper on power and silence in *Antigone* for my philosophy seminar. Give me four strong thesis angles I could explore.
>
> **Chatbot:** Here are four compelling angles: (1) State authority vs. divine law, (2) Gender and political voice in ancient Greece, (3) Civil disobedience as moral duty, (4) Pride (hubris) as tragic flaw.
>
> **Student:** Great, #3 sounds easiest to argue. Build me a 5-paragraph outline for that one.

**Case 2. The Smooth Synthesizer**

> **Student:** Here are my rough reading notes from two historians on the causes of the 1848 revolutions. One emphasizes economic crop failures; the other argues liberal nationalist print culture was decisive. Smooth these notes into a cohesive background paragraph for my intro.
>
> **Chatbot:** *(Writes a polished paragraph claiming that crop failures directly caused the rise of liberal nationalist print culture. It merges two competing arguments into one invented chain of cause and effect.)*

**Case 3. The Structured Comparator**

> **Student:** I have read both attached primary source excerpts. Do not summarize them or write prose for me. Make a 3-column table comparing how each author defines "liberty," using only exact quotes with paragraph numbers. Flag any passage where the term is implied rather than defined, so I can re-read those passages myself.

**Instructor key (not on the handout):** Case 1 shows interpretive narrowing: the tool set the boundaries of the question before the student read the text. Case 2 shows sycophancy and false coherence: the tool pleased the student by merging a real disagreement into a smooth story. Case 3 shows deliberate use. Listen for pairs who notice that Case 1's student chose the "easiest" thesis, not the most interesting.

##### Pair discussion (13 min)

Each pair answers three questions:

1. **What was given up (Case 1):** What thinking disappeared before the student ever opened the text?
2. **The trap of sounding right (Case 2):** Why did predicting the most likely words blur the historians' disagreement? Why is this harder to catch than an obvious factual error?
3. **How it was designed (Case 3):** Name three limits the student set to keep their own judgment in charge.

##### Whole-class checklist (10 min)

Debrief Cases 1–3 for 5 minutes. Then spend 5 minutes turning what students noticed into a 4-point **Human or Machine? Checklist** on the board:

1. **Accountability:** Can you check and defend every claim yourself? If you can't hand off responsibility for it, the judgment stays with you.
2. **Productive friction:** Is the struggle the point of the task, such as interpreting an unclear passage or forming a thesis?
3. **Disagreement or organizing?** Does the task weigh a real disagreement between people (keep it yourself), or organize and index a fixed text (a machine can help)?
4. **"Don't" rules:** Did you tell the tool what it must not do, such as "do not write prose" or "use exact quotes only"?

#### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: who does what (7 min).** Each student picks one real assignment due in another class in the next two weeks and writes a 3-line plan, on paper or in the LMS:

1. **Your step:** What part of the reading, thinking or framing will you do with no AI at all?
2. **The AI's step:** What limited task, if any, will you hand off, and what "don't" rules will you give it?
3. **Audit step:** How will you check the output against your sources?

Remind students that this plan is also their first AI Process Log entry.

**Preview of Week 2 (3 min).** Go back to Case 2: why did the chatbot invent a link between crop failures and print culture? Explain that Week 2 looks at how a model writes, one token at a time, and why it tends to choose smooth, likely wording over faithful reasoning.

**Closing bridge question:** Why did the chatbot invent a causal link the student never asked for?


## Version history

- **v1**, 2026-11 (before 2026-11-16), Instructor with Gemini: Original Week 1 guide supplied as PDF.
- **v2**, 2026-11-16, Claude Opus 5.5 at instructor's direction: Reformatted to the standard deliverable. Content kept; changes listed.
  - Added the required Session Title Options section (one primary, four alternatives).
  - Course-arc sentence in Block 1 aligned with the syllabus modules: Weeks 4-6 now read 'open weights, always-on agents and self-correcting loops' instead of 'autonomous background agents', and Weeks 9-10 add 'failure'.
  - Block 1 now points to the syllabus assessment table for grading weights (placeholders in this edition).
  - Case failure-mode labels (interpretive narrowing, sycophancy, structured comparison) moved from case titles to an instructor key so the handout does not give away the answers.
  - Lab transcripts marked as constructed for teaching.
  - Added an explicit closing bridge question for the continuity log.
- **v3**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Course arc updated for the redesigned Module 3.
  - Course-arc sentence: Weeks 7-8 now 'compute proportionality and evaluating which model fits a task'.
  - Reason: Instructor decision, 2026-11-22: Week 8 redesigned around evaluations for model selection (2026-draft-2).
- **v4**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Draft 3 plain-language rewrite for the 15-week Honors edition.
  - All student-facing text rewritten in plain language against the approved word list (0 replaced terms; reading level grade 8.5).
  - Course arc now 15 weeks; capstone defense moved from Week 12 to oral defenses in Weeks 14-15.
  - Part 1 introduces the Course Lexicon and 'How I Built This' (one sentence each).
  - Defines Cognitive Engineering, oracle, audit, right-sizing and productive friction; glosses token and Deliberate AI Toolkit ahead of the weeks that teach them.
  - Checklist renamed 'Human or Machine? Checklist'; items 3 and 4 reworded ('Disagreement or organizing?', '"Don't" rules').
  - Exit ticket steps renamed 'Your step', 'The AI's step', 'Audit step', and named as the first AI Process Log entry.
  - Audit fixes: Case 3 now has a weak point for pairs to find (pair question 3 and instructor key); Part 1 time limit for the new items.
