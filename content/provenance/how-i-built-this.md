---
title: "How I Built This: Cognitive Engineering I"
version: "1.0"
date: 2026-11-22
covers: editions 2026-draft-1, 2026-draft-2 and 2026-draft-3
sources: content/provenance/instructions-log.md; content/editions/*.json; content/weeks/*/meta.json, prompts/, versions/, audit*.md; content/sources.json; git history
---

# How I Built This: Cognitive Engineering I

*A record of how the course "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts" was made with AI tools, written to the same standard the course asks of students.*

Version 1.0, 2026-11-22. Covers editions 2026-draft-1 (12 weeks), 2026-draft-2 (Module 3 redesign) and 2026-draft-3 (Wilmington College Honors, 15 weeks, plain language).

## HIB-0. Why this record exists

The course's AI use policy applies to the course itself:

> AI tools are neither banned nor treated as autopilots in this course. You may use them on any assignment, provided you document how you used them: what you asked, what constraints you set, what you rejected, and how you checked the output against sources. Undocumented use is treated as a gap in the work, the same way an uncited quotation would be. The goal of the documentation is to make your reasoning visible, not to police you.

So each step below answers the policy's four questions: **Asked**, **Limits set**, **Rejected or changed**, and **Checked**. Every section has an ID (HIB-1, HIB-3.2 and so on), so a talk, a paper or a student can cite a specific step. The full evidence for each step is in the course repository and is listed in HIB-9.

## HIB-1. Who did what

| Role | Who | What they did |
|---|---|---|
| Instructor and author | Tom Silver | Set the course's purpose, structure and policy; wrote or commissioned the original materials; made every decision recorded in the instructions log; reviewed drafts |
| Original drafting tool | Google Gemini (before 2026-11-16) | Helped the instructor draft the original Reusable Lesson Design Methodology, the Week 1 lesson and a syllabus revision. Those originals are kept unchanged in `content/provenance/source-materials/` |
| Production tool | Claude Opus 5.5, in claude.ai agent sessions (2026-11-16 to 2026-11-22) | Reviewed the originals; proposed the approach; researched current facts; generated and audited the lessons; rewrote them in plain language; built the slide decks, documents and scripts; published to Google Drive |
| Scripts | Written in the course repository | Fill prompts from the continuity log, build decks and documents, check the word list, record versions |

**Where judgment stayed with the instructor:** what the course is for; what each module should teach; what to cut (most of the geopolitics week); what to keep (five minutes of it); the 15-week structure; using oral defenses; the word list; and when to proceed. The AI drafted, checked and proposed. It didn't decide any of these.

## HIB-2. Starting point: the instructor's originals (before 2026-11-16)

- **Asked:** The instructor, working with Gemini, wrote a lesson design methodology (a 60-minute, four-block session; a two-turn "generate, then audit" workflow; verbatim prompt templates), a full Week 1 lesson, "Beyond the Oracle", and a syllabus revision.
- **Limits set:** The methodology's rules: humanities and social science examples only; subtle lab cases, not caricatures; no concepts from later weeks; a non-moralizing stance.
- **Rejected or changed:** These are preserved as source material, not edited. Changes made later are recorded in the steps below.
- **Checked:** The originals are kept as PDFs and text in `content/provenance/source-materials/`, so later versions can be compared with them.

## HIB-3. Edition 2026-draft-1: the first 12 weeks (2026-11-16)

### HIB-3.1 Review before building

- **Asked:** "Observe the attached instructions … Create each of the Lessons and place them in a google drive folder. Create Slides for each week … Review and suggest approach" (instructions log, 2026-11-16 22:09 ET).
- **Limits set:** Review first; build nothing until the instructor agreed to an approach.
- **Rejected or changed:** The review found and reported:
  - the syllabus's citation markers [1–9] couldn't be traced to sources;
  - the syllabus wrongly described xAI's Grok Bot as a developer tool;
  - Week 1 lacked the required title options;
  - twelve sequential defenses can't fit in 60 minutes;
  - Weeks 6 and 9 overlapped;
  - Week 8 risked the false binary the methodology warns against;
  - the syllabus read as a revision memo, not a student document.
