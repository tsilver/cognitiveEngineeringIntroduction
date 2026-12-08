import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { getCourse, getDriveWeek, getSlides, ROOT, weekSlug } from "@/lib/content";
import { resolveWeek, weekParams } from "@/lib/params";
import { SlideView } from "@/components/slides/Slide";
import { DeckViewer } from "@/components/slides/DeckViewer";
import { getInteractions } from "@/lib/interactions";

export const generateStaticParams = weekParams;
export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const w = await resolveWeek(params);
  return { title: `Week ${w.week} slides` };
}

function label(s: Record<string, unknown>): string {
  return String(s.heading ?? s.title ?? (s.label ? `${s.label}` : s.type));
}

export default async function SlidesPage({ params }: { params: Promise<{ n: string }> }) {
  const w = await resolveWeek(params);
  const course = getCourse();
  const deck = getSlides(w.week);
  const blocks = deck.blocks ?? course.format.blockStructure;
  const pptx = `${weekSlug(w.week)}-slides.pptx`;
  const hasPptx = fs.existsSync(path.join(ROOT, "build", pptx));
  const drive = getDriveWeek(w.week);
  const inter = getInteractions(w.week);
  // Answer boxes apply only to the deck version they were written for.
  const interactions = inter && inter.deckVersion === deck.version ? inter.slides : undefined;
  const nodes = deck.slides.map((s, i) => (
    <SlideView key={i} slide={s} ctx={{ course, week: w.week, blocks, index: i, total: deck.slides.length }} />
  ));
  return (
    <section aria-labelledby="slides-h">
      <h2 id="slides-h" className="sr-only">Slides</h2>
      <div className="actions">
        {hasPptx && <a className="button" href={`/downloads/${pptx}`} download>Download .pptx</a>}
        {drive?.slides && (
          <a className="button" href={`https://docs.google.com/presentation/d/${drive.slides}`} rel="noopener">Open in Google Slides</a>
        )}
      </div>
      <DeckViewer slides={nodes} notes={deck.slides.map((s) => s.notes)} labels={deck.slides.map((s) => label(s))}
        week={w.week} deckVersion={deck.version} interactions={interactions} />
      <p className="small muted">Deck version {deck.version}, built from the week&apos;s lesson. The .pptx is generated from the same slides.json.</p>
    </section>
  );
}
