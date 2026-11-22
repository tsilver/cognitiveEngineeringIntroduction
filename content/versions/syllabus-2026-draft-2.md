---
title: "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts"
edition: 2026-draft-2
status: draft
asOf: 2026-11-22
---

# Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts

Wilmington College Honors Program. Draft edition 2026-draft-2 (revised 2026-11-22). Items marked **[PLACEHOLDER]** are proposals for the instructor to confirm or replace.

## Course description

Most people meet AI as an oracle: you ask, it answers, and the fluency of the answer stands in for its truth. This seminar trains a different habit. Students learn to treat AI as a task-proportional cognitive partner, deciding deliberately which parts of an inquiry stay human, which can be delegated, and how every delegated output will be checked.

The course moves from the mechanics of how language models produce text, through the rise of always-on autonomous agents, to the economic and environmental costs of AI and the evidence needed to choose a model proportionate to a task, and finally to governance and personal workflow design. All examples are drawn from humanities and social science work: interpreting texts, weighing historical evidence, reasoning about ethics and policy.

## Learning outcomes

By the end of the course, students will be able to:

1. Explain, in non-technical terms, how language models generate text and why that process produces fluent errors.
2. Apply criteria for allocating work between human judgment and computation, and defend those choices.
3. Design instructions and workflows that constrain AI tools and make their intermediate work inspectable.
4. Analyze the permission models, failure modes and self-correction loops of autonomous agents.
5. Design a small task evaluation to choose a proportionate model, weighing quality against environmental, economic, privacy and origin constraints.
6. Assemble and defend a personal "Deliberate AI Toolkit" that documents tool choices, constraints and audit steps.

## Format

The seminar meets once a week for 60 minutes over 12 weeks, with an assumed enrollment of 12 students. **[PLACEHOLDER: meeting day, time and room.]** Every session follows the same four-block structure:

| Time | Block | What happens |
|---|---|---|
| 0:00–0:10 | 1. Continuity, Framing & Norms | Connect to last week's closing question and place the day in the course arc |
| 0:10–0:25 | 2. Conceptual Framing | Short lecture with core terms and a comparison table |
| 0:25–0:50 | 3. Applied Lab & Synthesis | Pair critique of three realistic cases, then a class-built checklist |
| 0:50–1:00 | 4. Exit Ticket & Bridge | Apply the day's checklist to your own work; preview next week |

## AI use policy

AI tools are neither banned nor treated as autopilots in this course. You may use them on any assignment, provided you document how you used them: what you asked, what constraints you set, what you rejected, and how you checked the output against sources. Undocumented use is treated as a gap in the work, the same way an uncited quotation would be. The goal of the documentation is to make your reasoning visible, not to police you.

## Assessment [PLACEHOLDER]

| Component | Weight | Description |
|---|---|---|
| Lab participation | 15% | Preparation for and contribution to the weekly pair labs and class synthesis |
| Exit tickets | 15% | Eleven weekly 3-line applications of the session's checklist (lowest two dropped) |
| AI Process Log | 20% | A running record of AI use in this and other courses, reviewed at Weeks 4, 8 and 11 |
| Analytical brief | 20% | A 1,500-word analysis of one autonomous-agent product, one AI policy, or a model-selection evaluation of your own, due after Week 8 |
| Capstone: Deliberate AI Toolkit and defense | 30% | A documented personal workflow with an audit rubric (Week 11), defended in Week 12 |

**[PLACEHOLDER: late-work policy, attendance policy, accessibility statement, and Honors Program requirements.]**

## Course schedule

### Module 1: Foundations of Cognitive Engineering & Model Mechanics

**Week 1. Beyond the Oracle: Foundations of Cognitive Engineering.** What cognitive engineering is; biological cognition compared with statistical token generation; cognitive proportionality. Goals: formulate criteria for when a task needs computation and when it needs human judgment; audit chatbot interactions for quiet losses of agency.

