import { renderMarkdown } from "@/lib/markdown";

/** Renders trusted repository Markdown (raw HTML in the source is not passed through). */
export async function Markdown({ md, className = "prose" }: { md: string; className?: string }) {
  const html = await renderMarkdown(md);
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
