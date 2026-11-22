# Week 2 Development Record

Full record of how the current Week 2 lesson was produced: the filled generation and audit prompts, the research notes, the audit findings and the first draft. The final lesson is in the Week 02 Lesson Plan document.

## Prompt: 01-generation-prompt


You are designing a 60-minute university lesson plan for the liberal arts course "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts."

#### Reference Attachments
1. Attached Syllabus: Use this for the 12-week sequence, prerequisite boundaries, and overarching course themes.
2. Attached Week 1 Guide ("Beyond the Oracle"): Match this exact formatting, tone, depth, pacing structure, and pedagogical rigor.

#### Required Lesson Design Methodology
(As in the template: four blocks of 10/15/25/10 minutes; pedagogical rules; sourcing and constructed-artifact rules added in 2026-draft-1.)

#### Continuity Log (Prior Weeks)
- **Incoming Bridge from Last Week:** Why did the chatbot invent a causal link between crop failures and print culture that the student never asked for? (Week 1 promised: tokens, probabilistic next-token prediction, attention mechanisms and context windows, to explain why models favor smooth statistical continuations over logical fidelity.)
- **Prior Checklists Established:** Week 1, Computation vs. Human Judgment Checklist: Accountability; Productive Friction; Conflict vs. Structure; Negative Constraints.
- **Case Topics Already Used (Do Not Repeat):** Sophocles' Antigone; causes of the 1848 revolutions; competing definitions of liberty in primary sources.

#### Target Session Specification
- **Week & Title:** Week 2: Model Mechanics, Context Economics & Inference Scaling
- **Syllabus Focus:** Tokens, probabilistic next-token prediction, attention mechanisms, and context window dynamics.
- **Session Goals:**
  - Understand the relationship between prompt token density, context degradation, and output reliability.
  - Compare test-time compute (extended chain-of-thought reasoning) with pre-training scale.
- **Prerequisite boundary:** Do not require system prompts, tagged or structured instructions, or output schemas (Week 3), open-weights or local models (Week 4), agents (Weeks 5–6) or energy accounting (Week 7).

Generate the complete Session Title Options, 4-Row Overview Table, and Detailed Instructor Guide.


## Prompt: 02-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.


## Research notes


## Week 2 research notes

### Position effects in long contexts ("lost in the middle")

Liu, N. F., Lin, K., Hewitt, J., Paranjape, A., Bevilacqua, M., Petroni, F., and Liang, P. "Lost in the Middle: How Language Models Use Long Contexts." *Transactions of the Association for Computational Linguistics* 12 (2024): 157–173. arXiv:2307.03172.

- Tested multi-document question answering and key-value retrieval.
- Performance was often highest when the relevant information sat at the beginning or end of the input, and dropped when it sat in the middle, including for models built for long contexts.
- Performance also fell as the total context grew longer.
- Secondary write-ups note the parallel with the primacy and recency effects in human serial-recall research. Useful as an analogy in class, with the caveat that the mechanisms differ.

### Context rot

Hong, K., Troynikov, A., and Huber, J. "Context Rot: How Increasing Input Tokens Impacts LLM Performance." Chroma technical report, July 2025. https://research.trychroma.com/context-rot

- Evaluated 18 models, including GPT-4.1, Claude 4, Gemini 2.5 and Qwen3.
- Reliability declined non-uniformly as input length grew, even on simple tasks (needle-in-a-haystack variants, repeated-word copying, long conversation QA).
- Lower semantic similarity between the question and the answer-bearing passage, and the presence of distractors, made degradation worse.
- The report documents the pattern but does not settle the mechanism.

### Test-time compute and pretraining scale

Roberts, N., et al. "Test-Time Scaling Makes Overtraining Compute-Optimal." arXiv:2604.01411, April 2026; accepted to COLM 2026.

- Pretraining scaling laws (Kaplan et al. 2020; Hoffmann et al. 2022, "Chinchilla") say how to split a training budget between model size and data; test-time scaling work (Snell et al. 2024; Brown et al. 2025) says how to spend compute at answer time, for example by sampling several attempts.
- The paper argues the two are coupled: when inference cost is counted, the best choice shifts toward smaller models trained on far more data.
- For this course the point is conceptual: answer-time reasoning is a separate budget from what training put into the model, and the two trade off.

### Used only as instructor background (not stated as fact to students)

- Rule of thumb that one English token is roughly three-quarters of a word; rarer words, names, archaic spellings and many non-English scripts split into more tokens. Presented as approximate and tokenizer-dependent.


## Audit findings


## Week 2 stress-test audit of draft v1

### Pacing realism