- **Checked:** The three agent products named in Week 5 (Meta Muse, OpenAI Dots, xAI Grok Bot) were checked against current news coverage before any lesson was written.

### HIB-3.2 Decisions and the pilot

- **Asked:** The instructor's five decisions (placeholder grading, 12 students, a clean academic look, a pilot first), plus a new aim: publish the whole course, including drafts, prompts and sources, as a web product with student feedback, run as versioned draft editions (instructions log, 2026-11-16 22:22 ET).
- **Limits set:** One repository as the single source of truth. Every prompt, draft, audit and source is kept as data. Grading is left as marked placeholders. Weeks 1–2 are a pilot for review.
- **Rejected or changed:** Week 1 was reformatted, not rewritten. Its case labels moved into an instructor key so the handout wouldn't give away the answers.
- **Checked:** The instructor reviewed the pilot before anything else was built ("Review complete. Continue," 22:55 ET).

### HIB-3.3 Weeks 3–12, two passes each

- **Asked:** Generate the rest, module by module.
- **Limits set:**
  - Each week's generation prompt was filled automatically from the continuity log: last week's closing question, the checklists so far, and the case topics already used (which may not repeat).
  - Each prompt carries a prerequisite boundary: no ideas from later weeks.
  - Two rules were added to the instructor's template, both marked "[ADDED]": time-sensitive claims must come from sources retrieved for that lesson, with access dates; and constructed artifacts must be labeled as constructed.
- **Rejected or changed:** Each first draft went through the instructor's audit prompt, used word for word: "Critique this draft for 60-minute pacing realism, prerequisite leaks from future weeks, liberal arts depth, and any overly obvious lab examples." The audits for Draft 1 and Draft 2 contain 98 numbered findings. Each finding was fixed or explained before the revised version was saved.
- **Checked:**
  - Current claims were searched before drafting and logged in `content/sources.json` (42 sources, each with the claims it supports and the weeks that use it).
  - Uncertain citations were corrected or cut: a DOI for Strathern (1997) that couldn't be confirmed was removed; an author attribution for a Google technical paper was removed; a paper title was shortened to what could be verified.
  - Every slide deck was validated and rendered for a visual check.

### HIB-3.4 Publishing

- **Asked:** Put the lessons and slides in the Google Drive folder.
- **Limits set:** Only the Drive connector was available, and it can't edit a file in place.
- **Rejected or changed:** Superseded pilot files were renamed "SUPERSEDED", not deleted.
- **Checked:** File IDs are recorded in `content/drive-manifest.json`.

## HIB-4. Edition 2026-draft-2: redesigning Module 3 (2026-11-21 to 22)

- **Asked:** Refocus Week 8 from geopolitics to choosing a model of the right size, comparing models run on your own computer, large commercial models and hosted open models, using evaluations. Review the impact first (instructions log, 2026-11-21 12:21 ET).
- **Limits set:** The instructor's decisions: keep five minutes of geopolitics; the old Week 8 appears only in version history; each edition gets its own dated Drive folder.
- **Rejected or changed:**
  - The impact review showed that Weeks 4 and 7 already covered where models run and the "smallest adequate tool". The missing piece was how to show a model is good enough, so Week 8 was rebuilt around evaluations.
  - The geopolitics-centered Week 8 (v1–v2) and its three sources were retired. They are kept in `content/weeks/week-08/retired/` and marked "retired" in the sources log.
  - Dependent text changed in Weeks 1, 4, 7, 9, 11 and 12 and in the syllabus.
- **Checked:**
  - The new Week 8 went through the same two passes; its audit has 11 findings.
  - New sources on evaluation and AI-graded evaluation (Zheng et al. 2023; Panickssery et al. 2024; a 2025 position paper on benchmarking; Baack et al. 2026) were retrieved and logged.
  - The five-minute segment states similarities and differences between US and Chinese policy settings as "characterizations to test, not verdicts on either government".

## HIB-5. Edition 2026-draft-3 planning: the word list (2026-11-22)

