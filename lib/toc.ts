import GithubSlugger from "github-slugger";

export type TocItem = { depth: number; text: string; id: string };

/** Headings in document order, with the same ids rehype-slug gives them. */
export function toc(md: string, depths = [2, 3]): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  let fenced = false;
  for (const line of md.split("\n")) {
    if (/^```/.test(line)) fenced = !fenced;
    if (fenced) continue;
    const m = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const text = m[2].replace(/[*_`]/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
    const id = slugger.slug(text);
    if (depths.includes(m[1].length)) items.push({ depth: m[1].length, text, id });
  }
  return items;
}
