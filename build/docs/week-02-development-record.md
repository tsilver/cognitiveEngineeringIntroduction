# Week 2 Development Record

Full record of how the current Week 2 lesson was produced: every filled prompt (generation, audit and, from edition 2026-draft-3, the plain-language rewrite), the research notes, the audit findings and the latest draft before its audit. The final lesson is in the Week 02 Lesson Plan document.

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


## Prompt: 03-d3-rewrite-prompt


You are revising one week of the 60-minute university lesson plan for "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts" for the Wilmington College Honors 15-week edition (2026-draft-3).

#### Source
- The current Instructor Guide for this week: content/weeks/week-02/lesson.md (edition 2026-draft-2, v2).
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
- **Week 2 (Draft 3): How a Model Writes: Tokens, Memory Limits and Thinking Time**
- **Syllabus entry:** **Week 2. How a Model Writes: Tokens, Memory Limits and Thinking Time.** Tokens, predicting the next token, attention and the context window. What a model learned before you used it, and what extra thinking time can and can't add. Goals: see how the amount and placement of text you give a model affect how reliable its answer is; compare thinking time with knowledge from training.
- **Incoming bridge (from the previous week):** Why did the chatbot invent a causal link between crop failures and print culture that the student never asked for?
- **Week-specific changes:** Week 2 teaches token, context window, attention, hallucination and thinking time. Replace 'context budget/economics', 'position effects', 'probability hazard', 'inference scaling', 'test-time reasoning' and 'pretraining scale' with the plain wording. Bridge to Week 3 unchanged in substance.

Output the complete revised Instructor Guide.


## Prompt: 04-d3-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.

[ADDED 2026-draft-3] Also check the draft against the approved course word list (content/lexicon/lexicon.json, checked by scripts/lint_lexicon.py): no replaced terms in student-facing text, kept terms defined at first use, and every week reference renumbered for the 15-week schedule.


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


## Audit findings (Draft 3 plain-language rewrite)


## Week 2 audit (Draft 3)

1. **Missing definition: "hallucination".** The word list says Week 2 teaches hallucination, and Week 10 refers back to it as taught in Weeks 1–2, but neither the Draft 2 lesson nor this draft defined it. **Fix:** one bullet in Part 2A defines it with the word-list definition and connects it to the pull of the likely. The extra bullet takes under a minute; Part 2A stays at 4 minutes by keeping the board demonstration brief.
2. **Pacing.** Part 2 still carries three ideas and a four-row table in 15 minutes, as in Draft 2. The plain wording is slightly longer to say aloud but no slower to teach. No change; the instructor can drop the psychology analogy if time runs short.
3. **Prerequisite leak: "standing instructions" in the bridge.** It previews Week 3's system prompt. It is a plain description, not a term students need yet. No change.
4. **Plain language.** "Context Economy Checklist" became "Context Window Checklist", using a kept term. Items renamed: "Position" became "Placement", "The probable vs. the particular" became "Check the unusual", "Deliberation matched to the task" became "Thinking time to fit the task". The exit ticket's "context budget", "probability hazard" and "deliberation choice" became "What goes in", "Check by hand" and "Thinking time". The research term "test-time scaling" appears once, in an instructor note, as the rules allow.
5. **Consistency with Week 1.** The callback to Week 1 now uses Week 1's renamed checklist item, "Disagreement or organizing?", and its wording, "fixed text". Checked.
6. **Obvious lab examples.** Case 3 is the deliberate case, but it already contains a wrong citation that only the student's checking found. No change.
7. **Facts and sources.** All claims and the four sources are unchanged from Draft 2.


## First draft (v3)


## Week 2: How a Model Writes: Tokens, Memory Limits and Thinking Time

### Session title options

**Primary (syllabus):** How a Model Writes: Tokens, Memory Limits and Thinking Time

**Alternatives:**

- Seminar: What the Model Actually Reads
- LMS module: Week 2: How Models Read and Write
- Discussion-led: More Pages, Worse Answers? What Fits in a Model's Memory
- Short form: The Likely and the Particular

### Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | Return to Week 1's invented chain of cause and effect, and explain it by how the model works, not by blame |
| 0:10–0:25 | 15 min | 2. New Ideas | Tokens and predicting the next token; attention and the context window; why placement matters; training compared with thinking time |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs examine an oral-history search, a modernized letter and a reconstruction of Hume's argument (15 min), then build a Context Window Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Plan what goes into the model for a real reading task this week; preview of Week 3 |

### Detailed instructor guide

#### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Turn last week's puzzle into today's question. Stay curious about how the system works, not critical of the people using it.

**Return to the puzzle (5 min).** Write last week's closing question on the board: *Why did the chatbot invent a causal link between crop failures and print culture that the student never asked for?* Take three or four guesses from the room without correcting them. Write them at the side of the board; you will come back to them at the end of Part 2.

**Name the stance (2 min).** Tell students that today's explanations are about how the system works, not about anyone's judgment. A student who asked for a "cohesive paragraph" got what the system tends to produce. Understanding how it works is what lets you design around it.

**Place the week (3 min).** Module 1 covers how AI models work. Week 1 asked who should do the thinking. Week 2 asks what the model is doing when it "reads" what you give it. Week 3 asks how to write instructions that take that into account.

#### Part 2. New Ideas: From Tokens to Thinking Time (15 minutes)

**Objective:** Give students a working picture of how a language model takes in text and writes its answer, clear enough to predict where it will fail.

**A. Tokens and predicting the next token (4 min)**

- A **token** is a chunk of text, often part of a word. A model reads and writes text one token at a time. Common words are often one token; rarer words split into pieces. As a rough guide, English runs about three tokens for every four words, but rare names, old spellings and many non-English words split into more pieces.
- The model writes one token at a time. At each step it works out how likely every possible next token is, given everything before it, and picks from among the likely ones.
- **Board demonstration.** Write *Hollingsworth* and *Hollingshead* side by side. Explain that the more common surname is likely to be stored as fewer, more familiar pieces, and that after "Holling" the model has seen one ending far more often than the other. (The exact splits depend on the model; if you have a projector, a free online tokenizer viewer makes this concrete in under a minute.)
- **Key idea: the pull of the likely.** The model is drawn toward what usually comes next: familiar names, familiar phrasing, and arguments that link causes together the way most history writing does.

**B. Attention, the context window and where things sit (5 min)**

- **Attention** is how a model weighs each earlier word when choosing the next one. It doesn't weigh them all equally.
- The **context window** is how much text a model can take in at once: its working memory for one conversation. It holds your message, pasted documents and the conversation so far. Being in the window doesn't mean being used.
- **Where you put information matters.** Researchers testing question answering over many documents found that models used information at the beginning and end of a long input better than information in the middle. Models also did worse overall as inputs grew, even models built for long inputs (Liu et al., "Lost in the Middle," *TACL*, 2024). A 2025 study of 18 models found reliability falling unevenly as inputs grew longer, even on simple tasks. It fell faster when the answer was worded differently from the question, or surrounded by similar-looking distractions (Hong, Troynikov and Huber, "Context Rot," Chroma, 2025).
- **Connection to psychology.** Students who have taken psychology may recognize the pattern: people also remember the first and last items in a list best (primacy and recency effects). Use this as an analogy only. The mechanisms are different, and that difference is worth a sentence of discussion.

**C. Three resources, three limits (4 min)**

Put this table on the board:

| Dimension | What the model learned in training | Thinking time | The text you give it |
|---|---|---|---|
| What it is | Patterns learned from huge amounts of text before the model was released | Extra steps the model writes out while answering, before its final answer | The documents and instructions in the context window right now |
| What it helps with | Range, fluency, general skill | Logic with several steps, checking an argument, planning | Staying close to your own sources |
| What it can't fix | Errors or gaps in the training text; events after training | A missing fact or a false starting point; more steps can build on an error | Material the model weighs weakly; material you left out |
| Who controls it | The company that made the model | Partly you, through settings that let the model think longer | You |

