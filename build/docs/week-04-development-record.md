# Week 4 Development Record

Full record of how the current Week 4 lesson was produced: the filled generation and audit prompts, the research notes, the audit findings and the first draft. The final lesson is in the Week 04 Lesson Plan document.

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
- **Incoming Bridge from Last Week:** Where did the confidential letters go, and does a model have to run on someone else's computer?
- **Prior Checklists Established:** Week 1: Computation vs. Human Judgment: Accountability; Productive Friction; Conflict vs. Structure; Negative Constraints | Week 2: Context Economy: Relevance over Volume; Position; The Probable vs. the Particular; Deliberation Matched to the Task | Week 3: Harness Design: Separate rules from material; Examples illustrate, not define; Every schema needs an exit; Evidence before verdict
- **Case Topics Already Used (Do Not Repeat):** Sophocles, Antigone; Causes of the 1848 revolutions; Definitions of liberty in primary sources; Factory-closure oral-history interviews; 1810s Quaker merchant letter (constructed); Hume, Enquiry, Section IV Part II; Peer essay feedback with a rubric (education, writing); Framing in legislative floor speeches on a farm bill (political science); Provenance of a 19th-century painting with a 1938-1946 gap (art history)

#### Target Session Specification
- **Week & Title:** Week 4: The Open-Weights Revolution & Local Infrastructure
- **Syllabus Focus:** Closed commercial frontier models vs. open-weights architectures; cloud APIs vs. local edge execution.
- **Session Goals:** (1) Evaluate latency, token costs, security/privacy, and hardware constraints of running models locally vs. cloud endpoints. (2) Understand model distillation: how small open models replicate frontier reasoning for domain-specific deployment.

- **Prerequisite boundary:** Do not require persistent agents (Week 5), self-correcting loops (Week 6), energy or carbon accounting (Week 7), or national strategy comparisons (Week 8). Cost may be discussed in money and time only.

Generate the complete Session Title Options, 4-Row Overview Table, and Detailed Instructor Guide.


## Prompt: 02-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.


## Research notes


## Week 4 research notes

- Open vs. closed gap, mid-2026: secondary summaries of Epoch AI's Capabilities Index and the Artificial Analysis Intelligence Index report the best open-weights models roughly six points behind the closed frontier, down from about thirteen a year earlier (AI2Work, Aug 11, 2026). Snapshot only; verify against the primary indexes before teaching.
- Leading open-weights releases in 2026 come mostly from Chinese labs (Qwen, DeepSeek, Kimi, GLM); OpenAI's gpt-oss family (August 2025, Apache 2.0) is the most prominent US release; licenses vary (Apache 2.0, MIT-style, Llama community license) (Ertas, 2026).
- Quantization arithmetic: 4-bit = 0.5 bytes per parameter; 8B parameters is about 4 GB of weights plus overhead; 120B is about 60 GB. Computed, not sourced.
- Distillation: standard technique (Hinton, Vinyals and Dean, "Distilling the Knowledge in a Neural Network," 2015).


## Audit findings


## Week 4 stress-test audit of draft v1

### Sourcing and prerequisite leaks

1. **Part C previews Week 8 and is unsourced.** v1 states that Chinese labs release most top-ranked open models, which is a national-strategy observation scheduled for Week 8, and gives no sources for any 2026 capability claim, violating the sourcing rule. **Fix:** keep one hedged, sourced sentence on the narrowing gap; mention which labs lead only as a fact to return to in Week 8, without analysis; add a Sources section.

### Pacing realism

2. **Part A is six definitions with nothing to look at.** **Fix:** add a one-minute board calculation that makes quantization concrete: at 4-bit precision a weight takes half a byte, so an 8-billion-parameter model needs roughly 4–5 GB of memory and fits on a laptop, while a 120-billion-parameter model needs about 60 GB and does not.
3. **Block 1 does not reconcile with Week 3.** **Fix:** add one line: a harness still applies wherever the model runs; today changes the machine, not the instructions.

