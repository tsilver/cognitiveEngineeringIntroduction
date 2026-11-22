---
title: Instructions log for edition 2026-draft-1
purpose: Verbatim record of the instructor's instructions to the AI system that produced this edition, and of the decisions taken in response.
model: Claude Opus 5.5 (claude.ai agent session with Google Drive connector and web search)
---

# Instructions log

## 2026-11-16, 22:09 ET: instructor request

> Observe the attached instructions for the Reusable Lesson Design Methodology and the Week 1 Lesson and the Syllabus. Create each of the Lessons and place them in a google drive folder. Create Slides for each week covering the material that the instructor can use for the course. The base folder in Google Drive is named Wilmington Honors Course. Review and suggest approach

Attachments: the three PDFs in `source-materials/`.

## 2026-11-16: AI review and proposed approach (summary)

- Verified the three agent products named in Week 5 against current news coverage (Meta Muse, launched September 8, 2026; OpenAI Dots, announced September 29, 2026; xAI Grok Bot, beta August 11, 2026). All exist. The syllabus description of Grok Bot as a developer tool was inaccurate; xAI positions it mainly for non-engineers.
- Flagged gaps: no grading details in the syllabus; Week 1 missing the required title options; untraceable citation markers [1–9] in the syllabus; Week 12 defenses do not fit the 60-minute format; overlap between Weeks 6 and 9; Week 8's framing risks the false binary the methodology warns against; the syllabus was written as a revision memo rather than a student document.
- Proposed: native Google Docs and Slides in module folders, a planning folder, a continuity log kept as a document, module-by-module drafting, the two-pass audit, fresh research for time-sensitive weeks, and a pilot (Weeks 1–2) before the rest.

## 2026-11-16, 22:22 ET: instructor decisions

> 1. Yes. 2. Draft placeholders 3. Assume 12 students 4. Clean academic look 5. Start with a Pilot. Following up on Continuity Log and Feedback on the course after the course is over, this sounds like something we want to manage on an ongoing basis with a draft set of courses than a weekly updated revision incorporating input. I have the ability to deploy this to Vercel and could make the course and all of the information about its creation available along with ability for students to provide input and feedback creating an interesting student-teacher interactive experience around the course. Create the course materials and structure the information for me to create the product in Claude Code. We will be sharing all materials including the drafts in the Product with full disclosure of the prompts used and source materials.

## Decisions taken in response

- Base folder: "Wilmington Honors Course - AI Inquiry" in Google Drive.
- Grading: placeholder weights, marked [PLACEHOLDER] in the syllabus.
- Enrollment: 12 students; Week 12 uses a gallery defense format.
- Visual style: clean academic.
- Scope of this pass: planning documents, Week 1 (reformatted) and Week 2 (generated and audited), each with a slide deck.
- Structure: every artifact is kept as versioned data in this repository, with prompts, drafts, audits and sources, so the course product can publish all of it and collect feedback against specific versions.

## 2026-11-16, 22:55 ET: instructor instruction after pilot review

> Review complete. Continue

## Decisions taken in response

- Generated Weeks 3–12 module by module (Module 1: Week 3; Module 2: Weeks 4–6; Module 3: Weeks 7–8; Module 4: Weeks 9–10; Module 5: Weeks 11–12), each with a filled generation prompt (scripts/new_week_prompts.py, from the continuity log and content/week-specs.json), research notes, a first draft, the verbatim audit prompt, written audit findings and a revised v2.
- Registered each finished week in the continuity log before generating the next, so every prompt carries the previous week's actual bridge and the full list of used case domains.
- Week 12 follows the gallery format agreed in the syllabus, with printable scoring sheets and a final four-point list.
- Uploaded all lessons, development records and decks to the module folders; added updated continuity and sources logs and renamed the pilot versions "SUPERSEDED" rather than deleting them.

## 2026-11-21, 12:21 ET: instructor proposal

> Review this section Module 3: Macro Paradigms: Proportionality, Industrial AI & Geopolitics [Week 7 and Week 8 syllabus entries quoted]. The goal here should be around Proportionality and use of appropriately sized models for a problem space, local open source models vs. hyperscaler models vs. cloud open models. How do we use Evaluations to compare which is appropriate? This seems more directly useful than the geopolitical conversation. Review the impact of this proposed change and what would be impacted.

AI review (summary): Weeks 4 and 7 already cover deployment options and the smallest adequate tool; the missing piece is how to show a model is adequate. Proposed redesigning Week 8 around task evaluations, listed the affected weeks (1, 4, 7, 9, 11, 12), syllabus changes, and Drive implications, and asked whether to keep a short geopolitics segment and whether the old Week 8 should remain visible.

## 2026-11-22, 10:10 ET: instructor decisions

