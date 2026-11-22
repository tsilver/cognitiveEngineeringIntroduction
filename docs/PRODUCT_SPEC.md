# Product Spec: Cognitive Engineering I, an Open Course

Status: draft for build in Claude Code. Owner: Tom Silver. Target: Vercel.

## 1. What the product is

A website that publishes the Cognitive Engineering I course as a living, versioned artifact. Students and visitors can read every lesson, see the slides, and see exactly how each lesson was made: the instructor's original materials, the prompts given to the AI, every draft, the audit that critiqued it, and the sources it was checked against. Enrolled students can give feedback on any part of any lesson, and that feedback feeds the next version of the course.

The design follows from the course's own AI policy. Students in the course must document how they engineered, constrained and audited any AI tool they used. The course documents its own construction to the same standard, and invites students to audit it.

## 2. Principles

1. **The repository is the source of truth for content.** Lessons, slides, prompts, drafts, audits and sources live as files in `content/`. The app reads them at build time. The app never edits content files; changes arrive as new versions committed to the repo.
2. **Nothing is hidden about how content was made.** Every AI-generated version shows its model, prompt, inputs and audit. Every version that followed feedback links to the feedback items that motivated it.
3. **Feedback is anchored.** Feedback attaches to a specific week, version and section (or slide), so it stays meaningful after the content changes.
4. **Student privacy by default.** Feedback is shown to other users without names unless the student chooses otherwise. Exit tickets and graded work are never collected in this product.
5. **Editions, not churn.** Each edition is also published to Google Drive in its own folder named with the edition and creation date, for example `Edition 2026-draft-2 (created 2026-11-22)`.
6. **Editions, versioned per week.** Content changes during a term are versioned per week. An edition is a frozen set of week versions (for example `2026-draft-1`, `2027-spring`), so a cohort always knows what it was taught.

## 3. Users and roles

| Role | Can do |
|---|---|
| Visitor | Read published lessons, slides and provenance (if the instructor makes the edition public) |
| Student | Everything a visitor can, plus join a cohort with a class code, leave feedback, vote on feedback, answer session pulse checks and the end-of-course survey, and see which of their feedback changed the course |
| Instructor | Everything, plus triage feedback, create revision proposals, publish versions, freeze editions, manage cohorts, and moderate |

## 4. Pages

| Route | Content |
|---|---|
| `/` | Course overview, current edition, module arc (from `course.json`), status of each week |
| `/syllabus` | Rendered `syllabus.md` |
| `/weeks/[n]` | Week page with tabs: **Lesson** (rendered `lesson.md`), **Slides** (web renderer for `slides.json`, plus .pptx download and Google Slides link), **Lab handout** (print view of the three cases only, without the instructor key), **How this was made**, **Feedback** |
| `/weeks/[n]/versions/[v]` | Any past version, with a diff against the next version |
| `/provenance` | Source materials (original PDFs), instructions log, methodology, prompt templates, sources and fact-check log |
| `/editions` | Editions with their week-version maps and changelogs |
| `/me` | A student's feedback, its status, and the versions it influenced |
| `/instructor` | Triage queue, revision proposals, cohort management, edition builder |

### "How this was made" tab

A vertical timeline built from `meta.json.versions`:

1. Source: the instructor's original material, if any (Week 1 v1 is the instructor's Gemini-produced PDF).
2. Generation: the filled prompt (`prompts/01-generation-prompt.md`), its inputs, and the research notes.
3. Draft v1, viewable in full.
4. Audit: the audit prompt and the findings (`audit.md`), each finding linkable.
5. Revision v2, with a diff from v1 and each change mapped to the audit finding that caused it where possible.
6. Later versions: the feedback items and revision proposal that produced them.

Every AI-produced version carries a disclosure line: model, date, prompt file, and who reviewed it.

Versions marked `"retired": true` in `meta.json` (for example Week 8 v1–v2, replaced in edition 2026-draft-2) appear only in this timeline, labeled with their `retiredReason`, and are never shown as a current lesson. Their prompts and audits live in the week's `retired/` folder.

### Instructor key visibility

The lesson files contain "Instructor key" subsections. In the **Lab handout** tab and in slides, keys are hidden. In the **Lesson** tab they are visible, since the product discloses everything; the instructor can set a per-week flag to hide keys from students until after the session runs (`meta.json` field `hideKeysUntil`, to add).

## 5. Feedback

### Kinds

| Kind | Anchor | Notes |
|---|---|---|
| Comment | Week, version, section heading id or slide index | Categories: clarity, pacing, accuracy, case realism, suggestion, other |
| Fact challenge | Week, version, section, optional source URL | Routed to the instructor with priority; resolution recorded in `sources.json` |
| Session pulse | Week, cohort | Two 1–5 ratings (usefulness, pace) and one optional sentence, open for 7 days after the session |
| End-of-course survey | Cohort | Fixed questions plus "which week should change most, and how?" |
| Vote | Feedback item | One per student per item; used to rank the triage queue |

### Visibility

Each item is visible to: the instructor only, the cohort (anonymous), the cohort (named), or public (anonymous). Default: cohort, anonymous. Students can edit or delete their own items until the instructor links them to a proposal; after that they can still withdraw their name.

### From feedback to a new version

1. Instructor triages items: accept, decline (with a short reason shown to the author), or merge.
2. Accepted items are grouped into a **revision proposal** for one week.
3. The revision is drafted, either by hand or with AI. AI-drafted revisions use the same prompt templates, with the proposal and linked feedback added as inputs; the filled prompt, the draft and the audit are saved into the week folder like any other version. (In the first release, this step happens in Claude Code against the repo, not inside the app.)
4. The instructor commits the new version. The app reads the new `meta.json` entry, which lists `feedbackIds`, and notifies the authors of those items.
5. At the end of a term the instructor freezes an edition.

