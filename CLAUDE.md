# CLAUDE.md

This repository holds the content and the product spec for "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts", an honors seminar published as an open, versioned course with student feedback.

## Read first

- `docs/PRODUCT_SPEC.md`: what to build, pages, data model, milestones. Start with milestone 1.
- `content/course.json`: modules, weeks, statuses.
- `content/weeks/week-02/`: the most complete example of a week (prompts, research, draft, audit, final, slides).

## Rules

- `content/` is the source of truth. The web app reads it at build time and must not modify it. Never edit files in any `versions/` folder; they are immutable records.
- A content change is a new version: copy the new text to `lesson.md`, save a snapshot in `versions/`, and add an entry to `meta.json.versions` with author, date, prompt file and, if it came from feedback, `feedbackIds`.
- Any AI-generated content must record its filled prompt in the week's `prompts/` folder before it is committed.
- Keep `scripts/build_slides.js` and the web slide components in sync: same slide types, same fields, same palette (ink `1C2430`, accent `8A2432`, tint `F2F4F6`, slate `4A5868`, rose `D9A0A6`, mist `C9D1D9`; Cambria headings, Calibri body).
- Validate JSON against `schemas/` before committing.
- The website keeps one slide component per slide type in `components/slides/Slide.tsx`; a new slide type needs both that component and a renderer in `scripts/build_slides.js`.
- Database objects for a course offering live only in its own schema (`infra/supabase/`); never touch other schemas in the shared Supabase project. Never commit secret values (`docs/SECRETS.md`).
- A database change is a new numbered file in `infra/supabase/migrations/` (never edit an applied one), mirrored in `lib/db/schema.ts`. Every table gets forced row-level security; queries for a signed-in user go through `asUser()` in `lib/db/index.ts`.

## Commands

```bash
npm run dev                              # course website at localhost:3000 (reads content/)
npm run build                            # production build of the website
python3 scripts/build_docs.py            # content -> build/docs/*.html (Google Docs import) and *.md
node scripts/build_slides.js 2 build/week-02-slides.pptx [path/to/apply_theme.js]
```

`build_slides.js` needs `pptxgenjs`. The optional third argument writes the theme colors into the .pptx; without it the deck still renders with the explicit colors.

## Generating a new week (content workflow)

1. Run `python3 scripts/new_week_prompts.py N` to fill the generation and audit prompts from `continuity-log.json` and `week-specs.json`.
2. Research time-sensitive claims; save `research-notes.md`; add entries to `sources.json`.
3. Generate `versions/v1-draft.md`.
4. Run the audit prompt (`prompts/02-audit-prompt.md`), save findings to `audit.md`, write `lesson.md` (v2) and copy it to `versions/v2-final.md`.
5. Write `slides.json` and `meta.json`, then run `python3 scripts/register_week.py N` (updates the continuity log, course.json and the edition map).
6. Build docs and slides; upload to the Drive folders listed in `drive-manifest.json`.
