import type { Metadata } from "next";
import Link from "next/link";
import { getCourse, getLesson, getSlides, getWeekMeta, keysHidden, termSlug, getStudentLexicon } from "@/lib/content";
import { resolveWeek, weekParams } from "@/lib/params";
import { Markdown } from "@/components/Markdown";
import { toc } from "@/lib/toc";

export const generateStaticParams = weekParams;

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const w = await resolveWeek(params);
  return { title: `Week ${w.week}: ${w.shortTitle}` };
}

export default async function LessonPage({ params }: { params: Promise<{ n: string }> }) {
  const w = await resolveWeek(params);
  const meta = getWeekMeta(w.week);
  // The page header already shows the title, so drop the lesson's own H1.
  const md = getLesson(w.week).replace(/^\s*# .*\n/, "");
  const items = toc(md);
  const blocks = getSlides(w.week).blocks ?? getCourse().format.blockStructure;
  const lex = new Set(getStudentLexicon().entries.map((e) => e.term.toLowerCase()));
  return (
    <div className="layout-side">
      <div>
        <div className="bands" aria-label="Session plan">
          {blocks.map((b) => (
            <div key={b.block} className="band" style={{ flex: b.minutes ?? 1 }}>
              <div className="t">{b.start}–{b.end}</div>
              <div className="n">{b.short ?? b.name}</div>
            </div>
          ))}
        </div>
        {keysHidden(meta) && (
          <p className="notice"><strong>Instructor keys are hidden</strong> until {meta.hideKeysUntil}, after the session runs.</p>
        )}
        <Markdown md={md} />
      </div>
      <aside className="toc" aria-label="On this page">
        <div className="card">
          <p className="kicker">On this page</p>
          <ol>
            {items.filter((i) => i.depth <= 3).map((i) => (
              <li key={i.id} style={{ marginLeft: i.depth === 3 ? "0.8em" : 0 }}><a href={`#${i.id}`}>{i.text}</a></li>
            ))}
          </ol>
          {meta.keyTerms && meta.keyTerms.length > 0 && (
            <>
              <p className="kicker" style={{ marginTop: "1.2em" }}>Key terms</p>
              <ul className="linklist">
                {meta.keyTerms.map((t) => (
                  <li key={t}>{lex.has(t.toLowerCase()) ? <Link href={`/lexicon#${termSlug(t)}`}>{t}</Link> : t}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
