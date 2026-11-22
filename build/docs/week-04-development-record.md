# Week 4 Development Record

Full record of how the current Week 4 lesson was produced: every filled prompt (generation, audit and, from edition 2026-draft-3, the plain-language rewrite), the research notes, the audit findings and the latest draft before its audit. The final lesson is in the Week 04 Lesson Plan document.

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


## Prompt: 03-d3-rewrite-prompt


You are revising one week of the 60-minute university lesson plan for "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts" for the Wilmington College Honors 15-week edition (2026-draft-3).

#### Source
- The current Instructor Guide for this week: content/weeks/week-04/lesson.md (edition 2026-draft-2, v3).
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
- **Week 4 (Draft 3): Models You Can Run Yourself**
- **Syllabus entry:** **Week 4. Models You Can Run Yourself.** Closed commercial models compared with open models; using a company's service compared with running a model on your own computer. Goals: weigh cost, privacy, speed and hardware limits; understand how distillation lets small models imitate larger ones on specific tasks.
- **Incoming bridge (from the previous week):** Where did the confidential letters go, and does a model have to run on someone else's computer?
- **Week-specific changes:** Week 4 teaches closed model, open model (open-weights), weights, quantization and distillation. Replace 'local inference/execution', 'infrastructure' and 'hyperscaler'. Title 'Models You Can Run Yourself'. Module 2 is now 'Agents and Self-Checking'. Forward references to Weeks 7-8 now include Week 9 (Run Your Evaluation). Vary which lab case is strongest (Week 3 audit).

Output the complete revised Instructor Guide.


## Prompt: 04-d3-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.

[ADDED 2026-draft-3] Also check the draft against the approved course word list (content/lexicon/lexicon.json, checked by scripts/lint_lexicon.py): no replaced terms in student-facing text, kept terms defined at first use, and every week reference renumbered for the 15-week schedule.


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


## Audit findings (Draft 3 plain-language rewrite)


## Week 4 audit (Draft 3)

1. **Obvious lab examples (carried from the Week 3 audit).** In Draft 2 the strongest design was again Case 3. **Fix, made in the draft:** the cases are reordered so the strongest design, the Distilled Specialist, is Case 2; the Open Archive Project is now Case 3. The instructor key, the pair questions, the slides and the bridge (which builds on the Latin tagging setup, now Case 2) all follow the new order. The key tells the instructor to listen for pairs who assume the last case is strongest.
2. **Source mismatch.** The Draft 2 slides cited Hinton, Vinyals and Dean (2015) for distillation, but the lesson's Sources section didn't. **Fix:** added to the lesson's Sources.
3. **Pacing: Part 2A is dense.** Six terms, a board calculation and a discussion prompt in 6 minutes, unchanged from Draft 2. **Fix:** an instructor note says to take one answer only to the discussion prompt if Part A runs long.
4. **Prerequisite leaks.** "API" is glossed ("its connection for software"). "Parameters" is glossed as another name for the number of weights. The forward reference now points to Weeks 8 and 9, since Week 9 is where students test a smaller model themselves.
5. **Plain language.** "Local inference", "infrastructure", "deployment" and "frontier" replaced. Checklist renamed "Where Should It Run? Checklist" (items "Quality where it matters", "What it inherits"); exit ticket "Data obligations" became "Duties that come with the data".
6. **Facts and sources.** The mid-2026 capability snapshot and the gpt-oss release details are unchanged; the note to check the primary indexes before teaching stays.


## First draft (v4)


## Week 4: Models You Can Run Yourself

### Session title options

**Primary (syllabus):** Models You Can Run Yourself

**Alternatives:**

- Seminar: Whose Computer Is Thinking?
- LMS module: Week 4: Open Models, Your Own Computer and Distillation
- Discussion-led: Open Is Not the Same as Private
- Short form: Where the Model Runs

### Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | The confidential letters from Week 3; open Module 2 |
| 0:10–0:25 | 15 min | 2. New Ideas | Closed and open models; a company's service, a hosting company or your own computer; quantization and distillation |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs judge three choices about where to run a model (15 min), then build a Where Should It Run? Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Choose where a real task should run; preview Week 5 agents |

### Detailed instructor guide

#### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Turn the Week 3 bridge into the module's opening question.

- Read the bridge: where did the confidential letters go, and does a model have to run on someone else's computer? Take answers (4 min).
- Explain that Module 2 is about agents and AI checking its own work. It starts with where models run (this week), then how they act on their own (Week 5), and how they check their own work (Week 6) (3 min).
- Note that this isn't a lecture on which companies to trust. It is about matching where a model runs to what the task needs. Week 3's instructions and checks still apply wherever the model runs: today changes the machine, not the instructions (3 min).

