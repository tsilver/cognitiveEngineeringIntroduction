#!/usr/bin/env python3
"""Lexicon lint: flags replaced terms in course content and reports reading level.

Usage:
  python3 scripts/lint_lexicon.py                 # report on current content
  python3 scripts/lint_lexicon.py --json out.json # also write per-term counts
  python3 scripts/lint_lexicon.py --strict        # exit 1 if any 'replace' term is found
  python3 scripts/lint_lexicon.py --only week-03 --where  # one file, with each hit in context

Reads content/lexicon/lexicon.json. Scans content/syllabus.md, each week's lesson.md
and slides.json. Instructor-only "Instructor note" / "Instructor key" paragraphs are
skipped, since the style rules allow technical terms there. So are the Sources section and
sources slides, because cited titles are quoted as published.
"""
import json, re, sys, glob, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LEX = json.load(open(os.path.join(ROOT, "content/lexicon/lexicon.json")))


def strip_md(t):
    t = re.sub(r"```.*?```", " ", t, flags=re.S)
    t = re.sub(r"^---.*?---", " ", t, flags=re.S)
    t = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", t)
    t = re.sub(r"[*_`#>|]", " ", t)
    return t


def student_text(md):
    """Drop instructor-only blocks (Instructor key/note sections up to next heading)."""
    out, skip = [], False
    md = re.split(r"\n## Sources\b", md)[0]  # cited titles are quoted as published
    for line in md.splitlines():
        if re.match(r"\s*\*\*Instructor (key|note)", line, re.I):
            skip = True
            continue
        if skip and (line.startswith("#") or line.startswith("**Pair") or line.strip() == "---"):
            skip = False
        if not skip:
            out.append(re.sub(r"\*{1,2}Instructor note:\*{1,2}.*$", "", line))
    return "\n".join(out)


def slide_text(path):
    spec = json.load(open(path))
    parts = []
    def walk(o, key=None):
        if isinstance(o, str):
            if key not in ("notes", "layout", "type", "id"):
                parts.append(o)
        elif isinstance(o, list):
            for x in o: walk(x, key)
        elif isinstance(o, dict):
            for k, v in o.items(): walk(v, k)
    walk([x for x in spec.get("slides", []) if x.get("type") != "sources"])
    return "\n".join(parts)


def syllables(w):
    w = w.lower()
    w = re.sub(r"[^a-z]", "", w)
    if not w: return 0
    if len(w) <= 3: return 1
    w = re.sub(r"(?:[^laeiouy]es|ed|[^laeiouy]e)$", "", w)
    w = re.sub(r"^y", "", w)
    return max(1, len(re.findall(r"[aeiouy]{1,2}", w)))


def fk_grade(text):
    text = strip_md(text)
    sents = [s for s in re.split(r"[.!?]+[\s\n]", text) if re.search(r"[A-Za-z]", s)]
    words = re.findall(r"[A-Za-z][A-Za-z'-]*", text)
    if not sents or not words: return None
    syl = sum(syllables(w) for w in words)
    return round(0.39 * len(words) / len(sents) + 11.8 * syl / len(words) - 15.59, 1)


def sources():
    yield "syllabus", open(os.path.join(ROOT, "content/syllabus.md")).read()
    for d in sorted(glob.glob(os.path.join(ROOT, "content/weeks/week-*"))):
        w = os.path.basename(d)
        lp = os.path.join(d, "lesson.md")
        if os.path.exists(lp):
            yield f"{w} lesson", student_text(open(lp).read())
        sp = os.path.join(d, "slides.json")
        if os.path.exists(sp):
            yield f"{w} slides", slide_text(sp)


def main():
    docs = list(sources())
    if "--only" in sys.argv:
        want = sys.argv[sys.argv.index("--only") + 1]
        docs = [d for d in docs if want in d[0]]
    if "--where" in sys.argv:
        for e in LEX["terms"]:
            if e["status"] != "replace": continue
            for name, txt in docs:
                for p in e["patterns"]:
                    for m in re.finditer(p, txt, re.I):
                        a = max(0, m.start() - 50); print(f"  [{e['term']}] {name}: ...{txt[a:m.end()+40].replace(chr(10),' ')}...")
    counts = {}
    for e in LEX["terms"]:
        per = {}
        for name, txt in docs:
            n = sum(len(re.findall(p, txt, re.I)) for p in e["patterns"])
            if n: per[name] = n
        counts[e["id"]] = {"term": e["term"], "status": e["status"], "total": sum(per.values()), "where": per}
    grades = {name: fk_grade(txt) for name, txt in docs if "lesson" in name or name == "syllabus"}

    flagged = [c for c in counts.values() if c["status"] == "replace" and c["total"]]
    print(f"Replaced terms still present: {len(flagged)} of {sum(1 for e in LEX['terms'] if e['status']=='replace')}")
    for c in sorted(flagged, key=lambda c: -c["total"])[:25]:
        print(f"  {c['total']:4d}  {c['term']}")
    print("Reading level (Flesch-Kincaid grade, aim at or below 12):")
    for k, v in grades.items():
        print(f"  {v:5}  {k}")
    if "--json" in sys.argv:
        out = sys.argv[sys.argv.index("--json") + 1]
        json.dump({"counts": counts, "grades": grades}, open(out, "w"), indent=2)
    if "--strict" in sys.argv and flagged:
        sys.exit(1)


if __name__ == "__main__":
    main()