## 6. Data

### Static content (repository, read at build time)

```
content/
  course.json                 modules, weeks, statuses, block structure
  syllabus.md  methodology.md
  continuity-log.json  sources.json  drive-manifest.json
  prompts/                    generation and audit templates
  editions/<edition>.json     week -> version map, changelog
  provenance/                 instructions log; source PDFs and extracted text
  weeks/week-NN/
    meta.json                 status, checklist, domains, bridge, versions[]
    lesson.md                 current version
    slides.json               deck spec (rendered by web and by scripts/build_slides.js)
    research-notes.md  audit.md
    prompts/                  filled prompts for this week
    versions/                 every draft, immutable
```

Schemas are in `schemas/`. Validate in CI.

### Dynamic data (Postgres)

| Table | Key columns |
|---|---|
| `users` | id, email, display_name, role |
| `cohorts` | id, edition, name, join_code, starts_on, ends_on |
| `enrollments` | user_id, cohort_id |
| `feedback_items` | id, author_id, cohort_id, kind, category, week, version, anchor_type (section/slide/week), anchor_id, body, source_url, visibility, status (open/accepted/declined/merged/addressed), instructor_note, created_at |
| `feedback_votes` | feedback_id, user_id |
| `pulse_responses` | id, user_id, cohort_id, week, usefulness, pace, comment |
| `survey_responses` | id, user_id, cohort_id, answers (jsonb) |
| `revision_proposals` | id, week, base_version, title, rationale, status (draft/in-progress/merged/abandoned), resulting_version |
| `proposal_feedback` | proposal_id, feedback_id |
| `events` | id, actor_id, type, payload (jsonb), created_at (audit trail of instructor actions) |

Content versions are referenced by `(week, version)` strings such as `(2, "v2")`, matching `meta.json`.

## 7. Suggested stack

- Next.js (App Router) with TypeScript, deployed on Vercel.
- Content: read Markdown with `gray-matter`, render with `remark-gfm` and `rehype-slug` so every heading gets a stable anchor id for feedback.
- Slides: one React component per slide type in `slides.json` (`title, statement, arc, terms, table, lab-setup, case, prompts, checklist, exit, bridge, sources`), mirroring `scripts/build_slides.js`, with the same palette and the four-block indicator. Keyboard navigation and a presenter view that shows `notes`.
- Diffs: `diff` (jsdiff) word-level diff between version files.
- Database: Postgres through the Vercel Marketplace (Neon or Supabase) with Drizzle ORM.
- Auth: magic-link email (Auth.js or Clerk). Students join a cohort with a join code.
- Files: original PDFs and built .pptx files served from `public/` or Vercel Blob.
- Optional, later: an instructor-only "summarize feedback for this week" action using the Anthropic API through the Vercel AI SDK. Any such summary is stored with its prompt and model, like all other AI output.

## 8. Milestones

1. **Read-only course site.** Home, syllabus, week pages (Lesson, Slides, Lab handout, How this was made), provenance, editions. Static build from `content/`. No auth.
2. **Students and feedback.** Auth, cohorts and join codes, anchored comments on sections and slides, fact challenges, votes, pulse checks, `/me`.
3. **Instructor workflow.** Triage queue, revision proposals, export of a proposal as a Markdown brief for Claude Code, notifications when a version addressing a student's feedback is published, edition freezing.
4. **End-of-course survey and analytics.** Survey, per-week dashboards of pulse ratings and feedback categories.

## 9. Acceptance criteria for milestone 1

- Every week with status other than `planned` renders all five tabs.
- The Slides tab renders every slide in `slides.json` with speaker notes in presenter view, and the deck matches the .pptx in content and order.
- The How this was made tab shows every entry in `meta.json.versions`, opens any version, and shows a diff between consecutive versions.
- `/provenance` links the three original PDFs and the instructions log.
- Lighthouse accessibility score of 95 or higher; all slide components readable at 200% zoom.

## 10. Open decisions for the instructor

- Public or cohort-only visibility for each edition.
- Whether students see instructor keys before the session.
- Whether feedback authors are shown by name to the instructor (default yes) and to peers (default no).
- Whether to collect exit tickets in the LMS only (recommended) or also here.

## 11. Edition 2026-draft-3 additions (2026-11-22)

- **Tracks.** Editions can belong to a track. `content/editions/2026-draft-3.json` has `"track": "honors-15wk"` and `"basedOn": "2026-draft-2"`; Draft 2 is the frozen practitioner baseline. The edition switcher should show tracks side by side, not as old and new.
- **Variable length.** `course.json` `format.weeks` is 15. Week pages, the arc and navigation must read the week list from `course.json`, not assume 12.
- **Course Lexicon page.** Render `content/lexicon/student-lexicon.json` as a searchable glossary: each term's meaning, "help me understand", questions, exploration prompts (with a copy button) and "see also" links. Show the version and changelog. Feedback on the Lexicon page can suggest a new term (kind: `term-suggestion`).
- **Word list.** `content/lexicon/lexicon.json` drives the "If you see this word elsewhere" table and can power hover definitions on kept terms in lesson pages.
- **How I Built This.** Publish `content/provenance/how-i-built-this.md` as its own page, with anchor links for each HIB section ID so citations resolve.
- **Oral defense weeks.** Weeks 14–15 use a `blocks` override in `slides.json` (like Draft 2's Week 12). Defense rubrics and examiner sheets are instructor materials; show them to students (the rubric is public by design), but not the instructor's records.