#### Part 2. New Ideas: Where the Model Runs (15 minutes)

**Objective:** Tell apart the ways a model can be run, and judge what each means for quality, cost, privacy and control.

**A. Terms (6 min)**

- **Weights:** the numbers a model learns in training. They are the model. Whoever holds the weights can run it. A model's size is usually given as its number of weights (also called parameters).
- **Closed model:** a model you can only use through the company's service, in its app or through its connection for software (an API). You can't download it.
- **Open model (open-weights):** a model whose trained numbers are published, so anyone can download and run it under a license. This isn't the same as open source: the training data and code are often not released, and licenses vary.
- **Running a model on your own computer:** your text never leaves your machine.
- **Quantization:** shrinking a model so it fits on smaller hardware, at some cost in quality. Each weight is stored with less precision, like rounding numbers.
- **Distillation:** training a small model to copy a large one on a narrow task. The small "student" model learns from the answers of the large "teacher" model.
- **Board calculation (1 min).** At 4-bit precision, each weight takes half a byte. An 8-billion-weight model therefore needs roughly 4–5 GB of memory and runs on a recent laptop. A 120-billion-weight model needs about 60 GB and doesn't.
- **Discussion prompt.** Humanities students know "open access" and "open archives," which promise that readers can see the material. What does "open weights" promise, and to whom? (The model is available to run; the training data usually isn't; and nothing about the word promises privacy to the person typing.)

**B. Three ways to run a model (6 min)**

| Dimension | Closed model, on the company's computers | Open model, on a hosting company's computers | Open model, on your own computer |
|---|---|---|---|
| Quality | The most capable models | Close to the most capable, for the largest open models | Limited by your hardware |
| Where your text goes | The company's computers, under its terms | The host's computers, under the host's terms | Nowhere |
| Cost | Per token, or a subscription | Usually cheaper per token | Hardware and time |
| Control | The company can change the model | Depends on the host | The version stays fixed; you control it |
| Who answers for it | The company | The host and the model's maker | You |

**C. Where things stand, as of this edition (3 min)**

- Independent trackers reported in mid-2026 that the best open models trail the most capable closed models by only a few points on combined capability scores, a much smaller gap than a year earlier. Treat the exact numbers as a snapshot; the ranking changes month to month.
- Most of the top-ranked open models in 2026 come from Chinese labs. The US open model most often run on personal computers is OpenAI's gpt-oss family (August 2025, Apache 2.0 license). Note this only as a fact here. Weeks 8 and 9 return to where a model comes from as one factor in choosing a model, alongside testing whether it is good enough.
- The practical point for this course: "the small option on my own computer" and "the capable option" are no longer always different choices. They still are for models small enough to run on a laptop.

#### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Setup (2 min).** Pairs. "Each student chose where to run a model for a reason. Decide whether the choice fit the task."

##### Lab handout (constructed for teaching)

**Case 1. The Field Notes**

> An anthropology student has 25 interview transcripts from a community study. Her research plan, approved by the college's review board, says the data must stay on encrypted devices she controls. Many interviews switch between Spanish and English mid-sentence. She installs a small open model (about 8 billion weights, shrunk to fit her laptop) and asks it to summarize each interview's main themes. The summaries are fluent. Comparing three with her own notes, she finds that idioms and jokes in Spanish were either dropped or summarized literally, and one participant's ironic remark about the clinic was summarized as praise.

**Case 2. The Distilled Specialist**

> A classics student is tagging grammatical forms in a collection of 600 medieval Latin charters. The department runs a small model, distilled from a large model and tuned for Latin grammar, on lab computers. Before running the full collection, she tests it on 50 lines that a faculty member has already tagged by hand. Errors are 6%, concentrated in abbreviated words. She runs the full collection on the lab computers, has every abbreviated word reviewed by hand, and uses a large cloud model only for questions about published, public-domain editions. Reviewing the test errors, she notices that the cloud model makes the same mistake on one regional abbreviation that the small model does.

**Case 3. The Open Archive Project**

> A history club is transcribing and summarizing a town's 19th-century newspapers, plus letters donated by local families that mention living descendants by name. They choose a large open model with a permissive open-source license, and their project plan documents the license carefully: who may use the model, for what, and with what credit. To save money, they run it through an inexpensive cloud hosting service. The service's terms, on a separate page nobody in the club read, allow it to keep prompts for 30 days to monitor abuse and to use them to improve its service.

**Instructor key (not on the handout)**

- **Case 1. Privacy solved, quality ignored.** Running the model on her own laptop honored the research plan and, behind it, the participants' informed consent: they agreed to specific handling of their words. But a small, shrunk model is weaker at switching languages, irony and idiom, so the summaries misrepresented exactly the voices the plan protects. Running it locally was right; the failure was treating that as enough without testing where the weaker model matters. [local inference; quantization]
- **Case 2. Fit, measured.** She measured the error rate on a sample an expert had already checked, kept human review where errors cluster, and matched where the model ran to the privacy needs. The shared mistake shows that a distilled model can inherit its teacher's blind spots. This is the strongest design of the three, so listen for pairs who assume the last case is the strongest.
- **Case 3. Careful work on the wrong document.** The club did real work on the license, which governs what they may do with the model. Whether their text is kept is governed by the host's terms. Archival practice treats third parties named in donated papers, especially living people, with particular care; that duty travels with the letters wherever they are sent. Listen for students who say "they should have used a closed model"; the better answer is that the question is the host's terms, whichever model it is.

##### Pair discussion (13 min)

1. **Case 1:** Was running the model on her own laptop the right decision? What did the student fail to check?
2. **Case 2:** What did the 50-line test reveal that a public ranking of models couldn't? Why does the shared mistake matter?
3. **Case 3:** The club documented the model's license carefully. Why didn't that answer the privacy question, and what would you need to know before sending the letters?

##### Whole-class checklist (10 min)

Debrief (5 min), then build the **Where Should It Run? Checklist** (5 min):

1. **Data first:** What duties come with this text, and where is it allowed to go?
2. **Host, not license:** Who runs the model, and what do their terms say about keeping your text and training on it?
3. **Quality where it matters:** Test the model on a small sample of your own material, especially the hardest parts.
4. **What it inherits:** A small or distilled model inherits its teacher's blind spots; check for them.

#### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: where should it run? (7 min).** For a real task in any course this week, write three lines:

1. **Duties that come with the data:** What rules or expectations come with the material?
2. **Where it should run:** A closed model, a hosted open model, your own computer, or no AI? Why?
3. **Sample test:** What small sample will you check first?

**Bridge to Week 5 (3 min).** Return to Case 2. The department is pleased with the tagging setup and now wants it to run every night on newly scanned charters and email the results to faculty, with no one pressing enter. Ask: what changes when a model no longer waits for a person? Who checks the abbreviated words then? Next week looks at agents that keep working after you close the laptop, and at the rules that decide when they must ask first.

**Closing bridge question:** What changes when a model no longer waits for a person to press enter?

### Sources

- Epoch AI and Artificial Analysis capability indexes as summarized in "Open-Weight Models Close the Gap: GLM, DeepSeek, Qwen, Mistral," AI2Work, August 11, 2026. https://ai2.work/blog/open-weight-models-close-the-gap-glm-deepseek-qwen-mistral (accessed 2026-11-16). Secondary summary; check the primary indexes before teaching.
- "The 2026 Open Source AI Model Landscape," Ertas, 2026. https://www.ertas.ai/blog/the-2026-open-source-ai-model-landscape (accessed 2026-11-16). Licenses and lab of origin for leading open-weights models.


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 7 findings, including sourcing, removal of a Week 8 preview, a quantization calculation, research-ethics depth, a less obvious Case 2, and a lab-based bridge.
- **v3**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Forward reference updated for the redesigned Week 8.
  - Removed the forward reference to national strategies; Week 8 now returns to model origin as a selection constraint and to evaluating fit.
  - Reason: Instructor decision, 2026-11-22: Week 8 redesigned around evaluations for model selection (2026-draft-2).
- **v4**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Draft 3 plain-language rewrite for the 15-week Honors edition.
  - All student-facing text rewritten in plain language against the approved word list (0 replaced terms; reading level grade 7.6).
  - Title: 'Models You Can Run Yourself'. 'Local inference', 'infrastructure', 'deployment' and 'frontier' replaced; 'API' and 'parameters' glossed.
  - Lab cases reordered so the strongest design is Case 2 (Week 3 audit: vary which case is strongest); bridge now builds on Case 2.
  - Checklist renamed 'Where Should It Run? Checklist'.
  - Forward reference now points to Weeks 8-9.
  - Audit fixes: Hinton et al. (2015) added to Sources; pacing note for Part 2A.
