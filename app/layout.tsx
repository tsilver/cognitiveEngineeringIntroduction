import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource/carlito/400.css";
import "@fontsource/carlito/400-italic.css";
import "@fontsource/carlito/700.css";
import "@fontsource/caladea/400-italic.css";
import "@fontsource/caladea/700.css";
import "./globals.css";
import "./slides.css";
import { getCourse } from "@/lib/content";
import { SiteNav } from "@/components/SiteNav";
import { Account } from "@/components/interact/Account";

const course = getCourse();

export const metadata: Metadata = {
  title: { default: course.shortTitle, template: `%s · ${course.shortTitle}` },
  description: `${course.title}. ${course.institution}.`,
  // Draft editions stay out of search engines until the instructor turns indexing on.
  robots: process.env.SITE_INDEXING === "on" ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="inner">
            <Link className="wordmark" href="/">Cognitive Engineering</Link>
            <SiteNav />
            <Account />
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="inner">
            {course.title} · {course.institution} · Edition {course.edition} ({course.editionStatus}, as of {course.asOf}).
            Every lesson shows how it was made: see <Link href="/how-i-built-this">How I Built This</Link>.
          </div>
        </footer>
      </body>
    </html>
  );
}
