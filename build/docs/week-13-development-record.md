# Week 13 Development Record

Full record of how the current Week 13 lesson was produced: every filled prompt (generation, audit and, from edition 2026-draft-3, the plain-language rewrite), the research notes, the audit findings and the latest draft before its audit. The final lesson is in the Week 13 Lesson Plan document.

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
- **Incoming Bridge from Last Week:** Why is your workflow proportional, and what would change your answer in five years?
- **Prior Checklists Established:** Week 1: Computation vs. Human Judgment: Accountability; Productive Friction; Conflict vs. Structure; Negative Constraints | Week 2: Context Economy: Relevance over Volume; Position; The Probable vs. the Particular; Deliberation Matched to the Task | Week 3: Harness Design: Separate rules from material; Examples illustrate, not define; Every schema needs an exit; Evidence before verdict | Week 4: Deployment Fit: Data first; Host, not license; Capability where it matters; Inheritance | Week 5: Delegation Boundaries: Read, write, send, spend; Voice; Totals, not just actions; Coverage | Week 6: Feedback Loop Design: External grounding; Proxy watch; Stop rules; Change log | Week 7: Compute Proportionality: Smallest adequate tool; Count the multiplier; Trigger on change, not on the clock; Estimate and disclose | Week 8: Strategy Claims: Primary documents first; Vantage points; Translation; Indicators | Week 9: Trace Audit & Containment: Find the first divergence; Provenance travels with claims; Content is data, not instructions; Check across the whole run | Week 10: Agent Accountability: Identity is not permission; A human behind it is not a human deciding; Consent travels with data; Count total effects | Week 11: Deliberate Workflow Rubric: Allocation with reasons; Boundaries; Evidence; Audit and disclosure
- **Case Topics Already Used (Do Not Repeat):** Sophocles, Antigone; Causes of the 1848 revolutions; Definitions of liberty in primary sources; Factory-closure oral-history interviews; 1810s Quaker merchant letter (constructed); Hume, Enquiry, Section IV Part II; Peer essay feedback with a rubric (education, writing); Framing in legislative floor speeches on a farm bill (political science); Provenance of a 19th-century painting with a 1938-1946 gap (art history); Code-switched community interview transcripts under a review-board protocol (anthropology); Town newspapers and donated family letters naming living descendants (local history, archives); Morphological tagging of medieval Latin charters (classics); Campus literary magazine submissions (creative writing, editing); Thesis research trip to a state archive with grant budget (history); City council agenda monitoring for the campus newspaper (journalism, civic life); Translating Montaigne's Essais (French literature, translation studies); Annotated bibliography on rural broadband and civic participation (sociology); 1880s wheat price tables from market reports (economic history); Index of 19th-century hymn titles (religious studies); Always-on monitoring of state water-policy news (political science); 1930s Soil Conservation Service field reports (environmental history); Campus op-ed on US and Chinese AI strategy (journalism, international relations); Word-frequency analysis of a translated Chinese policy document (translation, political science); Debate preparation on measures of technological leadership (rhetoric, economics); Annual report of a community history nonprofit (public history); Disputed origin of a town's name from genealogy sources (local history); Metadata for 400 folk song recordings (ethnomusicology); Class trip tickets with proof-of-human limits (theater studies); Downloading a county historical society's newsletters for model training (digital humanities); AI drafting in a city housing office (sociology of work, public administration); Reconstruction-era Ohio newspapers for a thesis (history); Handwritten letters from the 1918 influenza epidemic (public health history); Pennsylvania Dutch heritage-language documentation (linguistics)

#### Target Session Specification
- **Week & Title:** Week 12: Capstone Portfolio Defense & Future Horizons
- **Syllabus Focus:** Evaluating student-engineered AI toolkits and forecasting capability timelines.
- **Session Goals:** (1) Defend the personal Deliberate AI Toolkit, demonstrating task-proportionality and ethical containment. (2) Assess emerging capability horizons (5- to 10-year timelines) and outline strategies for maintaining human cognitive agency.

- **Prerequisite boundary:** Capstone session; draws on all prior weeks.
- **Edition adjustment:** Planned exception to the four-block arc: gallery defense (three 13-minute rotations of four presenters) plus a horizons discussion, for 12 students.

Generate the complete Session Title Options, 4-Row Overview Table, and Detailed Instructor Guide.


## Prompt: 02-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.


## Prompt: 03-d3-rewrite-prompt


You are revising one week of the 60-minute university lesson plan for "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts" for the Wilmington College Honors 15-week edition (2026-draft-3).