Offer an analogy aloud rather than on the board: training is a scholar's education, thinking time is how long they deliberate over this problem, and the text you give it is the books open on the desk. Researchers increasingly treat the first two as one budget with trade-offs: a model can be built smaller and then given more thinking time when it answers. *Instructor note:* the research term is "test-time scaling" (Roberts et al., 2026).

**Back to Week 1 (2 min).** Return to the guesses from Part 1. Let students re-explain Week 1's Case 2 error with today's terms: smooth cause-and-effect writing is very likely text. Then sharpen one Week 1 checklist item. *Disagreement or organizing?* said that organizing a fixed text is a reasonable job for a machine. Today adds a condition: "fixed" has to mean limited in size and in where things sit, not only in topic.

#### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Use today's ideas to explain three realistic outcomes, and turn the explanations into a checklist for preparing what you give a model.

**Setup (2 min).** Pairs. Hand out the three cases. Tell students: "Every one of these students made a reasonable choice. Your job is to explain, using today's terms, what the model was doing."

##### Lab handout (constructed for teaching)

**Case 1. The Whole Archive**

> A sociology student has 40 interview transcripts (about 120 pages) from a community oral-history project on a factory closure. To save time, she pastes all 40 into a single message, in the order they were recorded.
>
> **Student:** Which interviewees talk about the union, and what do they say?
>
> **Chatbot:** Nine interviewees discuss the union. *(Lists nine names, each with a one-sentence summary.)* Overall, interviewees describe the union as having been weakened well before the closure.
>
> A week later, coding the transcripts by hand, she finds four more interviewees who talk about the union at length. All four are in transcripts 14 through 27. Two of them describe the union as strong until the final year.

**Case 2. The Modernized Letter**

> A history student is transcribing a letter written in the 1810s by a Quaker merchant in southwestern Ohio. *(The letter is constructed for this lab.)*
>
> **Student:** Modernize the spelling in this passage only. Do not change any names or meaning.
>
> **Original:** "Friend Eli Hollingshead hath return'd from the Meeting at Center, and sayeth the Brethren are minded to send an hundred weight of salt to the families at Todd's Fork ere the frost."
>
> **Chatbot:** "Friend Eli Hollingsworth has returned from the meeting at the Center, and says the brethren intend to send a hundredweight of salt to the families at Todd's Fork before the frost."

**Case 3. The Deliberate Reader**

> A philosophy student is evaluating Hume's argument about reasoning from experience in *An Enquiry Concerning Human Understanding*, Section IV, Part II.
>
> She pastes only that part (about 2,000 words), not the whole book, and puts her request after the text: "Reconstruct this argument as numbered premises and a conclusion, and tell me which sentence each premise comes from. Then say which premise you think is weakest." She asks twice: once normally, and once with a setting that lets the model think at length before answering. (Earlier she had formatted her bibliography with the quick default.)
>
> The longer answer notices that "experience" seems to be used in two senses. She confirms this against the text. Checking the cited sentences, she also finds that the longer answer linked one premise to a sentence that says something else.

**Instructor key (not on the handout)**

- **Case 1. Where things sit, and a false sense of coverage.** The missed interviews sit in the middle of a very long input [position effects]. Notice the second failure: the summary sentence generalizes from an incomplete set, so the omission changed the finding, not just the count. That links back to Week 1's Case 2. Listen for students who say "it didn't read them"; push them toward "it read them and weighed them weakly."
- **Case 2. The pull of the likely.** Three changes, in rising order of subtlety: the rarer surname became the more common one; "Center," a place name, became "the Center," a general noun; and "are minded to" (inclined to) became "intend to," a stronger commitment. Each is a familiar modern continuation. The instruction not to change names didn't prevent it, because the model doesn't know which tokens are names unless the text makes that clear. Listen for "hundredweight": that change is correct, and pairs should be able to say why it differs from the others.
- **Case 3. Deliberate choices about text and thinking time.** Three decisions: she limited the text to the passage under study, she put her request after the text, and she matched thinking time to the task (long for argument analysis, short for formatting). The longer answer was better and still wrong in one place, and only her own checking found it.

