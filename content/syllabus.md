---
title: "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts"
edition: 2026-draft-3
track: honors-15wk
status: draft
asOf: 2026-11-22
basedOn: content/versions/syllabus-2026-draft-2.md
---

# Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts

Wilmington College Honors Program. Draft edition 2026-draft-3, Honors 15-week version (revised 2026-11-22). Items marked **[PLACEHOLDER]** are proposals for the instructor to confirm or replace.

## Course description

Most people use AI like an oracle: they ask a question and trust the answer. But an answer that sounds right isn't necessarily right. This seminar builds a different habit. You will learn to use AI on purpose: decide which parts of the work you keep, which you hand off, and how you will check what comes back.

The course starts with how language models write text. It moves on to AI agents that take actions on their own, then to the costs of AI and how to test which model is right for a task. It ends with how agents fail, the rules that govern them, and the design of your own AI workflow, which you defend in an oral examination. All examples come from the humanities and social sciences: reading texts, weighing historical evidence, and reasoning about ethics and policy.

## Learning outcomes

By the end of the course, you will be able to:

1. Explain in plain words how language models write text, and why they can write fluent errors.
2. Decide which parts of a task need your judgment and which a machine can do, and explain why.
3. Write instructions that limit what an AI tool does and make it show its work, so you can check it.
4. Explain what AI agents may do on their own, how they go wrong, and why checking their own work doesn't always fix mistakes.
5. Run a small test on your own material to choose the smallest model that does the job, weighing cost, energy, privacy and where the model comes from.
6. Build your own "Deliberate AI Toolkit", a documented workflow, and defend it out loud by answering questions about your choices and their limits.

## Format

The seminar meets once a week for 60 minutes over 15 weeks, with an assumed enrollment of 12 students. **[PLACEHOLDER: meeting day, time and room.]** Weeks 1–13 follow the same four parts:

| Time | Part | What happens |
|---|---|---|
| 0:00–0:10 | 1. Recap and Today's Question | Pick up last week's closing question and see where today fits |
| 0:10–0:25 | 2. New Ideas | A short talk with the day's key terms and a comparison table |
| 0:25–0:50 | 3. Lab: Try It, Then Build a Checklist | In pairs, examine three realistic cases; then the class builds a checklist together |
| 0:50–1:00 | 4. Exit Ticket and Next Week | Apply the checklist to your own work in three lines; preview next week |

Weeks 14 and 15 are oral defenses (see below).

## Course Lexicon

A separate **Course Lexicon** explains the words this course uses, answers common questions about them, and gives prompts for exploring each idea with an AI tool. It grows during the term. If a word confuses you, suggest it for the lexicon.

## AI use policy

AI tools are neither banned nor treated as autopilots in this course. You may use them on any assignment, provided you document how you used them: what you asked, what constraints you set, what you rejected, and how you checked the output against sources. Undocumented use is treated as a gap in the work, the same way an uncited quotation would be. The goal of the documentation is to make your reasoning visible, not to police you.

The course materials were made with AI under the same policy. The document "How I Built This" records what was asked, what limits were set, what was rejected and how it was checked.

## Assessment [PLACEHOLDER]

| Component | Weight | Description |
|---|---|---|
| Lab participation and peer examining | 15% | Preparation for and contribution to the weekly pair labs, plus the questions you prepare as a peer examiner in Weeks 14–15 |
| Exit tickets | 15% | Thirteen weekly three-line applications of the day's checklist (Weeks 1–13; lowest two dropped) |
| AI Process Log | 15% | A running record of your AI use in this and other courses, reviewed in Weeks 4, 9 and 13 |
| Evaluation report or analytical brief | 20% | A 1,500-word report on the evaluation you run in Week 9, or an analysis of one AI agent product or one AI policy. Due after Week 9 |
| Deliberate AI Toolkit | 15% | Your documented workflow with an audit rubric. Draft due Week 12; final due Week 13 |
| Oral defense | 20% | Defending your toolkit in Week 14 or 15: explaining it, justifying your choices, answering a challenge and naming its limits |

**[PLACEHOLDER: late-work policy, attendance policy, accessibility statement, accommodations for the oral defense, and Honors Program requirements.]**

## Course schedule

### Module 1: How AI Models Work

**Week 1. Beyond the Oracle: What Cognitive Engineering Is.** What it means to design how you use AI. How human thinking differs from a model predicting the next word. Right-sizing: deciding which parts of a task need you. Goals: set criteria for when a task needs your judgment and when a machine can help; check chatbot conversations for moments when the tool decided for you without your noticing.

