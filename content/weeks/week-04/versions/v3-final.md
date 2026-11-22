---
week: 4
module: 2
version: v3
status: pilot-review
generatedBy: Claude Opus 5.5 (v1 from prompts/01-generation-prompt.md, revised per audit.md)
date: 2026-11-16
---

# Week 4: The Open-Weights Revolution & Local Infrastructure

## Session title options

**Primary (syllabus):** The Open-Weights Revolution & Local Infrastructure

**Alternatives:**

- Seminar: Whose Computer Is Thinking?
- LMS module: Week 4: Open Weights, Local Models and Distillation
- Discussion-led: Open Is Not the Same as Private
- Short form: Where the Model Runs

## Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | The confidential letters from Week 3; open Module 2 |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | Closed and open-weights models; cloud, third-party hosting and local execution; quantization and distillation |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three deployment choices (15 min), then a Deployment Fit Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | Choose where a real task should run; preview Week 5 agents |

## Detailed instructor guide

### Block 1. Continuity, Framing & Norms (10 minutes)

**Objective:** Turn the Week 3 bridge into the module's opening question.

- Read the bridge: where did the confidential letters go, and does a model have to run on someone else's computer? Take answers (4 min).
- Explain that Module 2 is about architecture: where models run (this week), how they act on their own (Week 5), and how they correct themselves (Week 6) (3 min).
- Note that this is not a lecture on which companies to trust. It is about matching where a model runs to what the task needs. Week 3's harness still applies wherever the model runs: today changes the machine, not the instructions (3 min).

### Block 2. Conceptual Framing: Where the Model Runs (15 minutes)

**Objective:** Distinguish the ways a model can be run, and judge what each means for capability, cost, privacy and control.

**Part A. Terms (6 min)**

- **Weights:** the learned numbers that make up a trained model. Whoever holds the weights can run the model.
- **Closed model:** the developer keeps the weights and offers access through its own app or API.
- **Open-weights model:** the developer publishes the weights for download under a license. This is not the same as open source: training data and code are often not released, and licenses vary.
- **Local inference:** running a model on your own hardware, so prompts never leave your machine.
- **Quantization:** storing weights at lower precision so a model fits on smaller hardware, with some loss of quality.
- **Distillation:** training a smaller "student" model on the outputs of a larger "teacher" model, so the student imitates the teacher's behavior on a range of tasks at a fraction of the size.
- **Board calculation (1 min).** At 4-bit precision each weight takes half a byte. An 8-billion-parameter model therefore needs roughly 4–5 GB of memory and runs on a recent laptop; a 120-billion-parameter model needs about 60 GB and does not.
- **Discussion prompt.** Humanities students know "open access" and "open archives," which promise that readers can see the material. What does "open weights" promise, and to whom? (The model is available to run; the training data usually is not; and nothing about the word promises privacy to the person typing.)

**Part B. Three ways to run a model (6 min)**

| Dimension | Closed model, developer's cloud | Open weights, third-party host | Open weights, your own machine |
|---|---|---|---|
| Capability | Highest at the frontier | Near frontier for the largest models | Limited by your hardware |
| Where your text goes | Developer's servers, under its terms | The host's servers, under the host's terms | Nowhere |
| Cost | Per token or subscription | Usually cheaper per token | Hardware and time |
| Control | Developer can change the model | Depends on host | Version fixed; you control it |
| Who is accountable | Developer | Host and developer | You |

**Part C. The state of play, as of this edition (3 min)**

- Independent trackers reported in mid-2026 that the best open-weights models trail the closed frontier by only a few points on composite capability indexes, a much smaller gap than a year earlier. Treat the exact numbers as a snapshot; the ranking changes month to month.
- Most of the top-ranked open-weights models in 2026 come from Chinese labs, while the US release most often run on consumer hardware is OpenAI's gpt-oss family (August 2025, Apache 2.0 license). Note this only as a fact here; Week 8 returns to model origin as one constraint in choosing a model, alongside evaluating whether a model is good enough.
- For this course the practical point is that "the small local option" and "the capable option" are no longer always different choices, but they still are for laptop-sized models.

### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Setup (2 min).** Pairs. "Each student chose where to run a model for a reason. Decide whether the choice fit the task."

#### Lab handout (constructed for teaching)

**Case 1. The Field Notes**