### Liberal arts depth

4. **"Open" is treated only technically.** Humanities students know "open access" and "open archives," which promise availability to readers. Open weights promise availability of the model, not of the training data and not privacy for users. **Fix:** add this distinction to Part A as a short discussion prompt.
5. **The research-ethics stakes are implicit.** Case 1 involves a review-board protocol and Case 2 letters naming living people. **Fix:** in the key, connect Case 1 to informed consent (participants agreed to specific handling of their words) and Case 2 to archival privacy practice for third parties named in donated papers.

### Overly obvious examples

6. **Case 2's argument is a strawman.** "It's open, so nothing is hidden" is easy to reject. **Fix:** make the club diligent in the wrong place: they read and documented the model's open license in their project plan, but the hosting service's retention terms were on a separate page nobody read.

### Bridge

7. **The bridge is not drawn from the lab.** **Fix:** extend Case 3: the department now wants the tagging pipeline to run every night on newly scanned charters and email results to faculty without anyone pressing enter. Close on what changes when a model no longer waits for a person.


## First draft (v1)


## Week 4: The Open-Weights Revolution & Local Infrastructure

### Session title options

**Primary (syllabus):** The Open-Weights Revolution & Local Infrastructure

**Alternatives:**

- Seminar: Whose Computer Is Thinking?
- LMS module: Week 4: Open Weights, Local Models and Distillation
- Discussion-led: Open Is Not the Same as Private
- Short form: Where the Model Runs

### Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | The confidential letters from Week 3; open Module 2 |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | Closed and open-weights models; cloud, third-party hosting and local execution; quantization and distillation |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three deployment choices (15 min), then a Deployment Fit Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | Choose where a real task should run; preview Week 5 agents |

### Detailed instructor guide

#### Block 1. Continuity, Framing & Norms (10 minutes)

**Objective:** Turn the Week 3 bridge into the module's opening question.

- Read the bridge: where did the confidential letters go, and does a model have to run on someone else's computer? Take answers (4 min).
- Explain that Module 2 is about architecture: where models run (this week), how they act on their own (Week 5), and how they correct themselves (Week 6) (3 min).
- Note that this is not a lecture on which companies to trust. It is about matching where a model runs to what the task needs (3 min).

#### Block 2. Conceptual Framing: Where the Model Runs (15 minutes)

**Part A. Terms (6 min)**

- **Weights:** the learned numbers that make up a trained model. Whoever holds the weights can run the model.
- **Closed model:** the developer keeps the weights and offers access through its own app or API.
- **Open-weights model:** the developer publishes the weights for download under a license. This is not the same as open source: training data and code are often not released, and licenses vary.
- **Local inference:** running a model on your own hardware, so prompts never leave your machine.
- **Quantization:** storing weights at lower precision so a model fits on smaller hardware, with some loss of quality.
- **Distillation:** training a smaller "student" model on the outputs of a larger "teacher" model, so the student imitates the teacher's behavior on a range of tasks at a fraction of the size.

**Part B. Three ways to run a model (6 min)**

| Dimension | Closed model, developer's cloud | Open weights, third-party host | Open weights, your own machine |
|---|---|---|---|
| Capability | Highest at the frontier | Near frontier for the largest models | Limited by your hardware |
| Where your text goes | Developer's servers, under its terms | The host's servers, under the host's terms | Nowhere |
| Cost | Per token or subscription | Usually cheaper per token | Hardware and time |
| Control | Developer can change the model | Depends on host | Version fixed; you control it |
| Who is accountable | Developer | Host and developer | You |

**Part C. The state of play (3 min)**

