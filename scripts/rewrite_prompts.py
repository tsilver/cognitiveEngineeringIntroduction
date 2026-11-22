#!/usr/bin/env python3
"""Fill the Draft 3 plain-language rewrite prompt and audit prompt for one week.

Usage: python3 scripts/rewrite_prompts.py <week> "<week-specific changes>"
Writes content/weeks/week-NN/prompts/NN-d3-rewrite-prompt.md and NN-d3-audit-prompt.md,
numbered after the week's existing prompts.
"""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
C = ROOT / "content"
week = int(sys.argv[1])
changes = sys.argv[2] if len(sys.argv) > 2 else "None beyond the general changes."
d = C / "weeks" / f"week-{week:02d}"
(d / "prompts").mkdir(parents=True, exist_ok=True)
(d / "versions").mkdir(exist_ok=True)

course = json.loads((C / "course.json").read_text())
info = next(w for w in course["weeks"] if w["week"] == week)
syl = (C / "syllabus.md").read_text()
m = re.search(rf"\*\*Week {week}\. .*?(?=\n\n)", syl, re.S) or re.search(rf"\*\*Weeks {week} and .*?(?=\n\n)", syl, re.S)
entry = m.group(0) if m else "(see syllabus)"
log = json.loads((C / "continuity-log.json").read_text())
prev = [e for e in log["entries"] if e["week"] < week]
bridge = prev[-1]["closingBridge"] if prev else "None (first week)."
meta_p = d / "meta.json"
src_ver = json.loads(meta_p.read_text())["currentVersion"] if meta_p.exists() else "new"
source = f"content/weeks/week-{week:02d}/lesson.md" if (d / "lesson.md").exists() else "none (new week)"

existing = sorted(p.name for p in (d / "prompts").glob("[0-9][0-9]-*.md"))
n = int(existing[-1][:2]) + 1 if existing else 1

tpl = (C / "prompts" / "plain-language-rewrite-template.md").read_text().split("---\n", 2)[2].strip()
filled = (tpl.replace("{{source}}", source).replace("{{source_version}}", src_ver)
          .replace("{{renumbering}}", "Weeks 1-8 keep their numbers; Draft 2 Weeks 9, 10, 11 and 12 become Weeks 10, 11, 12 and 13; Week 9 (Run Your Evaluation) and Weeks 14-15 (Oral Defenses) are new")
          .replace("{{week}}", str(week)).replace("{{title}}", info["title"]).replace("{{syllabus_entry}}", entry)
          .replace("{{incoming_bridge}}", bridge).replace("{{week_changes}}", changes))
head = f"---\nweek: {week}\nturn: 1\nedition: 2026-draft-3\ntemplate: content/prompts/plain-language-rewrite-template.md\nmodel: Claude Opus 5.5 (claude.ai agent session, 2026-11-22)\nsource: {source} ({src_ver})\n---\n\n"
(d / "prompts" / f"{n:02d}-d3-rewrite-prompt.md").write_text(head + filled + "\n")

audit = (C / "prompts" / "audit-template.md").read_text().split("---\n", 2)[2].strip()
(d / "prompts" / f"{n + 1:02d}-d3-audit-prompt.md").write_text(
    f"---\ntitle: Week {week} audit prompt (Turn 2), 2026-draft-3\nweek: {week}\nturn: 2\nmodel: Claude Opus 5.5 (claude.ai agent session, 2026-11-22)\n---\n\n{audit}\n\n"
    "[ADDED 2026-draft-3] Also check the draft against the approved course word list (content/lexicon/lexicon.json, checked by scripts/lint_lexicon.py): "
    "no replaced terms in student-facing text, kept terms defined at first use, and every week reference renumbered for the 15-week schedule.\n")
print(f"week {week}: prompts {n:02d} and {n + 1:02d}, source {src_ver}")
