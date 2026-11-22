---
week: 2
module: 1
version: v1
status: draft
generatedBy: Claude Opus 5.5 from prompts/01-generation-prompt.md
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
| 0:00–0:10 | 10 min | 1. Continuity, Framing & Norms | Revisit the Week 1 false causal chain; frame today as explaining it mechanically |
| 0:10–0:25 | 15 min | 2. Conceptual Framing | Tokens, next-token prediction, temperature, attention, context windows, context degradation, and pretraining scale vs. test-time reasoning |
| 0:25–0:50 | 25 min | 3. Subtle Applied Lab & Synthesis | Pair critique of three workflows (15 min), then a Context Economy Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket & Bridge | Context budget for a real reading task; preview Week 3 interfaces |

## Detailed instructor guide

### Block 1. Continuity, Framing & Norms (10 minutes)

**Objective:** Turn last week's puzzle into today's question, and set a stance of curiosity about mechanism rather than blame.

- Put the Week 1 question on the board: why did the chatbot invent a causal link between crop failures and print culture? Take three or four student hypotheses (5 min).
- Explain that today answers the question at the level of mechanism: the model was continuing text in the most statistically plausible way, and plausible historical prose links causes together (3 min).
- Situate the week: Weeks 1–3 build the foundations; Week 1 asked who should do the thinking, Week 2 asks what the machine is doing when it "reads," and Week 3 asks how to design instructions around that (2 min).

### Block 2. Conceptual Framing: From Tokens to Thinking Time (15 minutes)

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

### Block 3. Subtle Applied Lab & Criteria Synthesis (25 minutes)

**Setup (2 min).** Pairs. Tell students: "Each of these students did something reasonable. Use today's mechanics to explain what the model was actually doing."

#### Lab handout (constructed for teaching)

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

#### Pair discussion (13 min)

1. **Case 1:** The model saw all 40 transcripts. Why did it miss four? What does the location of the missed interviews suggest?
2. **Case 2:** The student told the model not to change names. Why did it change "Hollingshead" and add "the" before "Center"? Why might this be harder to catch than a misspelling?
3. **Case 3:** What three decisions did the student make about context and reasoning time? Which one would you be most likely to skip?

#### Whole-class synthesis: Context Economy Checklist (10 min)

1. **Relevance over volume:** Include only the material the question needs.
2. **Position:** Put the question where the model will weigh it, and do not bury key material in the middle.
3. **The probable vs. the particular:** Verify rare names, dates, places and terms; the model is pulled toward familiar versions.
4. **Deliberation matched to task:** Use extended reasoning for multi-step logic, not for fact recall, and treat a longer answer as a draft, not proof.

### Block 4. Exit Ticket & Week 3 Bridge (10 minutes)

**Exit ticket (7 min).** Choose one reading set you will work with this week.

1. **Context budget:** What will you include and leave out if you use AI on it?
2. **Probability hazard:** Which names, dates or terms would you verify by hand?
3. **Deliberation choice:** Fast or extended reasoning, and why?

**Bridge (3 min).** In Cases 1 and 2 the students wrote ordinary conversational requests. Next week: interfaces. How can you design instructions that force the model to show what it used before it answers?