Open-weights models have closed much of the gap with closed models in 2026. Trackers report the best open models a few points behind the closed frontier on composite capability indexes, and Chinese labs (Alibaba's Qwen, DeepSeek, Moonshot's Kimi, Zhipu's GLM) now release most of the top-ranked open models.

#### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Setup (2 min).** Pairs. "Each student chose where to run a model for a reason. Decide whether the choice fit the task."

##### Lab handout (constructed for teaching)

**Case 1. The Field Notes**

> An anthropology student has 25 interview transcripts from a community study. Her research protocol, approved by the college's review board, says data must stay on encrypted devices she controls. Many interviews switch between Spanish and English mid-sentence. She installs a small open-weights model (about 8 billion parameters, quantized to fit her laptop) and asks it to summarize each interview's main themes. The summaries are fluent. Comparing three with her own notes, she finds that idioms and jokes in Spanish were either dropped or summarized literally, and one participant's ironic remark about the clinic was summarized as praise.

**Case 2. The Open Archive Project**

> A history club is transcribing and summarizing a town's 19th-century newspapers, plus letters donated by local families that mention living descendants by name. To save money, they use an inexpensive cloud service that hosts a large open-weights model. One member argues it is the ethical choice: "It's open, so nothing is hidden." The service's terms allow it to retain prompts for 30 days for abuse monitoring and to use them to improve its service.

**Case 3. The Distilled Specialist**

> A classics student is tagging grammatical forms in a corpus of 600 medieval Latin charters. The department runs a small model distilled from a large model and tuned for Latin morphology on lab computers. Before running the full corpus, she tests it on 50 lines that a faculty member has already tagged by hand. Errors are 6%, concentrated in abbreviated words. She runs the full corpus locally, has every abbreviated word reviewed by hand, and uses a large cloud model only for questions about published, public-domain editions. Reviewing the test errors, she notices that the cloud model makes the same mistake on one regional abbreviation that the small model does.

**Instructor key (not on the handout)**

- **Case 1. Privacy solved, capability ignored.** Running locally satisfied the protocol, but a small, quantized model is weaker at code-switching, irony and idiom. The local choice was right; the failure was treating it as sufficient without checking where its weaker capability matters.
- **Case 2. Open weights is not private hosting.** Whether text is retained depends on where the model runs and the host's terms, not the license on the weights. The donated letters name living people.
- **Case 3. Fit, measured.** She measured the error rate on a gold-standard sample, kept human review where errors concentrate, and matched deployment to privacy needs. The shared mistake shows distillation can inherit the teacher's blind spots.

##### Pair discussion (13 min)

1. **Case 1:** Was running the model locally the right decision? What did the student fail to check?
2. **Case 2:** What is wrong with "it's open, so nothing is hidden"? What would you need to know before sending the letters?
3. **Case 3:** What did the 50-line test reveal that a general benchmark could not? Why does the shared mistake matter?

##### Whole-class synthesis: Deployment Fit Checklist (10 min)

Debrief (5 min), then build the checklist (5 min):

1. **Data first:** What obligations attach to this text, and where is it allowed to go?
2. **Host, not license:** Who runs the model, and what do their terms say about retention and training?
3. **Capability where it matters:** Test the model on a small sample of your own material, especially the hardest parts.
4. **Inheritance:** A small or distilled model inherits its teacher's blind spots; check them.

#### Block 4. Exit Ticket & Week 5 Bridge (10 minutes)

**Exit ticket (7 min).** For a real task:

1. **Data obligations:** What rules or expectations attach to the material?
2. **Where it should run:** Closed cloud, hosted open weights, local, or no AI? Why?
3. **Sample test:** What small sample will you check first?

**Bridge (3 min).** In every case so far, a student pressed enter and waited. Next week: agents that keep working after you close the laptop.


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 7 findings, including sourcing, removal of a Week 8 preview, a quantization calculation, research-ethics depth, a less obvious Case 2, and a lab-based bridge.
- **v3**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Forward reference updated for the redesigned Week 8.
  - Removed the forward reference to national strategies; Week 8 now returns to model origin as a selection constraint and to evaluating fit.
  - Reason: Instructor decision, 2026-11-22: Week 8 redesigned around evaluations for model selection (2026-draft-2).
