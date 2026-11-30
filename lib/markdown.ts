import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import type { Root, Element } from "hast";
import { visit } from "unist-util-visit";

/** "HIB-6.1 Approval…" headings get the id "hib-6.1" so citations like HIB-6.1 resolve. */
function rehypeHibIds() {
  return (tree: Root) => {
    visit(tree, "element", (node: Element) => {
      if (!/^h[1-6]$/.test(node.tagName)) return;
      const text = textOf(node);
      const m = /^HIB-(\d+(?:\.\d+)*)\b/.exec(text);
      if (m) node.properties = { ...node.properties, id: `hib-${m[1]}` };
    });
  };
}
/** External links open normally but are marked; tables get a scroll wrapper class. */
function rehypeTables() {
  return (tree: Root) => {
    visit(tree, "element", (node: Element, index, parent) => {
      if (node.tagName === "table" && parent && typeof index === "number") {
        (parent as Element).children[index] = {
          type: "element", tagName: "div", properties: { className: ["table-wrap"] }, children: [node],
        };
      }
    });
  };
}
function textOf(n: unknown): string {
  const node = n as { type: string; value?: string; children?: unknown[] };
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(textOf).join("");
}

/** Markdown from the repository to HTML. Raw HTML in Markdown is not passed through. */
export async function renderMarkdown(md: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeHibIds)
    .use(rehypeTables)
    .use(rehypeStringify)
    .process(md);
  return String(file);
}
