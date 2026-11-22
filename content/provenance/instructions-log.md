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
