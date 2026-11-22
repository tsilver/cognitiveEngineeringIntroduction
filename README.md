# Cognitive Engineering I: open course repository

Content, provenance and product spec for the Wilmington College Honors seminar "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts."

**Edition:** 2026-draft-1. All twelve weeks are drafted (v2, after the two-pass audit) and await instructor review.

## What is here

| Path | Contents |
|---|---|
| `content/` | Everything the course publishes: syllabus, methodology, weekly lessons, slide specs, prompts, drafts, audits, sources, original materials |
| `content/provenance/` | The instructor's original PDFs (with extracted text) and a verbatim log of the instructions given to the AI |
| `docs/PRODUCT_SPEC.md` | Specification for the Vercel web app: pages, feedback model, data model, milestones |
| `CLAUDE.md` | Working rules for Claude Code in this repo |
| `schemas/` | JSON Schemas for week metadata, slide decks and exported feedback |
| `scripts/` | `build_docs.py` (Markdown to HTML for Google Docs), `build_slides.js` (slides.json to .pptx), `new_week_prompts.py` (fill prompts from the continuity log) and `register_week.py` (record a finished week) |
| `build/` | Generated Docs HTML and .pptx decks (regenerate; do not edit) |

## Google Drive

Generated copies live in "Wilmington Honors Course - AI Inquiry". Folder and file ids are in `content/drive-manifest.json`.

## Building the product

Open this folder in Claude Code and start with milestone 1 in `docs/PRODUCT_SPEC.md`: a read-only Next.js site built from `content/`.