#### Source
- The current Instructor Guide for this week: content/weeks/week-13/lesson.md (edition 2026-draft-2, v3).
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
- **Week 13 (Draft 3): Workshop: Peer Review, Practice Questions, Looking Ahead**
- **Syllabus entry:** **Week 13. Workshop: Peer Review, Practice Questions, Looking Ahead.** Pairs review each other's toolkits and practice answering questions. We discuss why oral examination tests understanding in ways a written product can't, and look ahead five to ten years at what AI may do next and how to keep thinking for yourself. Final toolkit due, so peer examiners can read it before Week 14.
- **Incoming bridge (from the previous week):** Why is your workflow right-sized, and what would change your answer in five years?
- **Week-specific changes:** Rebuilt from Draft 2 Week 12 (gallery defense and future horizons). The gallery defense is removed: defenses are now oral examinations in Weeks 14-15. Week 13 returns to the standard four parts: why oral examination; the look ahead (METR trend with caveats; AI 2027, AI as Normal Technology and their Common Ground), shortened; a peer review and practice-questioning lab; an Oral Defense Checklist; an exit ticket with one commitment for thinking for yourself (from Draft 2's Cognitive Agency Commitments). Final toolkits due; peer examiners assigned.

Output the complete revised Instructor Guide.


## Prompt: 04-d3-audit-prompt


Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples. Then output the revised, final Instructor Guide.

[ADDED 2026-draft-3] Also check the draft against the approved course word list (content/lexicon/lexicon.json, checked by scripts/lint_lexicon.py): no replaced terms in student-facing text, kept terms defined at first use, and every week reference renumbered for the 15-week schedule.


## Research notes


## Week 12 research notes

- METR, "Measuring AI Ability to Complete Long Tasks" (Mar 19, 2025; arXiv:2503.14499): 50%-task-completion time horizon; doubling ~7 months since 2019, possibly faster in 2024; tasks from software engineering, ML and cybersecurity (RE-Bench, HCAST, short tasks).
- Time Horizon 1.1 (Jan 2026): 228 tasks (AI 2027 tracker). Early 2026: a leading model ~14.5 hours; fitted doubling ~123 days since 2023 (OfficeChai); ~129 days since 2023 and ~188 days all-time (Dror Poleg dashboard); estimates above ~16 hours unreliable due to suite saturation (AI 2027 tracker citing METR). Secondary.
- AI 2027 (Kokotajlo, Alexander, Larsen, Lifland, Dean; April 2025); AI as Normal Technology (Narayanan, Kapoor; Knight First Amendment Institute, April 15, 2025); "Common Ground" joint article, Asterisk Magazine, Nov 12, 2025: agree AI is a normal technology prior to strong AGI; near-term expectations and policy priorities overlap.
- Rotation arithmetic: 12 students; 3 rotations x 4 presenters; 8 visitors per rotation, 2 per station; 13 min = 5 + 5 + 2 + 1.


## Audit findings


## Week 12 stress-test audit of draft v1

### Pacing realism

1. **The instructor cannot observe twelve defenses in 39 minutes, and v1 never says how the defense is graded.** With four simultaneous stations, the instructor sees roughly three minutes of each. **Fix:** state the grading basis: the toolkit submitted in Week 11 carries most of the weight, informed by the peer rubric sheets and partial observation; offer an alternative (recorded or office-hour defenses) as a placeholder decision.
2. **Thirteen-minute rotations leave no time to move.** **Fix:** 5 minutes of defense, 5 of questions, 2 of scoring and 1 to rotate; post a visible timer.

### Accuracy and currency

3. **The capability trend is a year out of date and lacks caveats.** METR's March 2025 paper reported a doubling time of about seven months since 2019, possibly faster in 2024. Updates in 2026 (Time Horizon 1.1, with a larger task suite) put the doubling time at roughly four months since 2023, with a leading model at about 14.5 hours on its tasks in early 2026. METR and others caution that the tasks are software, machine-learning and cybersecurity work; that 50% reliability is not dependable performance; and that estimates above about 16 hours are unreliable because the task suite saturates. **Fix:** present the trend with these caveats and sources, marking secondary summaries.

### Balance

4. **The two forecasts are caricatured.** "AI 2027" is presented by its authors as a scenario, not a prediction. "AI as Normal Technology" does not understate impact; it compares AI to electricity and the internet. In November 2025 the two sets of authors published a joint article on their common ground, agreeing that AI behaves as a normal technology at least until strong AGI and that near-term policy priorities overlap. **Fix:** describe each fairly and add the joint article.

### Methodology compliance

5. **Ready-to-print artifacts and a 4-point synthesis are missing.** **Fix:** add a printable scoring sheet with the Week 11 descriptors and a station card with the required questions; turn Part C into a class-built 4-point "Cognitive Agency Commitments" list, which serves as the course's final checklist.

### Liberal arts depth

6. **Forecasting is treated as data, not as a genre.** Scenario writing and forecasting have their own histories and rhetorical conventions; a scenario persuades through narrative detail, a forecast through probabilities and base rates. **Fix:** add one discussion question on genre, and return to Week 1's opening question (oracle or partner?) to close the arc.

### Closing

7. **"Invite feedback" is vague.** The course is published as a draft edition that changes in response to feedback. **Fix:** make the closing concrete: the end-of-course survey asks which week should change most and how, students can audit the course's own development record, and the next edition will credit the feedback that changed it.


## Audit findings (Draft 3 plain-language rewrite)


## Week 13 audit (Draft 3)

1. **Structure.** The Draft 2 gallery format, an exception to the four-part session, is gone. The defenses are now oral examinations in Weeks 14–15, so Week 13 returns to the standard four parts with the standard timings. The slide spec's block override was removed to match.
2. **Pacing: Part 2B packs a trend, two forecasts, their common ground and a question about genre into 10 minutes.** **Fix:** the genre question is marked "if time allows". The trend is held to 4 minutes and the forecasts to 6.
3. **Pacing: reading a toolkit draft in 4 minutes.** A full toolkit can't be read in 4 minutes. **Fix:** partners read only the who-does-what map and audit rubric (about a page each). The full final toolkit reaches examiners 48 hours before the defense.
4. **Prerequisite leak: "strong AGI".** The term appears in the summary of the joint article. **Fix:** glossed as "AI that can do most of what people can".
5. **Fairness of oral examination.** The draft names the known problems (nerves, accents, confidence mistaken for understanding, uneven questions) and the course's answers: a public rubric, known question types, a practice round, examiners preparing from the written toolkit, and the instructor scoring every defense. An instructor note frames these as design choices to test, with Week 15 collecting student feedback on them. Placeholders cover accommodations and the method for assigning examiners.
6. **Continuity.** The four commitments, which were the class-built "Cognitive Agency Commitments" in Draft 2, are now offered on a slide for students to choose from in the exit ticket. Their week references were renumbered (for example "Weeks 5, 6, 10, 11" for auditing). "Engineer the middle" became "Design the steps in between".
7. **Facts and sources.** The METR figures (with the secondary-source flag) and the three readings are unchanged from Draft 2. The history of oral examination (medieval disputation, the viva voce) is stated generally and needs no new source.


## First draft (v4)


## Week 13: Workshop: Peer Review, Practice Questions, Looking Ahead

### Session title options

**Primary (syllabus):** Workshop: Peer Review, Practice Questions, Looking Ahead

**Alternatives:**

- Seminar: Say It Out Loud
- LMS module: Week 13: Preparing for the Oral Defense
- Discussion-led: Why Ask Out Loud?
- Short form: Practice Round

### Session overview (60 minutes)

| Time | Duration | Part | What happens |
|---|---|---|---|
| 0:00–0:10 | 10 min | 1. Recap and Today's Question | Why is your workflow right-sized? How the oral defenses will work |
| 0:10–0:25 | 15 min | 2. New Ideas | Why examine out loud, and what makes it fair; a look ahead: a capability trend and two forecasts |
| 0:25–0:50 | 25 min | 3. Lab: Try It, Then Build a Checklist | Pairs review each other's toolkit drafts and run a practice defense (15 min); the class builds an Oral Defense Checklist (10 min) |
| 0:50–1:00 | 10 min | 4. Exit Ticket and Next Week | One commitment for thinking for yourself; peer examiner assignments |

Final toolkits are due at the end of this week, so peer examiners can read them before Weeks 14–15.

### Detailed instructor guide

#### Part 1. Recap and Today's Question (10 minutes)

**Objective:** Connect last week's question to the defense, and make the defense format clear enough that nobody walks in surprised.

- **The bridge (3 min).** Read last week's closing question: *Why is your workflow right-sized, and what would change your answer in five years?* Take two answers. Tell students that the first half is the question they will answer in their defense; the second half is today's look ahead.
- **How the defense works (5 min).** Walk through the format from the syllabus: six defenses per session, 10 minutes each. You present for 3 minutes, then answer 5 minutes of questions from two assigned peer examiners and then the instructor; 1 minute for scoring; 1 minute to change over. Show the four rubric criteria now: **explain** the workflow, **justify** the choices, **answer a challenge**, **name the limits**. Say plainly that "I don't know, and here is how I would find out" can be a strong answer.
- **Accommodations (2 min).** Invite anyone who would like a different format, or extra time, to talk to you this week. **[PLACEHOLDER: accommodations and an alternative format, set with the college's accessibility office.]**

#### Part 2. New Ideas: Examining Out Loud, and Looking Ahead (15 minutes)

**A. Why examine out loud (5 min)**

- **An old practice.** Medieval universities examined students through disputation: defending a position against challenges, in public. Doctoral candidates still defend a thesis in an oral examination, the viva voce ("with the living voice"). Oral exams test something a written product can't: whether you can think on the spot about your own work.
- **Why now.** AI can help write a product. It can't answer questions for you in the room. An oral defense is one way to see understanding directly, and it matches this course's AI use policy: the goal is to make your reasoning visible.
- **What makes it fair.** Oral exams have known problems: nerves, accents, confidence mistaken for understanding, and examiners who ask different students very different questions. The course's answers: the rubric is public now; the kinds of questions are known in advance; every student gets a practice round today; examiners prepare from the written toolkit; and the instructor scores every defense, with peer scores as a second view. *Instructor note:* these are design choices to test, not settled solutions. Week 15 asks students what worked.

**B. Looking ahead (10 min)**

- **A capability trend, with caveats (4 min).** The research group METR measures a "time horizon": the length of task, counted in the working time of skilled people, that AI agents complete with 50 percent success. In March 2025 it reported that this horizon had doubled about every seven months since 2019. Updates in 2026, with a larger set of tasks, put the doubling at roughly four months since 2023, with a leading model at about 14.5 hours on METR's tasks in early 2026. State the caveats plainly: the tasks are software, machine-learning and cybersecurity work, not the reading, interpreting and arguing this course has studied; 50 percent success isn't dependable performance; and estimates above about 16 hours are unreliable because the task set runs out of longer tasks. Ask: what would a time horizon for humanities work even measure?
- **Two forecasts and their common ground (6 min).** Students read these for today.
  - **"AI 2027"** (Kokotajlo, Alexander, Larsen, Lifland and Dean, April 2025) is written as a scenario: a detailed story of very rapid progress toward AI that surpasses humans within a few years. Its authors present it as one plausible path, not a certainty.
  - **"AI as Normal Technology"** (Narayanan and Kapoor, April 2025) argues that AI will spread the way earlier general-purpose technologies such as electricity and the internet did: transforming society, but over decades, slowed by the time institutions take to adopt it. The authors stress that "normal" doesn't mean minor.
  - **Common ground.** In November 2025 the two sets of authors published a joint article noting that they agree AI behaves as a normal technology at least until what they call strong AGI, and that many near-term policy priorities overlap.
  - **One question for the room.** A scenario persuades through detail; a forecast through probabilities; an essay through historical comparison. How does each form shape what readers come away believing?

#### Part 3. Lab: Try It, Then Build a Checklist (25 minutes)

**Objective:** Review a partner's toolkit draft against the Deliberate Workflow Rubric, rehearse a short defense with real questions, and turn what the class learns into a checklist for defending and examining.

**Practice round in pairs (15 min)**

1. **Read (4 min).** Swap toolkit drafts. Read your partner's who-does-what map and audit rubric. Write two questions using the examiner's question types (below).
2. **First practice defense (5 min).** Partner A presents for 90 seconds. Partner B asks questions for about 3 minutes. Thirty seconds of feedback: one strength, one thing to fix before the final.
3. **Second practice defense (5 min).** Switch roles.
4. **Note (1 min).** Each of you writes down the question that was hardest to answer.

**The examiner's question types (handout and slide)**

- **Explain:** "Walk me through what happens at step three."
- **Justify:** "Why did you hand this step off and keep that one?"
- **Challenge:** "What if your test items don't cover the material you'll actually process?"
- **Limits:** "What can't your workflow guarantee?"

**Whole-class checklist (10 min)**

Ask three or four students for the question that was hardest to answer, and why (4 min). Then build the **Oral Defense Checklist**, with two points for defending and two for examining (6 min):

1. **Lead with the why:** Spend your 3 minutes on your choices and their reasons, not on describing tools.
2. **Answer the question asked:** If you don't know, say so, and say how you would find out. Naming a limit is a strength.
3. **Ask about reasoning, not memory:** Good questions ask why, what if and what can't it do, not "what was the exact number?"
4. **Follow up once:** If an answer is vague, ask one follow-up question. Then let it go.

**Instructor key (circulate during practice)**

- **Listen for presentations that list tools.** Steer students toward choices and reasons; the rubric rewards justification.
- **Listen for "gotcha" questions.** Remind examiners that the aim is to let classmates show what they understand, including where their workflow is weak.
- **Listen for students who freeze.** Model a good "I don't know" answer for the class.
- **The hardest questions are useful.** Collect a few, anonymously, to show next week as examples of good examining.

#### Part 4. Exit Ticket and Next Week (10 minutes)

**Exit ticket: one commitment (7 min).** The slide shows four commitments drawn from the term. Pick the one that matters most for your own work, and write three lines:

1. **The commitment** you chose, in your own words.
2. **Where it applies:** One task in the next year where it will matter.
3. **What would change it:** What development in AI would make you revisit it?

The four commitments:

1. **Keep the framing:** The question, the interpretation and the argument stay yours, whatever the tools can do (Weeks 1 and 12).
2. **Design the steps in between:** Hand off limited, checkable work with clear instructions, to the smallest tool your own evaluation shows is good enough, running where it is allowed to run (Weeks 2–4, 7–9).
3. **Audit what comes back:** Evidence before verdict, a source for every claim, and someone answerable for every action taken in your name (Weeks 5, 6, 10, 11).
4. **Revisit who does what:** Capabilities and costs will change. Re-run your evaluations and re-examine what you hand off at least once a year, asking each time what thinking it would replace (Weeks 9, 12).

**Next week (3 min).** Final toolkits are due by **[PLACEHOLDER: day and time]**. Post the defense order and the peer examiner assignments: each student examines two classmates and receives their final toolkits 48 hours before the defense. **[PLACEHOLDER: how examiners are assigned, e.g., at random, avoiding pairs who practiced together today.]**

**Closing bridge question:** Why is your workflow right-sized? (You will answer it out loud next week.)

### Sources

- METR. "Measuring AI Ability to Complete Long Tasks." March 19, 2025 (Time Horizon 1.1 page, updated 2026). https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/ (accessed 2026-11-16).
- 2026 time-horizon figures (about 14.5 hours for a leading model; roughly 123–129-day doubling since 2023; caution above about 16 hours) as summarized by OfficeChai, Dror Poleg's dashboard and the AI 2027 tracker. Secondary; confirm against METR's current page before teaching.
- Kokotajlo, D., Alexander, S., Larsen, T., Lifland, E., and Dean, R. "AI 2027." April 2025. https://ai-2027.com/ (accessed 2026-11-16).
- Narayanan, A., and Kapoor, S. "AI as Normal Technology." Knight First Amendment Institute, April 15, 2025. https://knightcolumbia.org/content/ai-as-normal-technology (accessed 2026-11-16).
- Kapoor, S., Narayanan, A., Kokotajlo, D., Lifland, E., et al. "Common Ground between AI 2027 & AI as Normal Technology." *Asterisk Magazine*, November 12, 2025.


## Version history

- **v1**, 2026-11-16, Claude Opus 5.5: First draft from the generation template, adapted to the gallery format.
- **v2**, 2026-11-16, Claude Opus 5.5: Revised after the stress-test audit: 7 findings, including grading basis, rotation timing, updated capability figures with caveats, fair characterization of both forecasts and their common ground, printable artifacts, a final 4-point list, and a concrete feedback close.
- **v3**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Final commitments updated for the redesigned Week 8.
  - 'Revisit the allocation' commitment now says to re-run task evaluations as models change (Weeks 8, 12).
  - Scoring sheet 'Evidence' level 4 and the 'Engineer the middle' commitment now include a task evaluation (Week 8).
  - Reason: Instructor decision, 2026-11-22: Week 8 redesigned around evaluations for model selection (2026-draft-2).
- **v4**, 2026-11-22, Claude Opus 5.5 at instructor's direction: Draft 3: rebuilt from Draft 2 Week 12 as the workshop and oral-exam preparation week, in plain language.
  - The gallery defense is removed (defenses are oral examinations in Weeks 14-15); returns to the standard four parts.
  - New Part 2A: why examine out loud, and what makes it fair.
  - Look ahead (METR trend, AI 2027, AI as Normal Technology, Common Ground) kept and shortened.
  - New lab: peer review of toolkit drafts and a practice defense; new Oral Defense Checklist.
  - Draft 2's Cognitive Agency Commitments become four commitments students choose from in the exit ticket.
  - Final toolkits due; peer examiner assignments posted (placeholders).