1. **Block 2 is overloaded.** v1 introduces seven ideas in 15 minutes (tokens, prediction, temperature, attention, context window, degradation, two kinds of scale) plus a five-row, three-column table. Temperature is not needed for any lab case. **Fix:** cut temperature; reduce the table to four rows; give each part an explicit minute budget and one board demonstration.
2. **Block 3 has no debrief plan.** Week 1 splits the synthesis into a 5-minute case debrief and 5 minutes of checklist building, with listening cues. v1 jumps straight to a finished checklist. **Fix:** add the 5/5 split, an instructor key and "listen for" notes for each case.
3. **Reading load is uneven.** Case 3 is twice the length of Cases 1 and 2. **Fix:** tighten Case 3 to the decisions that matter and move narrative detail to the instructor key.

### Prerequisite leaks

4. **Case 3 edges into Week 3.** Asking for numbered premises with a source sentence for each is a structured-output request, which Week 3 teaches formally. Week 1's Case 3 already asked for a table, so a conversational version is acceptable, but the lesson should not present it as a technique. **Fix:** keep the request in plain conversational form and use the bridge to name structured instructions as next week's subject.
5. **"Extended reasoning mode" assumes a specific product feature.** Not every student will have access to one. **Fix:** describe it generically ("a setting that lets the model reason at length before answering") and allow "no AI" as an exit-ticket answer.

### Liberal arts depth

6. **No reconciliation with Week 1 vocabulary.** Week 1's Conflict vs. Structure criterion says organizing bounded text is a good use of computation. Case 1 shows that a bound of 120 pages is not much of a bound. **Fix:** add an explicit reconciliation in Block 2: Week 2 refines "bounded" to mean bounded in size and position, not just in topic.
7. **A cross-disciplinary connection is missing.** The position effect in long contexts resembles the primacy and recency effects in human serial-recall research, which psychology and education students will know. **Fix:** add it as an analogy, with a caveat that the mechanisms differ.
8. **The historical setting of Case 2 is inaccurate.** Quaker settlement in what became Clinton County, Ohio, dates from the early 1800s, after statehood, not the 1790s. **Fix:** redate the constructed letter to the 1810s and keep it labeled as constructed.

### Overly obvious examples

9. **Case 3 makes extended reasoning look like a fix.** In v1 the extended answer simply wins. That teaches the opposite of the checklist's fourth point. **Fix:** the extended answer catches the equivocation but also cites the wrong sentence for one premise, which the student finds only by checking the text.
10. **Case 2's name change is the only error.** One substitution is easy to spot once you look for it. **Fix:** keep the name change and add two quieter shifts ("are minded to" becoming "intend to", and the place name "Center" becoming "the Center"), so pairs have to read closely.

### Bridge

11. **The bridge is generic.** It should come from an unresolved problem in today's lab. **Fix:** close on Case 1: the student could not see which transcripts the model had actually checked. What if the instructions required the model to show that before answering?


## First draft (v1)


## Week 2: Under the Hood: Tokens, Context Economics & Inference Scaling

### Session title options

**Primary (syllabus):** Under the Hood: Tokens, Context Economics & Inference Scaling

**Alternatives:**

- Seminar: What the Model Actually Reads
- LMS module: Week 2: Model Mechanics and Context Economics
- Discussion-led: More Pages, Worse Answers? The Economics of Context
- Short form: The Probable and the Particular

### Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | Revisit the Week 1 false causal chain; frame today as explaining it mechanically |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | Tokens, next-token prediction, temperature, attention, context windows, context degradation, and pretraining scale vs. test-time reasoning |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three workflows (15 min), then a Context Economy Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | Context budget for a real reading task; preview Week 3 interfaces |

### Detailed instructor guide

#### Block 1. Continuity, Framing & Norms (10 minutes)

**Objective:** Turn last week's puzzle into today's question, and set a stance of curiosity about mechanism rather than blame.

- Put the Week 1 question on the board: why did the chatbot invent a causal link between crop failures and print culture? Take three or four student hypotheses (5 min).
- Explain that today answers the question at the level of mechanism: the model was continuing text in the most statistically plausible way, and plausible historical prose links causes together (3 min).
- Situate the week: Weeks 1–3 build the foundations; Week 1 asked who should do the thinking, Week 2 asks what the machine is doing when it "reads," and Week 3 asks how to design instructions around that (2 min).

#### Block 2. Conceptual Framing: From Tokens to Thinking Time (15 minutes)

**Objective:** Give students a working mental model of how a language model processes input and produces output, enough to predict where it fails.

**Part A. Tokens and prediction (5 min)**

- A **token** is a chunk of text, often part of a word. Common words are one token; rare names, archaic spellings and long technical words split into several.
- The model generates one token at a time by computing a probability for every possible next token and choosing among the likely ones. **Temperature** controls how adventurous that choice is.
- Consequence: the model is pulled toward what usually comes next. Common names, familiar phrasings and conventional arguments are more probable than rare ones.

