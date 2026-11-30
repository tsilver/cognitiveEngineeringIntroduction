"use client";
import { useMemo, useState } from "react";
import type { LexEntry } from "@/lib/content";

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function Copy({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button className="copy" onClick={() => navigator.clipboard?.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 1500); })}>
      {done ? "Copied" : "Copy"}<span className="sr-only"> prompt</span>
    </button>
  );
}

export function LexiconSearch({ entries }: { entries: LexEntry[] }) {
  const [q, setQ] = useState("");
  const [week, setWeek] = useState(0);
  const byTerm = useMemo(() => new Map(entries.map((e) => [e.term.toLowerCase(), e])), [entries]);
  const shown = entries.filter((e) => {
    if (week && e.week !== week) return false;
    if (!q.trim()) return true;
    const s = q.toLowerCase();
    return e.term.toLowerCase().includes(s) || e.meaning.toLowerCase().includes(s) || (e.understand ?? "").toLowerCase().includes(s);
  });
  const weeks = [...new Set(entries.map((e) => e.week))].sort((a, b) => a - b);
  return (
    <>
      <div className="actions" role="search">
        <label className="sr-only" htmlFor="lex-q">Search terms</label>
        <input id="lex-q" className="search" type="search" placeholder="Search terms and meanings" value={q} onChange={(e) => setQ(e.target.value)} />
        <label className="sr-only" htmlFor="lex-w">Week</label>
        <select id="lex-w" className="search" style={{ maxWidth: "10rem" }} value={week} onChange={(e) => setWeek(Number(e.target.value))}>
          <option value={0}>All weeks</option>
          {weeks.map((w) => <option key={w} value={w}>Week {w}</option>)}
        </select>
      </div>
      <p className="small muted" aria-live="polite">{shown.length} of {entries.length} terms</p>
      {shown.map((e) => (
        <section key={e.term} id={slug(e.term)} className="card lex-entry" aria-labelledby={`t-${slug(e.term)}`}>
          <h3 id={`t-${slug(e.term)}`}>{e.term} <span className="chip">Week {e.week}</span></h3>
          <dl>
            <dt>In short</dt><dd>{e.meaning}</dd>
            {e.understand && <><dt>Help me understand</dt><dd>{e.understand}</dd></>}
            {e.faq?.map((f) => <div key={f.q}><dt>Q: {f.q}</dt><dd>{f.a}</dd></div>)}
          </dl>
          {e.explore && e.explore.length > 0 && (
            <>
              <p style={{ fontWeight: 700, margin: "0.4em 0" }}>Explore further</p>
              <ol className="explore">{e.explore.map((p, i) => <li key={i}>{p}<Copy text={p} /></li>)}</ol>
            </>
          )}
          {e.seeAlso && e.seeAlso.length > 0 && (
            <p className="small"><em>See also:</em>{" "}
              {e.seeAlso.map((s, i) => (
                <span key={s}>{i > 0 && ", "}{byTerm.has(s.toLowerCase()) ? <a href={`#${slug(s)}`} onClick={() => { setQ(""); setWeek(0); }}>{s}</a> : s}</span>
              ))}
            </p>
          )}
        </section>
      ))}
    </>
  );
}
