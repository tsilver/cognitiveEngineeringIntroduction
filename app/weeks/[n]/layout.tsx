import Link from "next/link";
import { getCourse, getLabHandout, getModule, getWeekMeta, statusLabel } from "@/lib/content";
import { resolveWeek, weekParams } from "@/lib/params";
import { WeekTabs } from "@/components/WeekTabs";

export const generateStaticParams = weekParams;
export const dynamicParams = false;

export default async function WeekLayout({ children, params }: { children: React.ReactNode; params: Promise<{ n: string }> }) {
  const w = await resolveWeek(params);
  const meta = getWeekMeta(w.week);
  const mod = getModule(w.module);
  const weeks = getCourse().weeks;
  const prev = weeks.find((x) => x.week === w.week - 1);
  const next = weeks.find((x) => x.week === w.week + 1);
  return (
    <article>
      <header className="week-head">
        <p className="kicker">Week {w.week} · Module {w.module}: {mod?.title}</p>
        <h1>{w.title}</h1>
        <p className="muted small">
          Version {meta.currentVersion} · <span className="chip">{statusLabel(meta.status)}</span>
        </p>
      </header>
      <WeekTabs week={w.week} hasHandout={!!getLabHandout(w.week)} />
      {children}
      <nav className="pager no-print" aria-label="Other weeks">
        {prev ? <Link href={`/weeks/${prev.week}`}>← Week {prev.week}: {prev.shortTitle}</Link> : <span />}
        {next ? <Link href={`/weeks/${next.week}`}>Week {next.week}: {next.shortTitle} →</Link> : <span />}
      </nav>
    </article>
  );
}