**Week 2. Under the Hood: Tokens, Context Economics & Inference Scaling.** Tokens, next-token prediction, attention and context windows; what pretraining scale and test-time reasoning can and cannot do. Goals: relate the amount and placement of context to output reliability; compare extended reasoning at answer time with knowledge built in during training.

**Week 3. Interface Design: From Prompt Engineering to System Harnesses.** System prompts, examples, constraints and structured outputs. Goals: write instructions with explicit structure (tagged sections, required output formats) that make a model's work checkable; require intermediate validation before a final answer.

### Module 2: Architectures of Autonomy & Self-Correction

**Week 4. The Open-Weights Revolution & Local Infrastructure.** Closed commercial models compared with open-weights models; cloud services compared with local execution. Goals: weigh cost, privacy, speed and hardware limits; understand how distillation lets small models imitate larger ones for specific tasks.

**Week 5. Always-On Agents: Muse, Dots, and Grok Bot.** The move from single-turn chat to persistent agents that keep working in the background. Goals: compare three 2026 products as of the course date: Meta's Muse (a consumer agent running in its own secure cloud computer, with a separate approval agent that reviews actions before they reach the internet), OpenAI's Dots (always-on agents inside ChatGPT that work across thousands of connected apps) and xAI's Grok Bot (named "teammate" agents, each with its own cloud computer, that can learn a task by watching a person do it once); analyze when an agent may act alone and when a human must approve.

**Week 6. Self-Improving Feedback Loops & Agentic Orchestration.** How a single agent plans, uses tools and critiques its own work. Goals: diagram a generator, critic and refiner loop; identify where a self-correcting loop stalls, circles or amplifies its first mistake. Auditing full multi-agent traces is left to Week 9.

### Module 3: Proportionality & Model Selection

**Week 7. Compute Proportionality & "Green AI."** Matching model size and reasoning effort to the task; energy use and carbon intensity. Goals: contrast brute-force scaling with efficient models; estimate the environmental cost of always-on agents. This week extends Week 1's cognitive proportionality to compute.

**Week 8. Right-Sizing the Model: Evaluations for Proportional Choice.** Choosing among a local open-weights model, an open-weights model on a cloud host and a large commercial model by evidence. Goals: design a small evaluation on your own material (test items, rubric, human scoring) and use it to choose the smallest adequate option; explain why leaderboard rank may not predict fitness for a task and how judge models can be biased; weigh results against cost, energy, privacy, license and origin. A short segment places model origin in context: how US and Chinese policy and economic settings shape which models are offered, and why institutions may restrict by origin or data jurisdiction.

### Module 4: Governance, Auditing & Agentic Responsibility

**Week 9. Agentic Failure Modes, Drift & Compounding Vulnerabilities.** Hallucination, drift and cascading failure in multi-step and multi-agent work. Goals: audit an agent's execution trace to find the root error; design containment for errors that spread between agents.

**Week 10. Governance, Agent Identity & Societal Implications.** Data rights, training consent, labor effects and verifying who (or what) is acting online. Goals: analyze proof-of-human and agent-attribution proposals; evaluate the effect of agentic automation on knowledge work, including the Jevons paradox.

### Module 5: Applied Synthesis & Evaluation

**Week 11. Designing a Deliberate Cognitive Engineering Workflow.** Combining tool choice, privacy safeguards and proportional compute into one workflow. Goals: build an end-to-end research workflow with explicit human checkpoints; write an audit rubric for it. Capstone toolkit due.

**Week 12. Capstone Portfolio Defense & Future Horizons.** Students defend their toolkits, then the class looks ahead five to ten years. Because a 60-minute session cannot hold twelve sequential defenses, this session uses a gallery format **[PLACEHOLDER]**: three 13-minute rotations in which four students defend at stations while classmates and the instructor rotate with a shared rubric, followed by a 15-minute discussion of capability horizons and human cognitive agency.

## Note on currency

Weeks 4–10 discuss products and policies that change month to month. Descriptions are accurate as of the edition date and are re-checked before each session.
