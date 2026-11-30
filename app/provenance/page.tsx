import type { Metadata } from "next";
import Link from "next/link";
import fs from "node:fs";
import path from "node:path";
import { CONTENT, fileHref, getSources } from "@/lib/content";

export const metadata: Metadata = { title: "Provenance" };

export default function Provenance() {
  const src = fs.readdirSync(path.join(CONTENT, "provenance/source-materials"));
  const pdfs = src.filter((f) => f.endsWith(".pdf"));
  const prompts = fs.readdirSync(path.join(CONTENT, "prompts")).filter((f) => f.endsWith(".md"));
  const { sources, updated } = getSources();
  const nice = (f: string) => f.replace(/\.(pdf|md)$/, "").replace(/-/g, " ");
  return (
    <>
      <h1 className="page-title">Provenance</h1>
      <p className="lede">Where the course came from: the instructor&apos;s originals, the instructions given to the AI, the method, the prompt templates, and every source the lessons were checked against.</p>

      <h2>The instructor&apos;s original materials</h2>
      <ul>
        {pdfs.map((f) => {
          const txt = f.replace(/\.pdf$/, ".txt");
          return (
            <li key={f}>
              {nice(f)}: <a href={`/downloads/${f}`}>PDF</a>
              {src.includes(txt) && <> · <Link href={fileHref(`provenance/source-materials/${txt}`)}>extracted text</Link></>}
            </li>
          );
        })}
      </ul>

      <h2>Records</h2>
      <ul>
        <li><Link href={fileHref("provenance/instructions-log.md")}>Instructions log</Link>: the instructor&apos;s instructions to the AI, word for word, and the decisions taken.</li>
        <li><Link href="/how-i-built-this">How I Built This</Link>: the full account, by edition.</li>
        <li><Link href={fileHref("methodology.md")}>Lesson design methodology</Link></li>
        <li><Link href={fileHref("continuity-log.json")}>Continuity log</Link> and <Link href={fileHref("week-specs.json")}>week specifications</Link></li>
      </ul>

      <h2>Prompt templates</h2>
      <ul>{prompts.map((f) => <li key={f}><Link href={fileHref(`prompts/${f}`)}>{nice(f)}</Link></li>)}</ul>

      <h2>Sources and fact checks</h2>
      <p className="muted small">{sources.length} sources, updated {updated}.</p>
      <ol>
        {sources.map((s) => (
          <li key={s.id} id={s.id} style={{ marginBottom: "0.8em" }}>
            {s.citation} {s.url && <a href={s.url} rel="noopener">Link</a>}
            <div className="small muted">
              {s.usedIn?.length ? <>Used in {s.usedIn.map((w, i) => <span key={w}>{i > 0 && ", "}<Link href={`/weeks/${w}/history`}>Week {w}</Link></span>)}. </> : null}
              {s.accessed && <>Accessed {s.accessed}.</>}
            </div>
            {s.claims?.length ? (
              <details className="small"><summary>Claims checked against this source</summary><ul>{s.claims.map((c, i) => <li key={i}>{c}</li>)}</ul></details>
            ) : null}
          </li>
        ))}
      </ol>
    </>
  );
}
