import Link from "next/link";
import { exists, fileHref, versionPrompts, weekSlug, type VersionEntry } from "@/lib/content";

/** Links to everything that produced a version: the version itself, prompts, draft, audit. */
export function VersionLinks({ week, v, prev }: { week: number; v: VersionEntry; prev?: VersionEntry }) {
  const dir = `weeks/${weekSlug(week)}`;
  const f = (p?: string) => (p && exists(`${dir}/${p}`) ? `${dir}/${p}` : null);
  const prompts = versionPrompts(v).map(f).filter(Boolean) as string[];
  const audit = f(v.audit);
  const draft = f(v.draft);
  return (
    <ul className="linklist small">
      <li><Link href={`/weeks/${week}/versions/${v.version}`}>Read {v.version}</Link>
        {prev && <> · <Link href={`/weeks/${week}/versions/${v.version}#changes`}>changes from {prev.version}</Link></>}</li>
      {prompts.map((p) => <li key={p}>Prompt: <Link href={fileHref(p)}>{p.split("/").pop()}</Link></li>)}
      {draft && <li>Draft before audit: <Link href={fileHref(draft)}>{draft.split("/").pop()}</Link></li>}
      {audit && <li>Audit findings: <Link href={fileHref(audit)}>{audit.split("/").pop()}</Link></li>}
    </ul>
  );
}

export function Disclosure({ v }: { v: VersionEntry }) {
  const ai = /claude|gemini|gpt|ai\b/i.test(v.author);
  const prompts = versionPrompts(v);
  return (
    <p className="disclosure">
      {ai ? "AI-produced" : "Written"} by {v.author} · {v.date}
      {prompts.length > 0 && <> · prompt {prompts.map((p) => p.split("/").pop()).join(", ")}</>}
      {v.edition && <> · edition {v.edition}</>}
    </p>
  );
}
