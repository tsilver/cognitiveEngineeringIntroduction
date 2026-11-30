import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allContentFiles, isContentFile, readMarkdown, readText } from "@/lib/content";
import { Markdown } from "@/components/Markdown";

export const dynamicParams = false;
export function generateStaticParams() {
  return allContentFiles().map((f) => ({ path: f.split("/") }));
}
type P = { params: Promise<{ path: string[] }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { path } = await params;
  return { title: path.join("/") };
}

export default async function FilePage({ params }: P) {
  const { path } = await params;
  const rel = path.map(decodeURIComponent).join("/");
  if (!isContentFile(rel)) notFound();
  const wk = /^weeks\/week-(\d{2})\//.exec(rel);
  return (
    <article>
      <p className="small">
        {wk ? <Link href={`/weeks/${Number(wk[1])}/history`}>← Week {Number(wk[1])}: how this was made</Link> : <Link href="/provenance">← Provenance</Link>}
      </p>
      <p className="kicker">Repository file</p>
      <h1 className="page-title" style={{ overflowWrap: "anywhere" }}>content/{rel}</h1>
      {rel.endsWith(".md") ? (
        <Markdown md={readMarkdown(rel).body} />
      ) : (
        <pre className="diff" style={{ maxWidth: "none" }}>{rel.endsWith(".json") ? JSON.stringify(JSON.parse(readText(rel)), null, 2) : readText(rel)}</pre>
      )}
    </article>
  );
}
