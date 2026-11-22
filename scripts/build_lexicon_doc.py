#!/usr/bin/env python3
"""Build the word-list review doc from content/lexicon/lexicon.json.

Usage: python3 scripts/lint_lexicon.py --json build/lexicon-counts.json
       python3 scripts/build_lexicon_doc.py
Writes build/docs/lexicon-review.html (+ .md) for upload as a Google Doc.
"""
import json, pathlib, subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
STYLE = "<style>body{font-family:Calibri,Arial,sans-serif;font-size:11pt}h1,h2,h3,h4{font-family:Cambria,Georgia,serif}table{border-collapse:collapse}td,th{border:1px solid #C9D1D9;padding:4pt;vertical-align:top}th{background:#F2F4F6}</style>"


def write(name, md):  # same styling as scripts/build_docs.py
    out = ROOT / "build" / "docs"
    html = subprocess.run(["pandoc", "-f", "gfm", "-t", "html"], input=md, capture_output=True, text=True, check=True).stdout
    (out / f"{name}.html").write_text(f"<html><head><meta charset='utf-8'>{STYLE}</head><body>{html}</body></html>", encoding="utf-8")
    (out / f"{name}.md").write_text(md, encoding="utf-8")


lex = json.loads((ROOT / "content/lexicon/lexicon.json").read_text())
cnt = json.loads((ROOT / "content/lexicon/draft-2-baseline-counts.json").read_text())  # Draft 2 baseline, saved 2026-11-22
counts, grades = cnt["counts"], cnt["grades"]
T = lex["terms"]
n = lambda e: counts[str(e["id"])]["total"]
seen = lambda e: f"{e['taughtWeek']}" + (f" ({e['firstSeenDraft2']})" if e.get("firstSeenDraft2") and e["firstSeenDraft2"] < e["taughtWeek"] else "")
cell = lambda s: (s or "").replace("|", "\\|")

TITLES = lex["draft3Plan"]

md = [
    "# Course Word List" + (": Approved" if lex.get("status") == "approved" else ": Proposal for Review"),
    "",
    f"Cognitive Engineering I, Wilmington College Honors. Edition 2026-draft-3 (Honors, 15 weeks). Proposed {lex['asOf']}" + ("; approved 2026-11-22." if lex.get("status") == "approved" else "."),
    "",
    ("**How to use this list.** This is the approved course word list. Every lesson, slide, handout and the syllabus in Draft 3 follow it, and the build checks against it. To change a term, comment here or edit content/lexicon/lexicon.json. Draft 2 stays unchanged as the base for the advanced version." if lex.get("status") == "approved" else "") or
    "**How to review.** Comment on any row, or type your change into it. Every row in Sections 2 and 3 is a proposal. "
    "Section 1 needs a decision from you. Once you sign off, this list becomes the rule for every lesson, slide, handout and the syllabus in Draft 3, "
    "and the build checks against it. Draft 2 stays unchanged as the base for the advanced version.",
    "",
    "Week numbers follow the Draft 3 schedule (Section 5): Weeks 1–8 as before, a new Week 9, and Draft 2's Weeks 9–12 moved to 10–13. "
    "\"Taught in\" is the week that teaches a term; the number in brackets is the earliest week where Draft 2 already uses it. Those early uses get a short plain gloss or the plain wording (rule 2).",
    "",
    "## What the scan found",
    "",
    f"- **{len(T)} terms reviewed.** {sum(e['status']=='replace' for e in T)} to replace with plain wording, "
    f"{sum(e['status']=='keep' for e in T)} to keep and define once, and {sum(e['status']=='decide' for e in T)} for you to decide.",
    f"- **The replacements matter most in a few places.** The five most frequent: "
    + "; ".join(f"\"{e['term']}\" ({n(e)})" for e in sorted([e for e in T if e['status']=='replace'], key=n, reverse=True)[:5])
    + ". Counts are uses across Draft 2's syllabus, lessons (instructor-only keys excluded) and slides.",
    f"- **Reading-level scores won't measure the change.** The syllabus scores grade {grades['syllabus']} and Week 1 grade {grades['week-01 lesson']}, "
    "but most lessons already score about grade 9–10 because they are built from short bullets. "
    "What makes them hard is vocabulary, so the word list is the main measure. The reading-level score stays as a secondary check.",
    "",
    "## Writing rules for Draft 3",
    "",
] + [f"{i}. {r}" for i, r in enumerate(lex["styleRules"], 1)] + [""]

