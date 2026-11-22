---
week: 2
module: 1
version: v2
status: pilot-review
title: "Under the Hood: Tokens, Context Economics & Inference Scaling"
generatedBy: Claude Opus 5.5 (v1 from prompts/01-generation-prompt.md, revised per audit.md)
date: 2026-11-16
---

# Week 2: Under the Hood: Tokens, Context Economics & Inference Scaling

## Session title options

**Primary (syllabus):** Under the Hood: Tokens, Context Economics & Inference Scaling

**Alternatives:**

- Seminar: What the Model Actually Reads
- LMS module: Week 2: Model Mechanics and Context Economics
- Discussion-led: More Pages, Worse Answers? The Economics of Context
- Short form: The Probable and the Particular

## Session overview (60 minutes)

| Time | Duration | Block | Core activity and pedagogical focus |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | Return to the Week 1 invented causal chain and frame today as explaining it by mechanism, not blame |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | Tokens and next-token prediction, attention and the context window, position effects, and the difference between training scale and answer-time reasoning |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of an oral-history search, a modernized letter and a philosophy reconstruction (15 min), then a Context Economy Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | A context budget for a real reading task this week, and a preview of Week 3 interface design |

## Detailed instructor guide

### Block 1. Continuity, Framing & Norms (10 minutes)

**Objective:** Turn last week's puzzle into today's question, and keep the stance curious about mechanism rather than critical of users.

**Return to the puzzle (5 min).** Write last week's closing question on the board: *Why did the chatbot invent a causal link between crop failures and print culture that the student never asked for?* Take three or four hypotheses from the room without correcting them. Write them on the side of the board; you will return to them at the end of Block 2.

**Name the stance (2 min).** Tell students that today's explanations are about how the system works, not about anyone's judgment. A student who asked for a "cohesive paragraph" got exactly what the mechanism tends to produce. Understanding the mechanism is what lets you design around it.

**Place the week in the arc (3 min).** Module 1 builds the foundations. Week 1 asked who should do the thinking. Week 2 asks what the model is doing when it "reads" what you give it. Week 3 will ask how to write instructions that account for that.

### Block 2. Conceptual Framing: From Tokens to Thinking Time (15 minutes)

**Objective:** Give students a working mental model of how a language model handles input and produces output, precise enough to predict where it will fail.

**Part A. Tokens and next-token prediction (4 min)**

- A **token** is the unit the model reads and writes: often a whole common word, often a piece of a rarer one. As a rough guide, English text runs about three tokens for every four words, but rare names, archaic spellings and many non-English words break into more pieces.
- The model writes one token at a time. At each step it computes how likely every possible next token is, given everything before it, and picks from among the likely ones.
- **Board demonstration.** Write *Hollingsworth* and *Hollingshead* side by side. Explain that in a typical tokenizer the more common surname is likely to be stored as fewer, more familiar pieces, and that after "Holling" the model has seen one ending far more often than the other. (The exact splits depend on the tokenizer; if you have a projector, a free online tokenizer visualizer makes this concrete in under a minute.)
- **Key idea: the pull of the probable.** The model is drawn toward what usually comes next: familiar names, conventional phrasings, and arguments that link causes together the way most historical prose does.

**Part B. Attention, the context window, and position (5 min)**

- **Attention** is how the model weighs earlier tokens when choosing the next one. It does not weigh them equally.
- The **context window** is everything the model can take into account at once: your message, pasted documents and the conversation so far. Having something in the window does not mean it was used.
- **Position effects.** Researchers testing question answering over many documents found that models used information at the beginning and end of a long input better than information in the middle, and did worse overall as inputs grew, even models designed for long inputs (Liu et al., "Lost in the Middle," *TACL*, 2024). A 2025 study of 18 models found reliability declining unevenly with input length even on simple tasks, and declining faster when the answer was worded differently from the question or surrounded by similar-looking distractors (Hong, Troynikov and Huber, "Context Rot," Chroma, 2025).
- **Cross-disciplinary connection.** Students who have taken psychology may recognize the shape: human free recall also favors the first and last items in a list (primacy and recency effects). Use this as an analogy only; the mechanisms are different, and that difference is worth a sentence of discussion.

**Part C. Three resources, three limits (4 min)**

Put this table on the board:

| Dimension | Training scale | Answer-time reasoning | The context you supply |
|---|---|---|---|
| What it is | Patterns learned from very large amounts of text before release | Extra intermediate steps the model writes out while answering, before the final answer | The documents and instructions in the window right now |
| What it improves | Breadth, fluency, general competence | Multi-step logic, checking an argument, planning | Grounding in your specific sources |
| What it cannot fix | Errors or gaps in the training text; events after training | A missing fact or a false premise; more steps can elaborate an error | Material the model attends to weakly; material you left out |
| Who controls it | The developer | Partly you, through settings that let the model reason longer | You |

Offer the analogy aloud rather than on the board: training scale is a scholar's education, answer-time reasoning is the time they spend deliberating over this problem, and the context is the books open on the desk. Researchers increasingly treat the first two as one budget with trade-offs between them: a model can be built smaller and then given more time to reason when it answers.

