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
model: Claude Opus 5.5 (claude.ai agent session, 2026-11-16)
attachments:
  - content/syllabus.md (2026-draft-1)
  - content/weeks/week-01/lesson.md (v2, exemplar)
  - content/methodology.md
research: content/weeks/week-{week:02d}/research-notes.md
---

"""
(d / "prompts" / "01-generation-prompt.md").write_text(header + filled + "\n")

audit = (C / "prompts" / "audit-template.md").read_text().split("---\n", 2)[2].strip()
(d / "prompts" / "02-audit-prompt.md").write_text(f"""---
title: Week {week} audit prompt (Turn 2), used verbatim
week: {week}
turn: 2
model: Claude Opus 5.5 (claude.ai agent session, 2026-11-16)
input: versions/v1-draft.md
---

{audit}
""")
print(f"wrote prompts for week {week}")