**Week 2. How a Model Writes: Tokens, Memory Limits and Thinking Time.** Tokens, predicting the next token, attention and the context window. What a model learned before you used it, and what extra thinking time can and can't add. Goals: see how the amount and placement of text you give a model affect how reliable its answer is; compare thinking time with knowledge from training.

**Week 3. Writing Instructions You Can Check.** System prompts, examples, rules and a set format for the answer. Goals: write instructions with labeled sections and a required format, so a model's work can be checked; require the model to show its work before its final answer.

### Module 2: Agents and Self-Checking

**Week 4. Models You Can Run Yourself.** Closed commercial models compared with open models; using a company's service compared with running a model on your own computer. Goals: weigh cost, privacy, speed and hardware limits; understand how distillation lets small models imitate larger ones on specific tasks.

**Week 5. Agents That Keep Working: Muse, Dots and Grok Bot.** The move from single questions to agents that keep working in the background. Goals: compare three 2026 products, as of the course date: Meta's Muse (a consumer agent that runs on its own secure cloud computer, with a separate approval agent that reviews actions before they reach the internet), OpenAI's Dots (always-on agents inside ChatGPT that work across thousands of connected apps) and xAI's Grok Bot (named "teammate" agents, each with its own cloud computer, that can learn a task by watching a person do it once); decide when an agent may act alone and when a person must approve.

**Week 6. When AI Checks Its Own Work.** How one agent plans, uses tools and critiques its own work. Goals: diagram a draft–critique–revise loop; find where such a loop stalls, circles or makes its first mistake worse. Checking the records of several agents working together waits until Week 10.

### Module 3: Right-Sizing and Choosing a Model

**Week 7. Using Only as Much AI as the Job Needs.** Matching model size and thinking time to the task; energy use and carbon per task. Goals: compare making models ever bigger with making them efficient; estimate the environmental cost of always-on agents. This week applies Week 1's right-sizing to computing power.

**Week 8. Right-Sizing the Model: Test Before You Choose.** Choosing by evidence among an open model on your own computer, an open model hosted by a company and a large commercial model. Goals: design a small evaluation on your own material (test items, a rubric, your own scoring) to find the smallest model that does the job; explain why a leaderboard rank may not predict how well a model does your task, and how AI graders can be biased; weigh results against cost, energy, privacy, license and where the model comes from. A short segment looks at where models come from: how US and Chinese policy and economic settings shape which models are offered, and why institutions may restrict models by origin or by which country's laws cover the data.

**Week 9. Run Your Evaluation.** You run the evaluation you designed in Week 8 on material from one of your own courses, then compare results with classmates. Goals: run and score a small evaluation; decide whether a smaller model is good enough and say how confident you are; report what your test can't tell you. Your evaluation can become your Week 9 report.

### Module 4: Failure, Rules and Responsibility

**Week 10. How Agents Fail and How Errors Spread.** Hallucination, drift and cascades in multi-step and multi-agent work. Goals: read an agent's trace to find the first mistake; design ways to stop errors from spreading between agents.

**Week 11. Rules, Identity and Effects on Society.** Data rights, consent to training, effects on work, and knowing whether a person or an agent is acting online. Goals: analyze proof-of-human proposals and proposals for labeling agents; weigh the effect of agents on knowledge work, including the Jevons paradox.

### Module 5: Your Workflow and Its Defense

**Week 12. Designing Your Own AI Workflow.** Combining tool choice, privacy protections and right-sizing into one workflow. Goals: build a research workflow from start to finish with clear human checkpoints; write an audit rubric for it. Toolkit draft due.

**Week 13. Workshop: Peer Review, Practice Questions, Looking Ahead.** Pairs review each other's toolkits and practice answering questions. We discuss why oral examination tests understanding in ways a written product can't, and look ahead five to ten years at what AI may do next and how to keep thinking for yourself. Final toolkit due, so peer examiners can read it before Week 14.

**Weeks 14 and 15. Oral Defenses I and II.** Six students defend their toolkits in each session. Each defense takes 10 minutes: 3 minutes presenting, 5 minutes of questions from two assigned peer examiners and then the instructor, 1 minute for scoring and 1 minute to change over. Each student examines two classmates. The rubric scores four things: explaining the workflow, justifying the choices, answering a challenge and naming its limits. **[PLACEHOLDER: accommodations and an alternative format for students who need one.]**

## Note on currency

Weeks 4–11 discuss products and policies that change month to month. Descriptions are accurate as of the edition date and are re-checked before each session.
