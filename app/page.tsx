import Link from "next/link";
import { getCourse, getEditions, statusLabel } from "@/lib/content";

export default function Home() {
  const c = getCourse();
  const ed = getEditions().find((e) => e.edition === c.edition);
  return (
    <>
      <p className="kicker">{c.institution} · Edition {c.edition}{ed?.track ? ` · ${ed.track}` : ""}</p>
      <h1 className="page-title" style={{ fontSize: "2.6rem", maxWidth: "40rem", marginTop: 0 }}>{c.title}</h1>
      <p className="lede">
        Most people use AI like an oracle: they ask a question and trust the answer. This seminar builds a different
        habit: deciding which parts of the work you keep, which you hand off, and how you check what comes back.
      </p>
      <div className="actions">
        <Link className="button primary" href="/weeks/1">Start with Week 1</Link>
        <Link className="button" href="/syllabus">Read the syllabus</Link>
        <Link className="button" href="/lexicon">Course Lexicon</Link>
      </div>

      <h2>Every session, four parts</h2>
      <div className="bands" aria-label="Session structure, 60 minutes">
        {c.format.blockStructure.map((b) => (
          <div key={b.block} className="band" style={{ flex: b.minutes }}>
            <div className="t">{b.start}–{b.end}</div>
            <div className="n">{b.name}</div>
          </div>
        ))}
      </div>
      <p className="muted small">{c.format.weeks} weeks, {c.format.sessionMinutes} minutes a week. Weeks 14 and 15 are oral defenses.</p>

      <h2>The {c.format.weeks}-week arc</h2>
      <div className="arc">
        {c.modules.map((m) => (
          <section key={m.id} className="card module" aria-labelledby={`mod-${m.id}`}>
            <p className="kicker">Module {m.id}</p>
            <h2 id={`mod-${m.id}`}>{m.title}</h2>
            <ol>
              {m.weeks.map((n) => {
                const w = c.weeks.find((x) => x.week === n)!;
                return (
                  <li key={n}>
                    {w.status === "planned" ? (
                      <span className="muted"><span className="wk">Week {n}</span>{w.shortTitle} (planned)</span>
                    ) : (
                      <Link href={`/weeks/${n}`}>
                        <span className="wk">Week {n} · {w.version}</span>
                        {w.shortTitle}
                        <span className="muted small" style={{ display: "block" }}>{statusLabel(w.status)}</span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>

      <h2>Made in the open</h2>
      <p className="prose">
        The course materials were made with AI under the same policy students follow. Each week&apos;s{" "}
        <em>How this was made</em> tab shows the prompts, every draft, the audit that critiqued it and the sources it was
        checked against. The whole story is in <Link href="/how-i-built-this">How I Built This</Link>.
      </p>
    </>
  );
}
