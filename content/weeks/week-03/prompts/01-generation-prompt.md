---
week: 3
turn: 1
template: content/prompts/generation-template.md
model: Claude Opus 5.5 (claude.ai agent session, 2026-11-16)
attachments:
  - content/syllabus.md (2026-draft-1)
  - content/weeks/week-01/lesson.md (v2, exemplar)
  - content/methodology.md
research: content/weeks/week-03/research-notes.md
---

You are designing a 60-minute university lesson plan for the liberal arts course "Cognitive Engineering I: AI, Inquiry, and Critical Thinking for the Liberal Arts."

### Reference Attachments
1. Attached Syllabus: Use this for the 12-week sequence, prerequisite boundaries, and overarching course themes.
2. Attached Week 1 Guide ("Beyond the Oracle"): Match this exact formatting, tone, depth, pacing structure, and pedagogical rigor.

### Required Lesson Design Methodology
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

### Continuity Log (Prior Weeks)
- **Incoming Bridge from Last Week:** How could you design instructions that make a model show what it used before it answers?
- **Prior Checklists Established:** Week 1: Computation vs. Human Judgment: Accountability; Productive Friction; Conflict vs. Structure; Negative Constraints | Week 2: Context Economy: Relevance over Volume; Position; The Probable vs. the Particular; Deliberation Matched to the Task
- **Case Topics Already Used (Do Not Repeat):** Sophocles, Antigone; Causes of the 1848 revolutions; Definitions of liberty in primary sources; Factory-closure oral-history interviews; 1810s Quaker merchant letter (constructed); Hume, Enquiry, Section IV Part II

### Target Session Specification
- **Week & Title:** Week 3: Interface Design: From Prompt Engineering to System Harnesses
- **Syllabus Focus:** System prompts, few-shot examples, deterministic constraints, and structured schema outputs.
- **Session Goals:** (1) Build system prompts using tagged sections (XML/JSON-style) to control model output structures. (2) Implement guardrails that force models to show intermediate validation before returning final outputs.

- **Prerequisite boundary:** Do not require open-weights or local models (Week 4), agents, tool calling or background execution (Weeks 5-6), or energy accounting (Week 7). Students write instructions by hand; no code required.
- **Forward commitment from earlier weeks:** Open with the Week 2 bridge (Case 1: unseen evidence). Teach system instructions, examples, constraints and required output formats.

Generate the complete Session Title Options, 4-Row Overview Table, and Detailed Instructor Guide.
