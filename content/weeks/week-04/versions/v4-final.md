---
week: 4
module: 2
version: v4
status: draft-3-review
edition: 2026-draft-3
title: "Models You Can Run Yourself"
---

# Week 4: Models You Can Run Yourself

## Session title options

**Primary (syllabus):** Models You Can Run Yourself

**Alternatives:**

- Seminar: Whose Computer Is Thinking?
- LMS module: Week 4: Open Models, Your Own Computer and Distillation
- Discussion-led: Open Is Not the Same as Private
- Short form: Where the Model Runs

## Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | The confidential letters from Week 3; open Module 2 |
| 0:10–0:25 | 15 min | 2. New Ideas | Closed and open models; a company's service, a hosting company or your own computer; quantization and distillation |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs judge three choices about where to run a model (15 min), then build a Where Should It Run? Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Choose where a real task should run; preview Week 5 agents |

## Detailed instructor guide

### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Turn the Week 3 bridge into the module's opening question.

- Read the bridge: where did the confidential letters go, and does a model have to run on someone else's computer? Take answers (4 min).
- Explain that Module 2 is about agents and AI checking its own work. It starts with where models run (this week), then how they act on their own (Week 5), and how they check their own work (Week 6) (3 min).
- Note that this isn't a lecture on which companies to trust. It is about matching where a model runs to what the task needs. Week 3's instructions and checks still apply wherever the model runs: today changes the machine, not the instructions (3 min).

### Part 2. New Ideas: Where the Model Runs (15 minutes)

**Objective:** Tell apart the ways a model can be run, and judge what each means for quality, cost, privacy and control.

**A. Terms (6 min)**

- **Weights:** the numbers a model learns in training. They are the model. Whoever holds the weights can run it. A model's size is usually given as its number of weights (also called parameters).
- **Closed model:** a model you can only use through the company's service, in its app or through its connection for software (an API). You can't download it.
- **Open model (open-weights):** a model whose trained numbers are published, so anyone can download and run it under a license. This isn't the same as open source: the training data and code are often not released, and licenses vary.
- **Running a model on your own computer:** your text never leaves your machine.
- **Quantization:** shrinking a model so it fits on smaller hardware, at some cost in quality. Each weight is stored with less precision, like rounding numbers.
- **Distillation:** training a small model to copy a large one on a narrow task. The small "student" model learns from the answers of the large "teacher" model.
- **Board calculation (1 min).** At 4-bit precision, each weight takes half a byte. An 8-billion-weight model therefore needs roughly 4–5 GB of memory and runs on a recent laptop. A 120-billion-weight model needs about 60 GB and doesn't.
- **Discussion prompt.** *Instructor note:* if Part A runs long, take one answer only. Humanities students know "open access" and "open archives," which promise that readers can see the material. What does "open weights" promise, and to whom? (The model is available to run; the training data usually isn't; and nothing about the word promises privacy to the person typing.)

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

### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Setup (2 min).** Pairs. "Each student chose where to run a model for a reason. Decide whether the choice fit the task."

#### Lab handout (constructed for teaching)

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

#### Pair discussion (13 min)

1. **Case 1:** Was running the model on her own laptop the right decision? What did the student fail to check?
2. **Case 2:** What did the 50-line test reveal that a public ranking of models couldn't? Why does the shared mistake matter?
3. **Case 3:** The club documented the model's license carefully. Why didn't that answer the privacy question, and what would you need to know before sending the letters?

#### Whole-class checklist (10 min)

Debrief (5 min), then build the **Where Should It Run? Checklist** (5 min):

1. **Data first:** What duties come with this text, and where is it allowed to go?
2. **Host, not license:** Who runs the model, and what do their terms say about keeping your text and training on it?
3. **Quality where it matters:** Test the model on a small sample of your own material, especially the hardest parts.
4. **What it inherits:** A small or distilled model inherits its teacher's blind spots; check for them.

### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: where should it run? (7 min).** For a real task in any course this week, write three lines:

1. **Duties that come with the data:** What rules or expectations come with the material?
2. **Where it should run:** A closed model, a hosted open model, your own computer, or no AI? Why?
3. **Sample test:** What small sample will you check first?

**Bridge to Week 5 (3 min).** Return to Case 2. The department is pleased with the tagging setup and now wants it to run every night on newly scanned charters and email the results to faculty, with no one pressing enter. Ask: what changes when a model no longer waits for a person? Who checks the abbreviated words then? Next week looks at agents that keep working after you close the laptop, and at the rules that decide when they must ask first.

**Closing bridge question:** What changes when a model no longer waits for a person to press enter?

## Sources

- Epoch AI and Artificial Analysis capability indexes as summarized in "Open-Weight Models Close the Gap: GLM, DeepSeek, Qwen, Mistral," AI2Work, August 11, 2026. https://ai2.work/blog/open-weight-models-close-the-gap-glm-deepseek-qwen-mistral (accessed 2026-11-16). Secondary summary; check the primary indexes before teaching.
- Hinton, G., Vinyals, O., and Dean, J. "Distilling the Knowledge in a Neural Network." arXiv:1503.02531, 2015. https://arxiv.org/abs/1503.02531. Origin of the teacher-student distillation method.
- "The 2026 Open Source AI Model Landscape," Ertas, 2026. https://www.ertas.ai/blog/the-2026-open-source-ai-model-landscape (accessed 2026-11-16). Licenses and lab of origin for leading open-weights models.
