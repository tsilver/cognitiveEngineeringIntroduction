import type { Metadata } from "next";
import Link from "next/link";
import { resolveWeek, weekParams } from "@/lib/params";

export const generateStaticParams = weekParams;
export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const w = await resolveWeek(params);
  return { title: `Week ${w.week} feedback` };
}

export default async function FeedbackPage({ params }: { params: Promise<{ n: string }> }) {
  const w = await resolveWeek(params);
  return (
    <section aria-label="Feedback" className="prose">
      <p className="notice">
        <strong>Feedback opens when sign-in launches.</strong> Enrolled students will be able to comment on any
        section or slide of this lesson, challenge a fact with a source, and vote on others&apos; suggestions.
        Feedback that changes the course is linked from the new version in{" "}
        <Link href={`/weeks/${w.week}/history`}>How this was made</Link>.
      </p>
      <p>Until then, bring questions and suggestions to class or to the instructor directly.</p>
    </section>
  );
}
