# Cognitive Engineering I: open course repository

Content, provenance and product spec for the Wilmington College Honors seminar "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts."

**Edition:** 2026-draft-1. All twelve weeks are drafted (v2, after the two-pass audit) and await instructor review.

## What is here

| Path | Contents |
|---|---|
| `content/` | Everything the course publishes: syllabus, methodology, weekly lessons, slide specs, prompts, drafts, audits, sources, original materials |
| `content/provenance/` | The instructor's original PDFs (with extracted text) and a verbatim log of the instructions given to the AI |
| `docs/PRODUCT_SPEC.md` | Specification for the Vercel web app: pages, feedback model, data model, milestones |
| `app/`, `components/`, `lib/` | The course website (Next.js) |
| `infra/supabase/` | Database and storage setup for a course offering |
| `docs/SECRETS.md` | Every key the app uses: what it is, how to get it, where it is stored (no values) |
| `CLAUDE.md` | Working rules for Claude Code in this repo |
| `schemas/` | JSON Schemas for week metadata, slide decks and exported feedback |
| `scripts/` | `build_docs.py` (Markdown to HTML for Google Docs), `build_slides.js` (slides.json to .pptx), `new_week_prompts.py` (fill prompts from the continuity log) and `register_week.py` (record a finished week) |
| `build/` | Generated Docs HTML and .pptx decks (regenerate; do not edit) |

## Google Drive

Generated copies live in "Wilmington Honors Course - AI Inquiry". Folder and file ids are in `content/drive-manifest.json`.

## The course website

A Next.js app in this repository (`app/`, `components/`, `lib/`) publishes the course from `content/`. It reads content at build time and never changes it. Milestones 1 (read-only site) and 2 (accounts and cohorts) are built; later milestones are in `docs/PRODUCT_SPEC.md` §12.6.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build: every page is pre-rendered
```

| Page | Source |
|---|---|
| `/` | `content/course.json` |
| `/syllabus` | `content/syllabus.md` |
| `/weeks/N` (Lesson, Slides, Lab handout, How this was made, Feedback) | `content/weeks/week-NN/` |
| `/weeks/N/versions/vK` | each version in `meta.json`, with a word-level diff from the previous one |
| `/lexicon` | `content/lexicon/student-lexicon.json`, `lexicon.json` |
| `/how-i-built-this` | `content/provenance/how-i-built-this.md` (section ids like `#hib-6.1`) |
| `/provenance`, `/editions`, `/files/…` | provenance, editions, and any repository file under `content/` |
| `/signin`, `/join`, `/me`, `/instructor` | accounts: email sign-in links, joining a class with its code, a student's account page, the instructor's classes and rosters (database: `infra/supabase/`) |

Slides are rendered by `components/slides/Slide.tsx`, one component per slide type, mirroring `scripts/build_slides.js`. `npm run build` copies the built `.pptx` decks and the instructor's original PDFs into `public/downloads/`.

**Vercel:** framework preset Next.js, root directory = repository root, build command `npm run build`. The course pages need no environment variables. Accounts need `DATABASE_URL`, `AUTH_SECRET`, `RESEND_API_KEY`, `EMAIL_FROM` and `INSTRUCTOR_EMAILS` (see `docs/SECRETS.md`); without `RESEND_API_KEY`, `npm run dev` prints sign-in links to the terminal instead of emailing them. `SITE_INDEXING=on` lets search engines index the site (off by default while the edition is a draft). Supabase setup for later milestones: `infra/supabase/README.md`; keys: `docs/SECRETS.md`.
