---
title: Reusable Lesson Design Methodology
edition: 2026-draft-1 (updated for 2026-draft-3)
source: content/provenance/source-materials/reusable-lesson-design-methodology-gemini.pdf
---

# Reusable Lesson Design Methodology

This specification is the blueprint for every weekly lesson, derived from the Week 1 exemplar. Parts 1 and 3 restate the instructor's original methodology (see source materials). Part 2 replaces the original multi-chat Gemini workflow with the production workflow used for this edition, in which drafts, audits, prompts and feedback are kept in one versioned repository.

## Part 1: Lesson architecture

### Temporal architecture: the 60-minute, four-block arc

| Time | Block | Purpose |
|---|---|---|
| 0:00–0:10 | 1. Continuity, Framing & Norms | Connect last week's closing bridge to today's topic, place the session in the 12-week arc, and set an inquiry-driven, non-moralizing stance |
| 0:10–0:25 | 2. Conceptual Framing & Analytical Distinctions | Mini-lecture defining core terms, with a multi-dimensional comparison table that avoids false binaries and connects terms to past or future modules |
| 0:25–0:50 | 3. Subtle Applied Lab & Criteria Synthesis | 15-minute pair lab on three realistic artifacts comparing subtle failure modes with a well-engineered workflow, then a 10-minute whole-class synthesis into a 4-point checklist |
| 0:50–1:00 | 4. Applied Exit Ticket & Next-Week Bridge | 7-minute, 3-line structured application to a real task, then a 3-minute bridge built on an unresolved question from the lab |

In edition 2026-draft-1 and -2, Week 12 was the one planned exception (a gallery defense). In 2026-draft-3, Weeks 14 and 15 are the exceptions (oral defenses).

### Pedagogical and disciplinary principles

- **Liberal arts grounding.** Lab artifacts come from humanities, social science and critical inquiry contexts, not software engineering.
- **Engineering mindset over academic scolding.** Flawed AI use is treated as a design or allocation failure, not a moral one, so students can examine their real habits candidly.
- **Subtle failure modes over caricatures.** Lab cases are realistic edge cases in which well-intentioned users lose agency or miss a distortion. No obvious strawmen.
- **Strict prerequisite discipline.** Labs use only concepts introduced up to the current week.
- **Terminological continuity.** Recurring concepts are tracked and reconciled across modules (for example, Week 1 cognitive proportionality and Week 7 compute proportionality).
- **Currency.** Any claim about a current product, policy or study is checked against a dated source and logged in the sources file.

### Standard deliverable for each week

1. Session title options: one syllabus-ready title and three or four alternatives.
2. A four-row session overview table.
3. A detailed instructor guide organized by block, containing objectives, board tables, three ready-to-print lab cases, three pair-discussion questions, a 4-point synthesis checklist, a 3-line exit ticket and the closing bridge.
4. A slide deck mirroring the four blocks, with facilitation notes in the speaker notes.

## Part 2: Production workflow for this edition

The original workflow ran one Gemini chat per week and carried continuity by pasting a hand-kept log. This edition keeps the same safeguards but stores everything as data, so it can be published, versioned and revised with student input.

1. **One source of truth.** Each week lives in `content/weeks/week-NN/` as `lesson.md` (current version), `slides.json` (deck specification), `meta.json` (status, checklist, domains, bridge) and `versions/` (every draft). Google Docs and Slides are generated from these files.
2. **Continuity log as data.** `content/continuity-log.json` records, for each finished week, its checklist, the case domains used, key terms introduced and the closing bridge. The next week's generation prompt is filled from it, which prevents repeated case topics and broken bridges.
3. **Two-pass generation with disclosed prompts.** Turn 1 generates from `content/prompts/generation-template.md`; Turn 2 runs `content/prompts/audit-template.md`. The filled-in prompts, the first draft, the audit findings and the revised version are all saved in the week's folder and published.
4. **Module batching.** Lessons are drafted module by module so the bridge from week N matches the opening of week N+1.
5. **Fact-checking.** Time-sensitive claims are searched before drafting and logged in `content/sources.json` with access dates.
6. **Feedback and editions.** Student and instructor feedback is collected per week and per section in the course product. Between editions, feedback is triaged into revision proposals; accepted proposals produce a new version of the affected week, with the feedback items that motivated it linked in its changelog.

### Changes in edition 2026-draft-3 (Honors, 15 weeks)

7. **Plain language, checked by the build.** Student-facing text follows the approved course word list (`content/lexicon/lexicon.json`): 51 terms replaced with plain wording, 36 kept and defined once. `scripts/lint_lexicon.py --strict` fails the build if a replaced term appears in the syllabus, a lesson's student-facing text or a slide. Instructor-only notes may give the technical term once, in brackets.
8. **Plain block names.** 1. Recap and Today's Question; 2. New Ideas; 3. Lab: Try It, Then Build a Checklist; 4. Exit Ticket and Next Week. Timings are unchanged.
9. **Fifteen weeks.** Draft 2 Weeks 9–12 became Weeks 10–13. New weeks: 9 (Run Your Evaluation, a working session), 14 and 15 (oral defenses). Weeks 14–15 are the planned exceptions to the four-part session, replacing Draft 2's Week 12 gallery format.
10. **Rewrite record.** A rewritten week saves a filled rewrite prompt (`content/prompts/plain-language-rewrite-template.md`), the draft, an audit (the instructor's audit prompt verbatim plus a plain-language criterion, in `audit-d3.md`) and the final. New weeks use the generation template with a dated Draft 3 addition.
11. **Vary the strongest case.** Audits found that the well-designed lab case was always Case 3, which students can learn to expect. From Week 4 on, its position varies.
12. **Student Lexicon.** `content/lexicon/student-lexicon.json` holds the student-facing glossary, FAQs and exploration prompts, versioned separately so terms can be added during the term.

## Part 3: Prompt templates

The generation and audit prompts are kept as standalone files so they can be published verbatim:

- `content/prompts/generation-template.md`
- `content/prompts/audit-template.md`
