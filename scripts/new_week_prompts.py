"""Fill the generation and audit prompts for a week from the continuity log and week specs.

Usage: python3 scripts/new_week_prompts.py <week>
Writes content/weeks/week-NN/prompts/01-generation-prompt.md and 02-audit-prompt.md.
"""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
C = ROOT / "content"
week = int(sys.argv[1])
spec = json.loads((C / "week-specs.json").read_text())["weeks"][str(week)]
log = json.loads((C / "continuity-log.json").read_text())
prior = [e for e in log["entries"] if e["week"] < week]
last = prior[-1]
domains = [d for e in prior for d in e["domainsUsed"]]
commitments = [f["note"] for f in log.get("forwardCommitments", []) if f["week"] == week]

d = C / "weeks" / f"week-{week:02d}"
(d / "prompts").mkdir(parents=True, exist_ok=True)
(d / "versions").mkdir(exist_ok=True)

template = (C / "prompts" / "generation-template.md").read_text().split("---\n", 2)[2].strip()
filled = (template
          .replace("{{incoming_bridge}}", last["closingBridge"])
          .replace("{{prior_checklists}}", " | ".join(f"Week {e['week']}: {e['checklist']}" for e in prior))
          .replace("{{domains_used}}", "; ".join(domains))
          .replace("{{week_title}}", spec["title"])
          .replace("{{syllabus_focus}}", spec["focus"])
          .replace("{{session_goals}}", " ".join(f"({i + 1}) {g}" for i, g in enumerate(spec["goals"]))))
filled = filled.replace("Generate the complete", f"- **Prerequisite boundary:** {spec['boundary']}\n" + (f"- **Forward commitment from earlier weeks:** {' '.join(commitments)}\n" if commitments else "") + (f"- **Edition adjustment:** {spec['adjusted']}\n" if spec.get("adjusted") else "") + "\nGenerate the complete")

header = f"""---
week: {week}
turn: 1
template: content/prompts/generation-template.md
model: Claude Opus 5.5 (claude.ai agent session, {{DATE}})
attachments:
  - content/syllabus.md ({{EDITION}})
  - content/weeks/week-01/lesson.md (exemplar)
  - content/lexicon/lexicon.json (approved word list; 2026-draft-3 onward)
  - content/methodology.md
research: content/weeks/week-{week:02d}/research-notes.md
---

"""
_course = json.loads((C / "course.json").read_text())
header = header.replace("{DATE}", _course["asOf"]).replace("{EDITION}", _course["edition"])
existing = sorted(p.name for p in (d / "prompts").glob("[0-9][0-9]-*.md"))
_n = int(existing[-1][:2]) + 1 if existing else 1
if _course["edition"] >= "2026-draft-3":
    filled += ("\n\n[ADDED 2026-draft-3] The course now runs 15 weeks (read \"12-week\" above as 15-week; see the attached syllabus). "
               "Use the plain block names: 1. Recap and Today's Question; 2. New Ideas; 3. Lab: Try It, Then Build a Checklist; 4. Exit Ticket and Next Week. "
               "Write all student-facing text in plain language following the approved word list (content/lexicon/lexicon.json) and its writing rules.")
(d / "prompts" / f"{_n:02d}-generation-prompt.md").write_text(header + filled + "\n")

audit = (C / "prompts" / "audit-template.md").read_text().split("---\n", 2)[2].strip()
(d / "prompts" / f"{_n + 1:02d}-audit-prompt.md").write_text(f"""---
title: Week {week} audit prompt (Turn 2), used verbatim
week: {week}
turn: 2
model: Claude Opus 5.5 (claude.ai agent session, {_course['asOf']})
input: versions/v1-draft.md
---

{audit}
""" + ("\n[ADDED 2026-draft-3] Also check the draft against the approved course word list (content/lexicon/lexicon.json, checked by scripts/lint_lexicon.py): no replaced terms in student-facing text, kept terms defined at first use, and every week reference correct for the 15-week schedule.\n" if _course["edition"] >= "2026-draft-3" else ""))
print(f"wrote prompts for week {week}")
