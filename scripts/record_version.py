#!/usr/bin/env python3
"""Snapshot a week's lesson.md as a draft or final version and record it in meta.json.

Usage:
  python3 scripts/record_version.py <week> draft
  python3 scripts/record_version.py <week> final <patch.json>

draft: copies lesson.md to versions/<next>-draft.md (next = currentVersion + 1).
final: copies lesson.md to versions/<next>-final.md, appends the version to meta.json and
       applies patch.json, which holds "summary", "changes" (list) and optional meta fields
       to replace (title, checklist, keyTerms, domainsUsed, closingBridge, reconciles).
       Then registers the week in the continuity log, course.json and the edition map.
"""
import json, pathlib, shutil, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
C = ROOT / "content"
week, kind = int(sys.argv[1]), sys.argv[2]
d = C / "weeks" / f"week-{week:02d}"
mp = d / "meta.json"
course = json.loads((C / "course.json").read_text())
info = next(w for w in course["weeks"] if w["week"] == week)
meta = json.loads(mp.read_text()) if mp.exists() else {"week": week, "module": info["module"], "slug": f"week-{week:02d}", "currentVersion": "v0", "versions": []}
nxt = f"v{int(meta['currentVersion'].lstrip('v')) + 1}"
(d / "versions").mkdir(exist_ok=True)

if kind == "draft":
    shutil.copy(d / "lesson.md", d / "versions" / f"{nxt}-draft.md")
    print(f"week {week}: saved versions/{nxt}-draft.md")
    sys.exit()

patch = json.loads(pathlib.Path(sys.argv[3]).read_text())
shutil.copy(d / "lesson.md", d / "versions" / f"{nxt}-final.md")
for k in ("checklist", "keyTerms", "domainsUsed", "closingBridge", "reconciles"):
    if k in patch:
        meta[k] = patch[k]
meta["title"] = info["title"]
meta["module"] = info["module"]
meta["status"] = "draft-3-review"
meta["currentVersion"] = nxt
entry = {"version": nxt, "edition": "2026-draft-3", "file": "lesson.md", "snapshot": f"versions/{nxt}-final.md",
         "date": "2026-11-22", "author": "Claude Opus 5.5 at instructor's direction", "summary": patch["summary"], "changes": patch["changes"]}
if (d / "versions" / f"{nxt}-draft.md").exists():
    entry["draft"] = f"versions/{nxt}-draft.md"
if patch.get("audit"):
    entry["audit"] = patch["audit"]
entry["prompts"] = sorted(f"prompts/{p.name}" for p in (d / "prompts").glob("*-d3-*.md"))
meta.setdefault("versions", []).append(entry)
mp.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n")
subprocess.run([sys.executable, str(ROOT / "scripts" / "register_week.py"), str(week)], check=True)
print(f"week {week}: recorded {nxt} final")