- **Asked:** Simplify the language (example: "task-proportional cognitive partner"); suggest whether to agree a course-wide word list first; say whether this should be Draft 3; extend to 15 weeks with oral defenses in the last two weeks (instructions log, 12:07 ET).
- **Limits set:** The instructor's answers (13:48 ET):
  - agree the word list before rewriting;
  - fork Draft 3 for the Honors track, keeping Draft 2 frozen as the base for a more advanced audience;
  - the new teaching week is "Run Your Evaluation";
  - defenses are 10 minutes, six per session;
  - keep the word "audit".
- **Rejected or changed:**
  - A scan of Draft 2 found 87 terms to decide: 51 to replace with plain wording, 33 to keep and define, and 3 for the instructor to decide.
  - A reading-level score was proposed as a measure, then demoted to a secondary check. Draft 2's lessons already scored about grade 9–10 because they are built from short bullets, so the score didn't capture the real problem, which was vocabulary.
- **Checked:** Counts for every term come from `scripts/lint_lexicon.py` run on Draft 2. They are saved as a baseline in `content/lexicon/draft-2-baseline-counts.json`.

## HIB-6. Edition 2026-draft-3: the rewrite (2026-11-22)

### HIB-6.1 Approval and the student Lexicon

- **Asked:** "This is excellent … Proceed with the rewrite." Also: create a separate student Lexicon, combining FAQs and "help me understand", with prompts for exploring further; it will grow during the term (16:13 ET).
- **Limits set:** "This is excellent" was read as approving the word list, including the recommendation to keep and define all three open terms ("productive friction", "apparent authority", "provenance"). That reading is recorded in the instructions log so the instructor can reverse it.
- **Rejected or changed:** The Lexicon's short definitions must match the word list. Its build script refuses to run if they differ.
- **Checked:** 42 terms. Factual details in explanations (for example Jevons, *The Coal Question*, 1865; Schwartz et al., "Green AI", 2020; Bjork's "desirable difficulties") were limited to well-established facts. Where a fact is less certain, the Lexicon's exploration prompts ask students to look it up and check it.

### HIB-6.2 Rewriting and restructuring

- **Asked:** Rewrite in plain language, extend to 15 weeks, and use the last two weeks for oral defenses with peer examiners.
- **Limits set:**
  - Each rewritten week has a filled rewrite prompt that says what must change (the word list, the writing rules, renumbering, the plain session-part names) and what must not: every fact, source and citation; the timings; the cases; the constructed-material labels; the liberal arts depth.
  - The instructor's audit prompt was reused word for word, with one dated addition checking plain language.
  - New weeks (9, 14 and 15) were generated from the original template, with a dated note on the Draft 3 rules.
- **Rejected or changed:** The Draft 3 audits contain 98 numbered findings. Examples:
  - **Week 2:** no lesson had ever defined "hallucination", though later weeks referred back to it; it is now defined.
  - **Weeks 1–3:** the well-designed lab case was always Case 3, a pattern students could learn. Its position now varies from Week 4 on.
  - **Week 7:** a standard's name ("Software Carbon Intensity") had slipped into student text; it moved to an instructor note.
  - **Week 8:** the new exit ticket asked students to bring their own material, without warning them away from other people's private data; the warning was added.
  - **Week 8:** running two models on 20 items can't fit in Week 9's lab, so a pre-class step was added.
  - **Week 9:** the first draft's worked example contained a garbled, contradictory sentence; it was rewritten, and the numbers were checked against the table.
  - **Week 10:** a planted instruction in a lab case was printed word for word. Students who paste the handout into an AI tool, as the course encourages, could have had it act on their tool. It is now described instead of quoted.
  - **Week 14:** nine students in each defense had no role; they now each write one question per defense.
  - **Week 15:** the closing words were scheduled into a minute that didn't exist (the last defense ends on the hour); they moved to the start.
  - **Lint false positives:** the check first flagged "agency law" (a legal term, not the replaced "loss of agency"), a policy quotation, and a product's own feature name. Its patterns were narrowed rather than the text being changed.
- **Checked:**
  - Every lesson and deck passes `scripts/lint_lexicon.py --strict`: 0 of 51 replaced terms in the syllabus, any lesson's student-facing text or any slide.
  - Reading levels run from grade 7.4 to 10.4 (Week 14's draft scored 12.2 and was simplified).
  - All 15 decks pass the slide validator and were rendered and inspected. Nine headings that wrapped onto two lines were shortened.
  - Arithmetic was rechecked by running it, for example Week 7's 100,800 checks, about 30 and 393 kWh.
  - No new factual claims were added during the rewrite; sources are unchanged from Draft 2.

### HIB-6.3 Publishing

- **Asked:** Keep each edition in its own folder, with the version and creation date in the name.
- **Limits set:** Draft 2's folder is untouched. Draft 3 goes to "Edition 2026-draft-3 – Honors 15-week (created 2026-11-22)".
- **Rejected or changed:** One upload failed. The Draft 2 repository archive (4.8 MB) exceeded the connector's size limit and was given to the instructor directly instead of being uploaded.
- **Checked:** Converted documents were read back from Drive after upload, and file IDs are recorded in `content/drive-manifest.json`.

## HIB-7. Rejected or changed, at a glance

| Item | What happened | Where recorded |
|---|---|---|
| Untraceable syllabus citations [1–9] | Removed | HIB-3.1; instructions log |
| Grok Bot described as a developer tool | Corrected | HIB-3.1 |
| Unconfirmed Strathern DOI; unverified author and title details | Removed or shortened | HIB-3.3; sources log |
| Geopolitics-centered Week 8 (v1–v2) | Retired by instructor decision, kept in version history | HIB-4; `week-08/retired/` |
| Superseded pilot files in Drive | Renamed, not deleted | HIB-3.4 |
| 51 Draft 2 terms | Replaced with plain wording | HIB-5; word list |
| Reading level as the main measure | Demoted to a secondary check | HIB-5 |
| 196 audit findings across all editions | Fixed or explained in each week's audit | `content/weeks/*/audit*.md` |
| A planted instruction quoted in a handout | Described instead | HIB-6.2; Week 10 audit |
| Oversized archive upload | Not uploaded; delivered directly | HIB-6.3 |

## HIB-8. What has not been checked yet

Being honest about limits is part of the policy.

- **Sources to re-check before teaching.** Nine sources are flagged in the sources log, mostly product and policy facts that change month to month (the Week 5 agent products, the Week 4 capability snapshot, the Week 7 energy estimate, the Week 13 capability trend). Three are secondary summaries that should be confirmed against the original.
- **Placeholders.** Grading weights, meeting times, accommodations, the models students will use in Week 9, the method for assigning examiners, and make-up policy are marked **[PLACEHOLDER]** for the instructor.
- **Human review.** The instructor reviewed the pilot and directed every change. A full read-through of Draft 3 by the instructor, and by students, hasn't happened yet. That is what the draft editions and the feedback channel are for.
- **The oral examination.** Weeks 14–15 are designed to test whether oral defense works as an assessment of competency. The evidence will come from the first time they are taught (see Week 15, "After the course").

## HIB-9. Where the full record is

| What | Where |
|---|---|
| Every instruction from the instructor, word for word, and the decisions taken | `content/provenance/instructions-log.md` |
| The instructor's original materials | `content/provenance/source-materials/` |
| Each week's prompts, drafts, audits, research notes and version history | `content/weeks/week-NN/` (`prompts/`, `versions/`, `audit.md`, `audit-d3.md`, `meta.json`); published as each week's Development Record |
| Prompt templates | `content/prompts/` |
| Sources and what each supports | `content/sources.json`; published as the Sources and Fact-Check Log |
| Word list and its check | `content/lexicon/lexicon.json`; `scripts/lint_lexicon.py` |
| Edition changelogs | `content/editions/*.json` |
| Every change, in order | The repository's git history (tags `edition-2026-draft-1`, `edition-2026-draft-2`, `edition-2026-draft-3`) |

**To update this record:** add a section for each new edition, with the same four parts and a new ID. Don't renumber existing sections, so citations keep working.