> An anthropology student has 25 interview transcripts from a community study. Her research protocol, approved by the college's review board, says data must stay on encrypted devices she controls. Many interviews switch between Spanish and English mid-sentence. She installs a small open-weights model (about 8 billion parameters, quantized to fit her laptop) and asks it to summarize each interview's main themes. The summaries are fluent. Comparing three with her own notes, she finds that idioms and jokes in Spanish were either dropped or summarized literally, and one participant's ironic remark about the clinic was summarized as praise.

**Case 2. The Open Archive Project**

> A history club is transcribing and summarizing a town's 19th-century newspapers, plus letters donated by local families that mention living descendants by name. They choose a large open-weights model with a permissive open-source license, and their project plan documents the license carefully: who may use the model, for what, and with what attribution. To save money, they run it through an inexpensive cloud hosting service. The service's terms, on a separate page nobody in the club read, allow it to retain prompts for 30 days for abuse monitoring and to use them to improve its service.

**Case 3. The Distilled Specialist**

> A classics student is tagging grammatical forms in a corpus of 600 medieval Latin charters. The department runs a small model distilled from a large model and tuned for Latin morphology on lab computers. Before running the full corpus, she tests it on 50 lines that a faculty member has already tagged by hand. Errors are 6%, concentrated in abbreviated words. She runs the full corpus locally, has every abbreviated word reviewed by hand, and uses a large cloud model only for questions about published, public-domain editions. Reviewing the test errors, she notices that the cloud model makes the same mistake on one regional abbreviation that the small model does.

**Instructor key (not on the handout)**

- **Case 1. Privacy solved, capability ignored.** Running locally honored the protocol and, behind it, the participants' informed consent: they agreed to specific handling of their words. But a small, quantized model is weaker at code-switching, irony and idiom, so the summaries misrepresented exactly the voices the protocol protects. The local choice was right; the failure was treating it as sufficient without testing where its weaker capability matters.
- **Case 2. Diligence on the wrong document.** The club did real work on the license, which governs what they may do with the model. Whether their text is retained is governed by the host's terms. Archival practice treats third parties named in donated papers, especially living people, with particular care; that obligation travels with the letters wherever they are sent. Listen for students who say "they should have used a closed model"; the better answer is that the question is the host's terms, whichever model it is.
- **Case 3. Fit, measured.** She measured the error rate on a gold-standard sample, kept human review where errors concentrate, and matched deployment to privacy needs. The shared mistake shows distillation can inherit the teacher's blind spots.

#### Pair discussion (13 min)

1. **Case 1:** Was running the model locally the right decision? What did the student fail to check?
2. **Case 2:** The club documented the model's license carefully. Why didn't that answer the privacy question, and what would you need to know before sending the letters?
3. **Case 3:** What did the 50-line test reveal that a general benchmark could not? Why does the shared mistake matter?

#### Whole-class synthesis: Deployment Fit Checklist (10 min)

Debrief (5 min), then build the checklist (5 min):

1. **Data first:** What obligations attach to this text, and where is it allowed to go?
2. **Host, not license:** Who runs the model, and what do their terms say about retention and training?
3. **Capability where it matters:** Test the model on a small sample of your own material, especially the hardest parts.
4. **Inheritance:** A small or distilled model inherits its teacher's blind spots; check them.

### Block 4. Exit Ticket & Week 5 Bridge (10 minutes)

**Exit ticket: Where Should It Run? (7 min).** For a real task in any course this week, write three lines:

1. **Data obligations:** What rules or expectations attach to the material?
2. **Where it should run:** Closed cloud, hosted open weights, local, or no AI? Why?
3. **Sample test:** What small sample will you check first?

**Bridge to Week 5 (3 min).** Return to Case 3. The department is pleased with the tagging pipeline and now wants it to run every night on newly scanned charters and email the results to faculty, with no one pressing enter. Ask: what changes when a model no longer waits for a person? Who checks the abbreviated words then? Next week looks at always-on agents that keep working after you close the laptop, and at the rules that decide when they must ask first.

**Closing bridge question:** What changes when a model no longer waits for a person to press enter?

## Sources

- Epoch AI and Artificial Analysis capability indexes as summarized in "Open-Weight Models Close the Gap: GLM, DeepSeek, Qwen, Mistral," AI2Work, August 11, 2026. https://ai2.work/blog/open-weight-models-close-the-gap-glm-deepseek-qwen-mistral (accessed 2026-11-16). Secondary summary; check the primary indexes before teaching.
- "The 2026 Open Source AI Model Landscape," Ertas, 2026. https://www.ertas.ai/blog/the-2026-open-source-ai-model-landscape (accessed 2026-11-16). Licenses and lab of origin for leading open-weights models.