if lex.get("status") == "approved":
    md += ["## 1. Decisions", "", f"Approved {lex['approved']}.", "",
           "- **audit** stays, defined in Week 1.",
           "- **productive friction**, **apparent authority** and **provenance** stay, each defined where it is taught (the instructor accepted the recommendation to keep all three).", ""]
else:
    md += ["## 1. Your call", "", "| Term | Recommendation | Alternative | Uses in Draft 2 |", "|---|---|---|---|"]
    for e in [e for e in T if e["status"] == "decide"]:
        md.append(f"| **{cell(e['term'])}** (Week {e['taughtWeek']}) | {cell(e['note'])} Definition: *{cell(e['definition'])}* | \"{cell(e['plain'])}\" | {n(e)} |")
    md += ["", "Already decided (2026-11-22): **audit** stays and is defined in Week 1.", ""]

md += ["## 2. Replace with plain wording", "", "| Taught in (first seen) | Current term | Use instead | Uses | Note |", "|---|---|---|---|---|"]
for e in sorted([e for e in T if e["status"] == "replace"], key=lambda e: (e["taughtWeek"], e["id"])):
    md.append(f"| {seen(e)} | {cell(e['term'])} | {cell(e['plain'])} | {n(e)} | {cell(e['note'])} |")
md += [""]

md += ["## 3. Keep, and define once", "", "Each term gets this definition the first time it appears, and goes into the student glossary.", "",
       "| Taught in (first seen) | Term | Student definition | Note |", "|---|---|---|---|"]
for e in sorted([e for e in T if e["status"] == "keep"], key=lambda e: (e["taughtWeek"], e["id"])):
    md.append(f"| {seen(e)} | **{cell(e['plain'])}** | {cell(e['definition'])} | {cell(e['note'])} |")
md += [""]

md += ["## 4. Module and week titles in plain language", "", "| Week | Draft 2 title | Proposed Draft 3 title |", "|---|---|---|"]
for r in TITLES["weeks"]:
    md.append(f"| {r['week']} | {cell(r.get('draft2',''))} | {cell(r['draft3'])} |")
md += ["", "| Module | Draft 2 | Proposed Draft 3 |", "|---|---|---|"]
for r in TITLES["modules"]:
    md.append(f"| {r['module']} | {cell(r['draft2'])} | {cell(r['draft3'])} |")
md += [""]

md += ["## 5. Draft 3 schedule (agreed 2026-11-22)", ""] + [f"- {s}" for s in TITLES["schedule"]] + [""]

md += ["## 6. " + ("Status" if lex.get("status") == "approved" else "After you sign off"), "",
       ("The list is approved. All Draft 3 student material passes the check (scripts/lint_lexicon.py --strict): 0 replaced terms in the syllabus and all 15 weeks. "
        "Uses in the tables above are Draft 2 counts, kept as the baseline. New terms are added to content/lexicon/lexicon.json and, for students, to the Course Lexicon."
        if lex.get("status") == "approved" else
        "1. Mark the list approved; the build then fails on any replaced term in Draft 3 student material.\n2. Rewrite the syllabus and the weeks in plain language.\n3. Publish to the Draft 3 folder."),
       ""]

write("lexicon-review", "\n".join(md) + "\n")
print("wrote build/docs/lexicon-review.html", len("\n".join(md).split()), "words")
