---
week: 1
module: 1
version: v4
status: draft-3-review
edition: 2026-draft-3
title: "Beyond the Oracle: What Cognitive Engineering Is"
---

# Week 1: Beyond the Oracle: What Cognitive Engineering Is

## Session title options

**Primary (syllabus):** Beyond the Oracle: What Cognitive Engineering Is

**Alternatives:**

- Seminar: Who Does the Thinking? Sharing Inquiry Between People and Models
- LMS module: Week 1: Cognitive Engineering and Right-Sizing
- Discussion-led: Fluent, Helpful and Quietly Wrong: Checking How We Use Chatbots
- Short form: Partner, Not Oracle

## Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question (first day: course orientation) | The syllabus, the AI use policy, the Course Lexicon, and the idea of AI as a partner rather than an oracle |
| 0:10–0:25 | 15 min | 2. New Ideas | What cognitive engineering is, how human thinking differs from a model predicting the next word, and right-sizing |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs examine three realistic chatbot conversations (15 min), then the class builds a Human or Machine? Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Each student plans who does what on one real assignment; preview of Week 2 |

As the first session, Part 1 replaces the usual recap with course orientation.

## Detailed instructor guide

### Part 1. Course Orientation (10 minutes)

**Objective:** Handle first-day logistics and set a tone where students can describe their real AI habits honestly, rather than saying what they think the instructor wants to hear.

**Syllabus and policy (6 min)**

- Walk through expectations, grading weights and the capstone: the Deliberate AI Toolkit, a documented workflow of your own, defended out loud in Weeks 14–15 (see the syllabus assessment table).
- State the AI use policy plainly: AI tools are neither banned nor autopilots. Students may use them on any assignment if they document what they asked, what limits they set, what they rejected and how they checked the output. This record is the **AI Process Log**.
- In one sentence each (1 minute in total), point to two documents. The **Course Lexicon** explains the course's words, with questions and prompts for exploring each one; students can suggest words to add. **"How I Built This"** records how the course materials were made with AI under the same policy, so students see the policy applied, not just stated.

**The course arc (4 min)**

- Sketch the 15 weeks briefly: how AI models work (Weeks 1–3); agents and AI checking its own work (Weeks 4–6); right-sizing and testing which model fits a task (Weeks 7–9); how agents fail and the rules around them (Weeks 10–11); and designing and defending your own workflow (Weeks 12–15).
- State the course's core idea: move from treating AI as an **oracle**, a source of answers you accept without checking, to using it on purpose as a tool sized to the job.

### Part 2. New Ideas: Thinking, Stakes and Right-Sizing (15 minutes)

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

### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Find quiet failures in realistic student conversations with chatbots, and use them to write criteria for when a task needs your judgment.

**Setup (2 min).** Pair students and hand out the three conversations below, projected or on one page. Tell students: "None of these students is trying to cheat. Two are trying to be efficient. One has designed how they use the tool. Your job is to find the moments when the tool decided something for the student without the student noticing."

#### Lab handout (conversations constructed for teaching)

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

**Instructor key (not on the handout):** Case 1 shows interpretive narrowing: the tool set the boundaries of the question before the student read the text. Case 2 shows sycophancy and false coherence: the tool pleased the student by merging a real disagreement into a smooth story. Case 3 shows deliberate use, but it is not foolproof: the table is only as good as the quotes and paragraph numbers, which the student still has to check against the excerpts. Listen for pairs who notice that Case 1's student chose the "easiest" thesis, not the most interesting, and for pairs who find Case 3's remaining weak point.

#### Pair discussion (13 min)

Each pair answers three questions:

1. **What was given up (Case 1):** What thinking disappeared before the student ever opened the text?
2. **The trap of sounding right (Case 2):** Why did predicting the most likely words blur the historians' disagreement? Why is this harder to catch than an obvious factual error?
3. **How it was designed (Case 3):** Name three limits the student set to keep their own judgment in charge. Then: what could still go wrong, even here?

#### Whole-class checklist (10 min)

Debrief Cases 1–3 for 5 minutes. Then spend 5 minutes turning what students noticed into a 4-point **Human or Machine? Checklist** on the board:

1. **Accountability:** Can you check and defend every claim yourself? If you can't hand off responsibility for it, the judgment stays with you.
2. **Productive friction:** Is the struggle the point of the task, such as interpreting an unclear passage or forming a thesis?
3. **Disagreement or organizing?** Does the task weigh a real disagreement between people (keep it yourself), or organize and index a fixed text (a machine can help)?
4. **"Don't" rules:** Did you tell the tool what it must not do, such as "do not write prose" or "use exact quotes only"?

### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: who does what (7 min).** Each student picks one real assignment due in another class in the next two weeks and writes a 3-line plan, on paper or in the LMS:

1. **Your step:** What part of the reading, thinking or framing will you do with no AI at all?
2. **The AI's step:** What limited task, if any, will you hand off, and what "don't" rules will you give it?
3. **Audit step:** How will you check the output against your sources?

Remind students that this plan is also their first AI Process Log entry.

**Preview of Week 2 (3 min).** Go back to Case 2: why did the chatbot invent a link between crop failures and print culture? Explain that Week 2 looks at how a model writes, one token at a time, and why it tends to choose smooth, likely wording over faithful reasoning.

**Closing bridge question:** Why did the chatbot invent a causal link the student never asked for?
