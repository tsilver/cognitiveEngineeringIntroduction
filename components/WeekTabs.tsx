"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function WeekTabs({ week, hasHandout }: { week: number; hasHandout: boolean }) {
  const path = usePathname();
  const base = `/weeks/${week}`;
  const tabs = [
    { href: base, label: "Lesson" },
    { href: `${base}/slides`, label: "Slides" },
    ...(hasHandout ? [{ href: `${base}/lab`, label: "Lab handout" }] : []),
    { href: `${base}/history`, label: "How this was made" },
    { href: `${base}/feedback`, label: "Feedback" },
  ];
  const current = (href: string) =>
    href === base ? path === base : path === href || (href.endsWith("/history") && path.startsWith(`${base}/versions`));
  return (
    <nav aria-label={`Week ${week} sections`}>
      <ul className="tabs">
        {tabs.map((t) => (
          <li key={t.href}><Link href={t.href} aria-current={current(t.href) ? "page" : undefined}>{t.label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
