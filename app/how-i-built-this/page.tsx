import type { Metadata } from "next";
import { readMarkdown } from "@/lib/content";
import { Markdown } from "@/components/Markdown";
import { toc } from "@/lib/toc";

export const metadata: Metadata = { title: "How I Built This" };

export default function HowIBuiltThis() {
  const { body } = readMarkdown("provenance/how-i-built-this.md");
  const sections = toc(body, [2]).map((t) => ({ ...t, id: /^HIB-(\d+)/.exec(t.text) ? `hib-${/^HIB-(\d+)/.exec(t.text)![1]}` : t.id }));
  return (
    <div className="layout-side">
      <Markdown md={body} />
      <aside className="toc" aria-label="Sections">
        <div className="card">
          <p className="kicker">Sections</p>
          <ol style={{ listStyle: "none", paddingLeft: 0 }}>
            {sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.text}</a></li>)}
          </ol>
          <p className="small muted">Cite a section as HIB-6.1; links like /how-i-built-this#hib-6.1 go straight to it.</p>
        </div>
      </aside>
    </div>
  );
}