> Keep 5 minutes of geopolitics. Week 8 should appear only in version history. Please help me turn on the Google Docs and Google Slides connectors. I would prefer to have the materials placed in a separate folder where the folder name is versioned and contains the date of creation to organize.

## Decisions taken in response

- New edition 2026-draft-2. Week 8 regenerated as v3 (draft) and v4 (after audit); v1-v2 marked retired in meta.json and shown only in the version history; the retired prompts, audit and research notes moved to week-08/retired/.
- About five minutes of geopolitics kept in Week 8 Block 2, Part C, framed as model origin, license and data jurisdiction as practical selection constraints, with similarities and differences in context and no verdict on either government.
- Each edition is published to Drive in its own folder named with the edition and creation date; the 2026-draft-1 folders were moved, not changed, into "Edition 2026-draft-1 (created 2026-11-16)".

## 2026-11-22, 12:07 ET

> I am reviewing the documentSyllabus – Cognitive Engineering I (2026-draft-2). Feedback is that we need to simplify the language. For example "task-proportional cognitive partner" - Review the document and how we can simplify the language.  Should we review the lexicon being used through the course so that we can agree on simplifications than apply this consistently throughout the course?  Review and suggest approaches.  This is a new draft, so suggest whether this should be draft 3.  The intention of keeping draft 2 is that we may be simplifying the content for the students while another project for more sophisticated audience would be able to retain the more complex language as the basis.  I have also learned that the Wilmington Honors course will be 15 weeks long so we can also look at extending learning. I would like to use that last 2 courses for students to present their project for review by other students as a form of verbal examination of what they learned and demonstrating how we might use aural examination to assess competency.

## 2026-11-22, 13:48 ET

> 1. Yes. 2. Acceptable 3. Run your evaluation 4. Confirmed 5. Audit

(Answers to: 1. draft the word list for markup before rewriting; 2. name the fork "2026-draft-3, Honors 15-week track" with draft 2 frozen as the practitioner baseline; 3. use the new teaching week for "Run Your Evaluation"; 4. oral defenses at 10 minutes per student, six per session; 5. keep "audit".)

## Decisions taken in response

- Draft 2 frozen as the practitioner baseline (git tag edition-2026-draft-2). Draft 3 is a fork for the Wilmington Honors 15-week track: content/editions/2026-draft-3.json, status "planning".
- Course word list proposed as data (content/lexicon/lexicon.json, 87 terms: 51 replace, 33 keep and define, 3 for the instructor to decide), with scripts/lint_lexicon.py to flag replaced terms and report reading level, and scripts/build_lexicon_doc.py to generate the review doc. No lesson is rewritten until the list is approved.
- Reading-level scores are a secondary check only: Draft 2 lessons already score about grade 9-10, so vocabulary is the main measure.
- Oral defenses run inside the 60-minute meeting (no overrun assumed): 3 minutes presenting, 5 of questions, 1 scoring, 1 changeover.

## 2026-11-22, 16:13 ET

> This is excellent. Please create a Lexicon document that is a separate document that can be provided to the students as a separate addendum to the course.  We will evolve and add terms to this document through the delivery of the course.  This is a combination of Frequently Asked Questions and help me understand this.  Note that this is an AI augmented exploration which means providing insightful prompt suggestions for further drill down and exploration will help bootstrap students on their learning and discovery journey.
>
> Proceed with the rewrite.
>
> Noting the historical log, assemble a single document at the top level folder containing a high level description of the steps involved in creating the course.  This needs to be sufficiently addressible to assemble a "how I built this" in alignment with the Cognitive Engineering goals of having a thorough and complete record in alignment with the AI Use Policy that we are enforcing for the course.  The creation of the course will follow the same policy "AI tools are neither banned nor treated as autopilots in this course. You may use them on any assignment, provided you document how you used them: what you asked, what constraints you set, what you rejected, and how you checked the output against sources. Undocumented use is treated as a gap in the work, the same way an uncited quotation would be. The goal of the documentation is to make your reasoning visible, not to police you."

## Decisions taken in response

- Read as sign-off on the word list, including the three recommendations: keep and define "productive friction", "apparent authority" and "provenance". Lexicon status set to "approved".
- Student Lexicon built as a separate, versioned addendum generated from content/lexicon/ (student entries kept in their own file so terms can be added during the term without touching lessons).
- Draft 3 rewrite: Draft 2 Weeks 9-12 moved to 10-13 (git mv, history kept); new Weeks 9, 14 and 15; Week 13 rebuilt as the workshop. Each rewritten week keeps the two-step record: filled rewrite prompt, draft, audit (the instructor's audit prompt verbatim plus a plain-language criterion), final.
- "How I Built This" assembled as one document at the top level of the Drive course folder, organized by the four questions in the course AI use policy, with stable section IDs so parts can be cited.
