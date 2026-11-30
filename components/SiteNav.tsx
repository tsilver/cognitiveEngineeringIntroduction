"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Course" },
  { href: "/syllabus", label: "Syllabus" },
  { href: "/lexicon", label: "Lexicon" },
  { href: "/how-i-built-this", label: "How I Built This" },
  { href: "/provenance", label: "Provenance" },
  { href: "/editions", label: "Editions" },
  { href: "/me", label: "My account" },
];

export function SiteNav() {
  const path = usePathname();
  return (
    <nav className="site-nav" aria-label="Site">
      <ul>
        {LINKS.map((l) => {
          const active = l.href === "/" ? path === "/" || path.startsWith("/weeks") : path.startsWith(l.href);
          return (
            <li key={l.href}>
              <Link href={l.href} aria-current={active ? "page" : undefined}>{l.label}</Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