**Part B. Attention and the context window (5 min)**

- **Attention** is how the model weighs every earlier token when predicting the next one. It does not weigh them equally.
- The **context window** is everything the model can see at once: your prompt, any pasted documents, and the conversation so far.
- **Context degradation:** research shows models use information at the start and end of long inputs better than information in the middle (Liu et al., "Lost in the Middle," 2024), and that reliability falls as inputs get longer even on simple tasks (Chroma, "Context Rot," 2025).

**Part C. Two kinds of scale (5 min)**

| Dimension | Pretraining scale | Test-time reasoning | The context you supply |
|---|---|---|---|
| What it is | Patterns learned from training text before you ever use the model | Extra steps the model generates while answering, before the final answer | The documents and instructions in the window right now |
| What it improves | Breadth of knowledge, fluency, general competence | Multi-step logic, checking, planning | Grounding in specific sources |
| What it cannot fix | Gaps or errors in training data; anything after the cutoff | Missing facts; a flawed premise | Material it attends to poorly; material you left out |
| Who controls it | The developer | Partly the user (choosing a reasoning mode) | The user |
| Liberal arts analogy | A scholar's education | Time spent deliberating over a problem | The books open on the desk |

#### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Setup (2 min).** Pairs. Tell students: "Each of these students did something reasonable. Use today's mechanics to explain what the model was actually doing."

##### Lab handout (constructed for teaching)

**Case 1. The Whole Archive**

> A sociology student has 40 interview transcripts (about 120 pages) from a community oral history project on a factory closure. She pastes all of them into one message.
>
> **Student:** Which interviewees talk about the union, and what do they say?
>
> **Chatbot:** Nine interviewees discuss the union: (lists nine names with a one-sentence summary each). Overall, interviewees describe the union as having been weakened well before the closure.
>
> Later, while coding by hand, the student finds four more interviewees who discuss the union at length. All four are in transcripts 14–27. Two of them describe the union as strong until the final year.

**Case 2. The Modernized Letter**

> A history student is transcribing a 1790s letter from a Quaker merchant in the Ohio Valley (constructed for this lab).
>
> **Student:** Modernize the spelling in this passage only. Do not change any names or meaning.
>
> **Original:** "Friend Eli Hollingshead hath return'd from the Meeting at Center, and sayeth the Brethren are minded to send an hundred weight of salt to the families at Todd's Fork ere the frost."
>
> **Chatbot:** "Friend Eli Hollingsworth has returned from the meeting at the Center, and says the brethren intend to send a hundredweight of salt to the families at Todd's Fork before the frost."

**Case 3. The Deliberate Reader**

> A philosophy student is evaluating an argument in Hume's *Enquiry Concerning Human Understanding*, Section IV.
>
> She pastes only Section IV, Part II (about 2,000 words) rather than the whole book. She puts her question at the end of the message, after the text: "Reconstruct the argument as numbered premises and a conclusion. For each premise, give the sentence it comes from. Then identify the premise you think is weakest and explain why." She turns on the extended reasoning mode for this question. For a separate task, formatting her bibliography, she uses the fast default mode.
>
> She compares the two reconstructions the fast and extended modes give. The extended one catches that "experience" is used in two senses; she checks this against the text herself before using it.

##### Pair discussion (13 min)

1. **Case 1:** The model saw all 40 transcripts. Why did it miss four? What does the location of the missed interviews suggest?
2. **Case 2:** The student told the model not to change names. Why did it change "Hollingshead" and add "the" before "Center"? Why might this be harder to catch than a misspelling?
3. **Case 3:** What three decisions did the student make about context and reasoning time? Which one would you be most likely to skip?

##### Whole-class synthesis: Context Economy Checklist (10 min)

1. **Relevance over volume:** Include only the material the question needs.
2. **Position:** Put the question where the model will weigh it, and do not bury key material in the middle.
3. **The probable vs. the particular:** Verify rare names, dates, places and terms; the model is pulled toward familiar versions.
4. **Deliberation matched to task:** Use extended reasoning for multi-step logic, not for fact recall, and treat a longer answer as a draft, not proof.

#### Block 4. Exit Ticket & Week 3 Bridge (10 minutes)

**Exit ticket (7 min).** Choose one reading set you will work with this week.

1. **Context budget:** What will you include and leave out if you use AI on it?
2. **Probability hazard:** Which names, dates or terms would you verify by hand?
3. **Deliberation choice:** Fast or extended reasoning, and why?

**Bridge (3 min).** In Cases 1 and 2 the students wrote ordinary conversational requests. Next week: interfaces. How can you design instructions that force the model to show what it used before it answers?


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 11 findings on pacing, prerequisite leaks, depth and obvious examples.
