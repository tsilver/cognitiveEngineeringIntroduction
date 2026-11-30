import { diffWordsWithSpace } from "diff";

export type DiffPart = { kind: "same" | "ins" | "del"; text: string };

/** Word-level diff; long unchanged stretches are shortened to their first and last lines. */
export function wordDiff(a: string, b: string, context = 2): { parts: DiffPart[]; added: number; removed: number } {
  const raw = diffWordsWithSpace(a.trim(), b.trim());
  let added = 0, removed = 0;
  const parts: DiffPart[] = raw.map((p) => {
    const words = p.value.trim() ? p.value.trim().split(/\s+/).length : 0;
    if (p.added) added += words;
    if (p.removed) removed += words;
    return { kind: p.added ? "ins" : p.removed ? "del" : "same", text: p.value };
  });
  return {
    parts: parts.map((p, i) => {
      if (p.kind !== "same") return p;
      const lines = p.text.split("\n");
      const keepHead = i === 0 ? 0 : context, keepTail = i === parts.length - 1 ? 0 : context;
      if (lines.length <= keepHead + keepTail + 3) return p;
      const head = lines.slice(0, keepHead + 1).join("\n");
      const tail = lines.slice(lines.length - keepTail - 1).join("\n");
      return { kind: "same", text: `${head}\n\n[… ${lines.length - keepHead - keepTail - 2} unchanged lines …]\n\n${tail}` };
    }),
    added, removed,
  };
}