**Reconciling with Week 1 (2 min).** Return to the hypotheses from Block 1 and let students re-explain the Week 1 Case 2 error with today's terms: smooth causal prose is highly probable text. Then refine one Week 1 criterion. *Conflict vs. Structure* said that organizing bounded text is a reasonable job for computation. Today adds a condition: "bounded" has to mean bounded in size and in placement, not only in topic.

### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Objective:** Use today's mechanics to explain three realistic outcomes, and turn the explanations into a checklist for preparing context.

**Setup (2 min).** Pairs. Hand out the three cases. Tell students: "Every one of these students made a reasonable choice. Your job is to explain, using today's terms, what the model was doing."

#### Lab handout (constructed for teaching)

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
> She pastes only that part (about 2,000 words), not the whole book, and puts her request after the text: "Reconstruct this argument as numbered premises and a conclusion, and tell me which sentence each premise comes from. Then say which premise you think is weakest." She asks twice: once normally and once with a setting that lets the model reason at length before answering. (Earlier she had formatted her bibliography with the quick default.)
>
> The longer answer notices that "experience" seems to be used in two senses. She confirms this against the text. Checking the cited sentences, she also finds that the longer answer attributed one premise to a sentence that says something else.

**Instructor key (not on the handout)**

- **Case 1. Position effects and false coverage.** The missed interviews sit in the middle of a very long input. Notice the second failure: the summary sentence generalizes from an incomplete set, so the omission changed the finding, not just the count. That links back to Week 1's false coherence. Listen for students who say "it didn't read them"; push them toward "it read them and weighed them weakly."
- **Case 2. The pull of the probable.** Three changes, in rising order of subtlety: the rarer surname became the more common one; "Center," a place name, became "the Center," a generic noun; and "are minded to" (inclined to) became "intend to," a stronger commitment. Each is a familiar modern continuation. The instruction not to change names did not prevent it, because the model does not know which tokens are names unless that is clear from context. Listen for "hundredweight": that change is correct, and pairs should be able to say why it differs from the others.
- **Case 3. Deliberate context and deliberate reasoning time.** Three decisions: she limited the text to the passage under study, she placed her request after the text, and she matched reasoning time to the task (long for argument analysis, short for formatting). The longer answer was better and still wrong in one place, and only her own checking found it.

#### Pair discussion (13 min)

1. **Case 1:** The model received all 40 transcripts. Why did it miss four, and what does their location suggest? How did the omission change the student's conclusion?
2. **Case 2:** The student told the model not to change names or meaning. Find every change and sort them into "spelling" and "something else." Why would the "something else" changes be harder to catch than a typo?
3. **Case 3:** Name the three decisions the student made about context and reasoning time. Which would you be most likely to skip, and what would it cost you?

#### Whole-class synthesis: Context Economy Checklist (10 min)

Debrief each case for about a minute and a half (5 min), using the "listen for" notes above. Then build the checklist on the board with the class (5 min):

1. **Relevance over volume:** Include only what the question needs. A smaller, chosen set of sources beats a larger, unread one.
2. **Position:** Place the question where it will be weighed, after the material, and do not leave key passages buried in the middle of a long input.
3. **The probable vs. the particular:** Verify rare names, places, dates, quotations and period language by hand. The model is pulled toward familiar versions.
4. **Deliberation matched to the task:** Give multi-step reasoning more time; do not expect more reasoning time to supply missing facts; and treat a longer answer as a better draft, not as a checked one.

### Block 4. Exit Ticket & Week 3 Bridge (10 minutes)

**Exit ticket: Context Budget (7 min).** Choose one reading set or source collection you will work with this week, in any course. Write three lines:

1. **Context budget:** If you use AI on it, what exactly will you include, and what will you leave out?
2. **Probability hazard:** Which names, terms, dates or quotations would you check by hand?
3. **Deliberation choice:** Quick answer, longer reasoning, or no AI for this task? Why?

**Bridge to Week 3 (3 min).** Return to Case 1. The student had no way to see which transcripts the model had actually checked before it answered; she found out a week later, by hand. Ask the class to hold this question until next week: *What if the instructions themselves required the model to show its evidence, transcript by transcript, before giving a conclusion?* Week 3 moves from conversational requests to designed interfaces: system instructions, worked examples, explicit constraints and required output formats.

**Closing bridge question:** How could you design instructions that make a model show what it used before it answers?

## Sources

- Liu, N. F., et al. "Lost in the Middle: How Language Models Use Long Contexts." *Transactions of the Association for Computational Linguistics* 12 (2024): 157–173. https://arxiv.org/abs/2307.03172 (accessed 2026-11-16).
- Hong, K., Troynikov, A., and Huber, J. "Context Rot: How Increasing Input Tokens Impacts LLM Performance." Chroma, July 2025. https://research.trychroma.com/context-rot (accessed 2026-11-16).
- Roberts, N., et al. "Test-Time Scaling Makes Overtraining Compute-Optimal." arXiv:2604.01411, 2026; COLM 2026. https://arxiv.org/abs/2604.01411 (accessed 2026-11-16).
- Hume, D. *An Enquiry Concerning Human Understanding* (1748), Section IV. Public domain.
