import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLabHandout } from "@/lib/content";
import { resolveWeek, weekParams } from "@/lib/params";
import { Markdown } from "@/components/Markdown";
import { PrintButton } from "@/components/PrintButton";

export const generateStaticParams = weekParams;
export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const w = await resolveWeek(params);
  return { title: `Week ${w.week} lab handout` };
}

export default async function LabPage({ params }: { params: Promise<{ n: string }> }) {
  const w = await resolveWeek(params);
  const md = getLabHandout(w.week);
  if (!md) notFound();
  return (
    <section aria-label="Lab handout">
      <div className="actions no-print"><PrintButton /></div>
      <p className="muted small no-print">The student handout only. Instructor keys are left out.</p>
      <Markdown md={md} />
    </section>
  );
}