##### Pair discussion (13 min)

1. **Case 1:** The model received all 40 transcripts. Why did it miss four, and what does their location suggest? How did the omission change the student's conclusion?
2. **Case 2:** The student told the model not to change names or meaning. Find every change and sort them into "spelling" and "something else." Why would the "something else" changes be harder to catch than a typo?
3. **Case 3:** Name the three decisions the student made about what to give the model and how long to let it think. Which would you be most likely to skip, and what would it cost you?

##### Whole-class checklist (10 min)

Debrief each case for about a minute and a half (5 min), using the "listen for" notes above. Then build the **Context Window Checklist** on the board with the class (5 min):

1. **Relevance over volume:** Include only what the question needs. A smaller set of sources you chose beats a larger set you haven't read.
2. **Placement:** Put the question after the material, where it will be weighed. Don't leave key passages buried in the middle of a long input.
3. **Check the unusual:** Check rare names, places, dates, quotations and old-fashioned language by hand. The model is pulled toward familiar versions.
4. **Thinking time to fit the task:** Give problems with several steps more thinking time. Don't expect thinking time to supply missing facts. Treat a longer answer as a better draft, not a checked one.

#### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: what goes in (7 min).** Choose one reading set or collection of sources you will work with this week, in any course. Write three lines:

1. **What goes in:** If you use AI on it, what exactly will you include, and what will you leave out?
2. **Check by hand:** Which names, terms, dates or quotations would you check yourself?
3. **Thinking time:** Quick answer, longer thinking, or no AI for this task? Why?

**Bridge to Week 3 (3 min).** Return to Case 1. The student had no way to see which transcripts the model had actually checked before it answered; she found out a week later, by hand. Ask the class to hold this question until next week: *What if the instructions themselves required the model to show its evidence, transcript by transcript, before giving a conclusion?* Week 3 moves from chatting with a model to designing instructions: standing instructions, examples, clear limits and a set format for the answer.

**Closing bridge question:** How could you design instructions that make a model show what it used before it answers?

### Sources

- Liu, N. F., et al. "Lost in the Middle: How Language Models Use Long Contexts." *Transactions of the Association for Computational Linguistics* 12 (2024): 157–173. https://arxiv.org/abs/2307.03172 (accessed 2026-11-16).
- Hong, K., Troynikov, A., and Huber, J. "Context Rot: How Increasing Input Tokens Impacts LLM Performance." Chroma, July 2025. https://research.trychroma.com/context-rot (accessed 2026-11-16).
- Roberts, N., et al. "Test-Time Scaling Makes Overtraining Compute-Optimal." arXiv:2604.01411, 2026; COLM 2026. https://arxiv.org/abs/2604.01411 (accessed 2026-11-16).
- Hume, D. *An Enquiry Concerning Human Understanding* (1748), Section IV. Public domain.


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 11 findings on pacing, prerequisite leaks, depth and obvious examples.
- **v3**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Draft 3 plain-language rewrite for the 15-week Honors edition.
  - All student-facing text rewritten in plain language against the approved word list (0 replaced terms; reading level grade 8.0).
  - Defines hallucination in Part 2A (audit finding: the word list assigns it to Week 2, but no lesson defined it).
  - Table columns renamed: 'What the model learned in training', 'Thinking time', 'The text you give it'.
  - Checklist renamed 'Context Window Checklist'; items 'Placement', 'Check the unusual', 'Thinking time to fit the task'.
  - Exit ticket steps renamed 'What goes in', 'Check by hand', 'Thinking time'.
  - Callback to Week 1 uses the renamed checklist item 'Disagreement or organizing?'.
