import type { Metadata } from "next";
import Link from "next/link";
import { exists, fileHref, getSources, getWeekMeta, weekSlug } from "@/lib/content";
import { resolveWeek, weekParams } from "@/lib/params";
import { Disclosure, VersionLinks } from "@/components/VersionLinks";

export const generateStaticParams = weekParams;
export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const w = await resolveWeek(params);
  return { title: `Week ${w.week}: how this was made` };
}

export default async function HistoryPage({ params }: { params: Promise<{ n: string }> }) {
  const w = await resolveWeek(params);
  const meta = getWeekMeta(w.week);
  const dir = `weeks/${weekSlug(w.week)}`;
  const research = exists(`${dir}/research-notes.md`) ? `${dir}/research-notes.md` : null;
  const sources = getSources().sources.filter((s) => (meta.sources ?? []).includes(s.id) || s.usedIn?.includes(w.week));
  const versions = meta.versions;
  const isWeek1 = w.week === 1;
  return (
    <section aria-label="How this was made">
      <p className="lede">
        Every version of this lesson, the instructions given to the AI, the audits that critiqued each draft, and the
        sources checked. The course holds its own materials to the standard it asks of students.
      </p>
      <h2>Versions</h2>
      <ol className="timeline">
        {versions.map((v, i) => {
          const prev = versions.slice(0, i).reverse().find((x) => !x.retired || v.retired);
          return (
            <li key={v.version}>
              <span className={`dot${v.retired ? " retired" : ""}`} aria-hidden="true">{v.version}</span>
              <h3>
                {v.version}
                {v.version === meta.currentVersion && <> <span className="chip accent">Current</span></>}
                {v.retired && <> <span className="chip">Retired</span></>}
              </h3>
              <Disclosure v={v} />
              {v.summary && <p>{v.summary}</p>}
              {v.retired && v.retiredReason && <p className="small"><strong>Why it was retired:</strong> {v.retiredReason}</p>}
              {v.reason && <p className="small"><strong>Reason:</strong> {v.reason}</p>}
              {v.changes && v.changes.length > 0 && (
                <details>
                  <summary>{v.changes.length} listed changes</summary>
                  <ul>{v.changes.map((c, k) => <li key={k}>{c}</li>)}</ul>
                </details>
              )}
              {isWeek1 && v.version === "v1" && (
                <p className="small">Source: the instructor&apos;s original guide, <a href="/downloads/week-01-beyond-the-oracle-gemini.pdf">PDF</a> ·{" "}
                  <Link href={fileHref("provenance/source-materials/week-01-beyond-the-oracle-gemini.txt")}>extracted text</Link></p>
              )}
              <VersionLinks week={w.week} v={v} prev={prev} />
            </li>
          );
        })}
      </ol>

      <h2>Research and sources</h2>
      {research && <p><Link href={fileHref(research)}>Research notes for this week</Link></p>}
      {sources.length ? (
        <ul>
          {sources.map((s) => (
            <li key={s.id}>
              {s.citation} {s.url && <a href={s.url} rel="noopener">Link</a>}
              {s.accessed && <span className="muted small"> (accessed {s.accessed})</span>}
            </li>
          ))}
        </ul>
      ) : <p className="muted">No external sources are cited this week.</p>}
      <p className="small"><Link href={fileHref(`${dir}/meta.json`)}>Raw version record (meta.json)</Link> · <Link href={fileHref(`${dir}/slides.json`)}>slides.json</Link></p>
    </section>
  );
}
