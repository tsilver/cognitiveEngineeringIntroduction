import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getVersionText, getWeekMeta, publishedWeeks } from "@/lib/content";
import { resolveWeek } from "@/lib/params";
import { Markdown } from "@/components/Markdown";
import { Disclosure, VersionLinks } from "@/components/VersionLinks";
import { wordDiff } from "@/lib/diff";

export const dynamicParams = false;
export function generateStaticParams() {
  return publishedWeeks().flatMap((w) => getWeekMeta(w.week).versions.map((v) => ({ n: String(w.week), v: v.version })));
}
type P = { params: Promise<{ n: string; v: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { n, v } = await params;
  return { title: `Week ${n}, version ${v}` };
}

export default async function VersionPage({ params }: P) {
  const { v: version } = await params;
  const w = await resolveWeek(params);
  const meta = getWeekMeta(w.week);
  const idx = meta.versions.findIndex((x) => x.version === version);
  if (idx < 0) notFound();
  const v = meta.versions[idx];
  const text = getVersionText(w.week, version);
  const prev = meta.versions.slice(0, idx).reverse().find((x) => !x.retired || v.retired);
  const next = meta.versions.slice(idx + 1).find((x) => !x.retired || v.retired);
  const prevText = prev ? getVersionText(w.week, prev.version) : null;
  const diff = prevText && text ? wordDiff(prevText, text) : null;

  return (
    <section aria-label={`Version ${version}`}>
      <p><Link href={`/weeks/${w.week}/history`}>← All versions</Link></p>
      <h2 style={{ marginTop: 0 }}>Version {version}{version === meta.currentVersion ? " (current)" : ""}</h2>
      {v.retired && (
        <p className="notice"><strong>Retired version.</strong> Kept for the record and never taught as a current lesson. {v.retiredReason}</p>
      )}
      <Disclosure v={v} />
      {v.summary && <p className="lede">{v.summary}</p>}
      <VersionLinks week={w.week} v={v} />
      <p className="small">
        {prev && <Link href={`/weeks/${w.week}/versions/${prev.version}`}>← {prev.version}</Link>}
        {prev && next && " · "}
        {next && <Link href={`/weeks/${w.week}/versions/${next.version}`}>{next.version} →</Link>}
      </p>

      {diff && (
        <>
          <h2 id="changes">Changes from {prev!.version}</h2>
          <p className="small muted">{diff.added} words added, {diff.removed} words removed. <ins className="chip">Added</ins> <del className="chip">Removed</del></p>
          <div className="diff" role="document" aria-label={`Differences between ${prev!.version} and ${version}`}>
            {diff.parts.map((p, i) =>
              p.kind === "ins" ? <ins key={i}>{p.text}</ins> : p.kind === "del" ? <del key={i}>{p.text}</del> : <span key={i}>{p.text}</span>,
            )}
          </div>
        </>
      )}

      <h2>Full text of {version}</h2>
      {text ? <Markdown md={text} /> : <p className="muted">The text of this version was not kept as a separate file.</p>}
    </section>
  );
}
