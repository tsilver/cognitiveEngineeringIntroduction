import type { Metadata } from "next";
import Link from "next/link";
import { draft3WeekFor, getCourse, getEditions, getWeekMeta } from "@/lib/content";

export const metadata: Metadata = { title: "Editions" };

export default function Editions() {
  const course = getCourse();
  const eds = getEditions();
  const hasVersion = (week: number | undefined, v: string) =>
    week !== undefined && getWeekMeta(week).versions.some((x) => x.version === v);
  return (
    <>
      <h1 className="page-title">Editions</h1>
      <p className="lede">
        An edition is a frozen set of week versions, so a cohort always knows what it was taught. Editions belong to
        tracks; tracks sit side by side rather than old and new.
      </p>
      <div className="arc" style={{ alignItems: "start" }}>
        {[...eds].reverse().map((e) => {
          const current = e.edition === course.edition;
          // Draft 3 renumbered weeks; earlier editions use their own week numbers.
          const linkWeek = (n: number) => (e.edition === course.edition || (e.lengthWeeks ?? 12) === course.format.weeks ? n : draft3WeekFor(n));
          return (
            <section key={e.edition} className="card" aria-labelledby={`ed-${e.edition}`}>
              <p className="kicker">{e.track ? `Track: ${e.track}` : "Edition"}{current ? " · current" : ""}</p>
              <h2 id={`ed-${e.edition}`} style={{ marginTop: 0 }}>{e.edition}</h2>
              <p className="small muted">
                Status: {e.status} · created {e.created}{e.basedOn ? ` · based on ${e.basedOn}` : ""}
                {e.audience ? <><br />{e.audience}</> : null}
              </p>
              <table className="data small">
                <caption className="sr-only">Week versions in {e.edition}</caption>
                <thead><tr><th scope="col">Week</th><th scope="col">Version</th></tr></thead>
                <tbody>
                  {Object.entries(e.weeks).map(([n, v]) => {
                    const target = linkWeek(Number(n));
                    return (
                      <tr key={n}>
                        <th scope="row">{n}</th>
                        <td>{hasVersion(target, v) ? <Link href={`/weeks/${target}/versions/${v}`}>{v}</Link> : v}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {e.changelog?.length ? (
                <details style={{ marginTop: "1em" }}>
                  <summary>Changelog ({e.changelog.length})</summary>
                  <ul className="small">{e.changelog.map((c, i) => <li key={i}><strong>{c.date}</strong>: {c.summary} {c.decidedBy && <em>({c.decidedBy})</em>}</li>)}</ul>
                </details>
              ) : null}
            </section>
          );
        })}
      </div>
    </>
  );
}
