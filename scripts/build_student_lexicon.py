#!/usr/bin/env python3
"""Build the student Lexicon addendum from content/lexicon/student-lexicon.json.

Usage: python3 scripts/build_student_lexicon.py
Writes build/docs/student-lexicon.html (+ .md). The short meanings are checked against
content/lexicon/lexicon.json so the addendum and the course word list cannot drift apart.
To add a term: add an entry to student-lexicon.json, bump "version", add a changelog line.
"""
import json, pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
S = json.loads((ROOT / "content/lexicon/student-lexicon.json").read_text())
L = json.loads((ROOT / "content/lexicon/lexicon.json").read_text())
course = json.loads((ROOT / "content/course.json").read_text())

# Consistency check: a kept term's meaning must match the word list definition.
wl = {e["plain"].split(" (")[0].lower(): e for e in L["terms"] if e["status"] == "keep"}
problems = []
for e in S["entries"]:
    key = e["term"].split(" (")[0].lower()
    if key in wl and wl[key]["definition"] and wl[key]["definition"] != e["meaning"]:
        problems.append(f"{e['term']}: lexicon.json says '{wl[key]['definition']}'")
if problems:
    print("Meaning differs from the course word list:\n  " + "\n  ".join(problems))
    sys.exit(1)

COURSE_MADE = {"task-proportional cognitive partner", "block names: Continuity, Framing & Norms / Applied Lab & Synthesis", "synthesis",
               "engineer the middle", "capability horizons / human cognitive agency", "human-only phase / engineered compute phase",
               "Deliberate (Cognitive Engineering) Workflow", "compounding vulnerabilities", "probability hazard / the probable vs. the particular",
               "context budget / context economics", "agency (losses of agency)", "allocation / allocate", "computation vs. human judgment",
               "constrain", "infrastructure", "threshold", "societal implications", "root error / first divergence", "inspectable"}

mod_of = {w["week"]: w["module"] for w in course["weeks"]}
mods = {m["id"]: m for m in course["modules"]}

md = [f"# {S['title']}", "",
      f"{S['course']}. Addendum to the course, version {S['version']} ({S['date']}).", ""]
md += S["intro"][:1] + [""] + S["intro"][1:] + [""]
md += ["## How to use the exploration prompts", "",
       "Each term ends with prompts you can paste into an AI tool. Replace anything in [square brackets] with your own material. A few habits make the exploration better:", ""]
md += [f"{i}. {h}" for i, h in enumerate(S["howToExplore"], 1)] + [""]
md += ["## Questions about this lexicon", ""]
for f in S["generalFaq"]:
    md += [f"**{f['q']}**", "", f["a"], ""]

entries = sorted(S["entries"], key=lambda e: (e["week"], S["entries"].index(e)))
cur = None
for e in entries:
    m = mod_of[e["week"]]
    if m != cur:
        cur = m
        md += [f"## Module {m}: {mods[m]['title']}", ""]
    md += [f"### {e['term']} (Week {e['week']})", "", f"**In short:** {e['meaning']}", "", f"**Help me understand.** {e['understand']}", ""]
    for f in e.get("faq", []):
        md += [f"**Q: {f['q']}** {f['a']}", ""]
    md += ["**Explore further:**", ""] + [f"{i}. {p}" for i, p in enumerate(e["explore"], 1)] + [""]
    if e.get("seeAlso"):
        md += [f"*See also:* {', '.join(e['seeAlso'])}", ""]

md += ["## If you see this word elsewhere", "",
       "Readings and AI tools often use technical terms the course replaces with plain wording. This table translates them.", "",
       "| You may read | The course says |", "|---|---|"]
for e in sorted([e for e in L["terms"] if e["status"] == "replace" and e["term"] not in COURSE_MADE], key=lambda e: e["term"].lower()):
    md.append(f"| {e['term']} | {e['plain']} |")
md += ["", "## Versions", "", "| Version | Date | What changed |", "|---|---|---|"]
md += [f"| {c['version']} | {c['date']} | {c['summary']} |" for c in S["changelog"]] + [""]

text = "\n".join(md) + "\n"
STYLE = "<style>body{font-family:Calibri,Arial,sans-serif;font-size:11pt}h1,h2,h3,h4{font-family:Cambria,Georgia,serif}table{border-collapse:collapse}td,th{border:1px solid #C9D1D9;padding:4pt;vertical-align:top}th{background:#F2F4F6}</style>"
html = subprocess.run(["pandoc", "-f", "gfm", "-t", "html"], input=text, capture_output=True, text=True, check=True).stdout
out = ROOT / "build/docs"
(out / "student-lexicon.md").write_text(text, encoding="utf-8")
(out / "student-lexicon.html").write_text(f"<html><head><meta charset='utf-8'>{STYLE}</head><body>{html}</body></html>", encoding="utf-8")
print(f"student lexicon v{S['version']}: {len(S['entries'])} terms, {len(text.split())} words")
