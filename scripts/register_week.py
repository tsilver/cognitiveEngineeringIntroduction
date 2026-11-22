"""Register a finished week: copy its meta into the continuity log, course.json and the edition map.

Usage: python3 scripts/register_week.py <week>
"""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
C = ROOT / "content"
week = int(sys.argv[1])
meta = json.loads((C / "weeks" / f"week-{week:02d}" / "meta.json").read_text())

log_p = C / "continuity-log.json"
log = json.loads(log_p.read_text())
entry = {
    "week": week,
    "checklist": f"{meta['checklist']['name'].replace(' Checklist', '')}: " + "; ".join(i["name"] for i in meta["checklist"]["items"]),
    "domainsUsed": meta["domainsUsed"],
    "keyTerms": meta.get("keyTerms", []),
    "closingBridge": meta["closingBridge"],
}
if meta.get("reconciles"):
    entry["reconciles"] = meta["reconciles"]
log["entries"] = [e for e in log["entries"] if e["week"] != week] + [entry]
log["entries"].sort(key=lambda e: e["week"])
log_p.write_text(json.dumps(log, indent=2, ensure_ascii=False) + "\n")

course_p = C / "course.json"
course = json.loads(course_p.read_text())
for w in course["weeks"]:
    if w["week"] == week:
        w["status"] = meta["status"]
        w["version"] = meta["currentVersion"]
        w["title"] = meta["title"]
course_p.write_text(json.dumps(course, indent=2, ensure_ascii=False) + "\n")

ed_p = C / "editions" / f"{course['edition']}.json"
ed = json.loads(ed_p.read_text())
ed["weeks"][str(week)] = meta["currentVersion"]
ed_p.write_text(json.dumps(ed, indent=2, ensure_ascii=False) + "\n")
print(f"registered week {week}: {meta['status']} {meta['currentVersion']}")
