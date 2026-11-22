---
week: 2
module: 1
version: v3
status: draft-3-review
edition: 2026-draft-3
title: "How a Model Writes: Tokens, Memory Limits and Thinking Time"
---

# Week 2: How a Model Writes: Tokens, Memory Limits and Thinking Time

## Session title options

**Primary (syllabus):** How a Model Writes: Tokens, Memory Limits and Thinking Time

**Alternatives:**

- Seminar: What the Model Actually Reads
- LMS module: Week 2: How Models Read and Write
- Discussion-led: More Pages, Worse Answers? What Fits in a Model's Memory
- Short form: The Likely and the Particular

## Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | Return to Week 1's invented chain of cause and effect, and explain it by how the model works, not by blame |
| 0:10–0:25 | 15 min | 2. New Ideas | Tokens and predicting the next token; attention and the context window; why placement matters; training compared with thinking time |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs examine an oral-history search, a modernized letter and a reconstruction of Hume's argument (15 min), then build a Context Window Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | Plan what goes into the model for a real reading task this week; preview of Week 3 |

## Detailed instructor guide

### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Turn last week's puzzle into today's question. Stay curious about how the system works, not critical of the people using it.

**Return to the puzzle (5 min).** Write last week's closing question on the board: *Why did the chatbot invent a causal link between crop failures and print culture that the student never asked for?* Take three or four guesses from the room without correcting them. Write them at the side of the board; you will come back to them at the end of Part 2.

**Name the stance (2 min).** Tell students that today's explanations are about how the system works, not about anyone's judgment. A student who asked for a "cohesive paragraph" got what the system tends to produce. Understanding how it works is what lets you design around it.

**Place the week (3 min).** Module 1 covers how AI models work. Week 1 asked who should do the thinking. Week 2 asks what the model is doing when it "reads" what you give it. Week 3 asks how to write instructions that take that into account.

### Part 2. New Ideas: From Tokens to Thinking Time (15 minutes)

**Objective:** Give students a working picture of how a language model takes in text and writes its answer, clear enough to predict where it will fail.

**A. Tokens and predicting the next token (4 min)**

- A **token** is a chunk of text, often part of a word. A model reads and writes text one token at a time. Common words are often one token; rarer words split into pieces. As a rough guide, English runs about three tokens for every four words, but rare names, old spellings and many non-English words split into more pieces.
- The model writes one token at a time. At each step it works out how likely every possible next token is, given everything before it, and picks from among the likely ones.
- **Board demonstration.** Write *Hollingsworth* and *Hollingshead* side by side. Explain that the more common surname is likely to be stored as fewer, more familiar pieces, and that after "Holling" the model has seen one ending far more often than the other. (The exact splits depend on the model; if you have a projector, a free online tokenizer viewer makes this concrete in under a minute.)
- **Key idea: the pull of the likely.** The model is drawn toward what usually comes next: familiar names, familiar phrasing, and arguments that link causes together the way most history writing does.
- **Hallucination.** When the likely words describe something that isn't there, such as a quotation no one wrote or a source that doesn't exist, the result is called a **hallucination**: a confident, fluent claim with nothing behind it. It sounds just as sure as a correct answer, which is why it is hard to catch.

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

### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Use today's ideas to explain three realistic outcomes, and turn the explanations into a checklist for preparing what you give a model.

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
> She pastes only that part (about 2,000 words), not the whole book, and puts her request after the text: "Reconstruct this argument as numbered premises and a conclusion, and tell me which sentence each premise comes from. Then say which premise you think is weakest." She asks twice: once normally, and once with a setting that lets the model think at length before answering. (Earlier she had formatted her bibliography with the quick default.)
>
> The longer answer notices that "experience" seems to be used in two senses. She confirms this against the text. Checking the cited sentences, she also finds that the longer answer linked one premise to a sentence that says something else.

**Instructor key (not on the handout)**

- **Case 1. Where things sit, and a false sense of coverage.** The missed interviews sit in the middle of a very long input [position effects]. Notice the second failure: the summary sentence generalizes from an incomplete set, so the omission changed the finding, not just the count. That links back to Week 1's Case 2. Listen for students who say "it didn't read them"; push them toward "it read them and weighed them weakly."
- **Case 2. The pull of the likely.** Three changes, in rising order of subtlety: the rarer surname became the more common one; "Center," a place name, became "the Center," a general noun; and "are minded to" (inclined to) became "intend to," a stronger commitment. Each is a familiar modern continuation. The instruction not to change names didn't prevent it, because the model doesn't know which tokens are names unless the text makes that clear. Listen for "hundredweight": that change is correct, and pairs should be able to say why it differs from the others.
- **Case 3. Deliberate choices about text and thinking time.** Three decisions: she limited the text to the passage under study, she put her request after the text, and she matched thinking time to the task (long for argument analysis, short for formatting). The longer answer was better and still wrong in one place, and only her own checking found it.

#### Pair discussion (13 min)

1. **Case 1:** The model received all 40 transcripts. Why did it miss four, and what does their location suggest? How did the omission change the student's conclusion?
2. **Case 2:** The student told the model not to change names or meaning. Find every change and sort them into "spelling" and "something else." Why would the "something else" changes be harder to catch than a typo?
3. **Case 3:** Name the three decisions the student made about what to give the model and how long to let it think. Which would you be most likely to skip, and what would it cost you?

#### Whole-class checklist (10 min)

Debrief each case for about a minute and a half (5 min), using the "listen for" notes above. Then build the **Context Window Checklist** on the board with the class (5 min):

1. **Relevance over volume:** Include only what the question needs. A smaller set of sources you chose beats a larger set you haven't read.
2. **Placement:** Put the question after the material, where it will be weighed. Don't leave key passages buried in the middle of a long input.
3. **Check the unusual:** Check rare names, places, dates, quotations and old-fashioned language by hand. The model is pulled toward familiar versions.
4. **Thinking time to fit the task:** Give problems with several steps more thinking time. Don't expect thinking time to supply missing facts. Treat a longer answer as a better draft, not a checked one.

### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: what goes in (7 min).** Choose one reading set or collection of sources you will work with this week, in any course. Write three lines:

1. **What goes in:** If you use AI on it, what exactly will you include, and what will you leave out?
2. **Check by hand:** Which names, terms, dates or quotations would you check yourself?
3. **Thinking time:** Quick answer, longer thinking, or no AI for this task? Why?

**Bridge to Week 3 (3 min).** Return to Case 1. The student had no way to see which transcripts the model had actually checked before it answered; she found out a week later, by hand. Ask the class to hold this question until next week: *What if the instructions themselves required the model to show its evidence, transcript by transcript, before giving a conclusion?* Week 3 moves from chatting with a model to designing instructions: standing instructions, examples, clear limits and a set format for the answer.

**Closing bridge question:** How could you design instructions that make a model show what it used before it answers?

## Sources

- Liu, N. F., et al. "Lost in the Middle: How Language Models Use Long Contexts." *Transactions of the Association for Computational Linguistics* 12 (2024): 157–173. https://arxiv.org/abs/2307.03172 (accessed 2026-11-16).
- Hong, K., Troynikov, A., and Huber, J. "Context Rot: How Increasing Input Tokens Impacts LLM Performance." Chroma, July 2025. https://research.trychroma.com/context-rot (accessed 2026-11-16).
- Roberts, N., et al. "Test-Time Scaling Makes Overtraining Compute-Optimal." arXiv:2604.01411, 2026; COLM 2026. https://arxiv.org/abs/2604.01411 (accessed 2026-11-16).
- Hume, D. *An Enquiry Concerning Human Understanding* (1748), Section IV. Public domain.
