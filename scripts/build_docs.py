"""Render repository content to HTML files ready for Google Drive import.

Usage: python3 scripts/build_docs.py
Writes build/docs/*.html. Each file is uploaded to Drive with
contentMimeType text/html, which Drive converts to a native Google Doc.
"""
import json
import pathlib
import re
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
C = ROOT / "content"
OUT = ROOT / "build" / "docs"
OUT.mkdir(parents=True, exist_ok=True)


def strip_frontmatter(text: str) -> str:
    return re.sub(r"\A---\n.*?\n---\n", "", text, flags=re.S)


def md_to_html(md: str) -> str:
    html = subprocess.run(["pandoc", "-f", "gfm", "-t", "html"], input=md, capture_output=True, text=True, check=True).stdout
    style = "<style>body{font-family:Calibri,Arial,sans-serif;font-size:11pt}h1,h2,h3,h4{font-family:Cambria,Georgia,serif}table{border-collapse:collapse}td,th{border:1px solid #C9D1D9;padding:4pt;vertical-align:top}th{background:#F2F4F6}blockquote{color:#1C2430;margin-left:18pt}</style>"
    return f"<html><head><meta charset='utf-8'>{style}</head><body>{html}</body></html>"


def write(name: str, md: str):
    (OUT / f"{name}.html").write_text(md_to_html(md), encoding="utf-8")
    (OUT / f"{name}.md").write_text(md, encoding="utf-8")


def continuity_md() -> str:
    log = json.loads((C / "continuity-log.json").read_text())
    lines = ["# Continuity Log", "", f"Edition {log['edition']}. Updated {log['updated']}. Generated from content/continuity-log.json; edit the JSON, not this document.", ""]
    for e in log["entries"]:
        lines += [f"## Week {e['week']}", "", f"**Checklist:** {e['checklist']}", "", f"**Case domains used:** {'; '.join(e['domainsUsed'])}", "", f"**Key terms:** {', '.join(e['keyTerms'])}", ""]
        if e.get("reconciles"):
            lines += [f"**Reconciles:** {'; '.join(e['reconciles'])}", ""]
        lines += [f"**Closing bridge:** {e['closingBridge']}", ""]
    lines += ["## Forward commitments", ""] + [f"- Week {f['week']}: {f['note']}" for f in log["forwardCommitments"]]
    return "\n".join(lines) + "\n"


def sources_md() -> str:
    src = json.loads((C / "sources.json").read_text())
    lines = ["# Sources and Fact-Check Log", "", f"Updated {src['updated']}. Generated from content/sources.json.", "", "| Source | Used in week | Claim checked | Accessed |", "|---|---|---|---|"]
    for s in src["sources"]:
        flag = " (re-check before teaching)" if s.get("checkBeforeTeaching") else ""
        lines.append(f"| [{s['citation']}]({s['url']}) | {', '.join(map(str, s['usedIn']))} | {' '.join(s['claims'])}{flag} | {s['accessed']} |")
    return "\n".join(lines) + "\n"


def dev_record(n: int) -> str:
    w = C / "weeks" / f"week-{n:02d}"
    parts = [f"# Week {n} Development Record", "", f"Full record of how the Week {n} lesson was produced: the filled generation prompt, the research notes, the audit prompt, the audit findings and the first draft. The final lesson is in the Week {n:02d} Lesson Plan document.", ""]
    for title, f in [("1. Generation prompt (Turn 1)", "prompts/01-generation-prompt.md"), ("2. Research notes", "research-notes.md"), ("3. Audit prompt (Turn 2)", "prompts/02-audit-prompt.md"), ("4. Audit findings", "audit.md"), ("5. First draft (v1)", "versions/v1-draft.md")]:
        body = strip_frontmatter((w / f).read_text())
        body = re.sub(r"^(#{1,5}) ", lambda m: "#" * min(len(m.group(1)) + 1, 6) + " ", body, flags=re.M)
        parts += [f"## {title}", "", body, ""]
    return "\n".join(parts)


write("syllabus", strip_frontmatter((C / "syllabus.md").read_text()))
write("methodology", strip_frontmatter((C / "methodology.md").read_text()))
write("continuity-log", continuity_md())
write("sources", sources_md())
write("instructions-log", strip_frontmatter((C / "provenance" / "instructions-log.md").read_text()))
for n in range(1, 13):
    d = C / "weeks" / f"week-{n:02d}"
    if (d / "lesson.md").exists():
        write(f"week-{n:02d}-lesson", strip_frontmatter((d / "lesson.md").read_text()))
    if (d / "audit.md").exists():
        write(f"week-{n:02d}-development-record", dev_record(n))
print("\n".join(sorted(p.name for p in OUT.glob("*.html"))))
