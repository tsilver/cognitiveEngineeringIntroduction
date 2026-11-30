import type { Metadata } from "next";
import Link from "next/link";
import { eq } from "drizzle-orm";
import { doSignOut, updateProfile } from "@/app/actions";
import { formatCode, requireUser } from "@/lib/accounts";
import { asUser, schema } from "@/lib/db";

export const metadata: Metadata = { title: "My account" };
export const dynamic = "force-dynamic";

export default async function Me({ searchParams }: { searchParams: Promise<{ saved?: string; joined?: string }> }) {
  const { saved, joined } = await searchParams;
  const me = await requireUser("/me");
  const classes = await asUser(me, (tx) =>
    tx.select({ name: schema.cohorts.name, edition: schema.cohorts.edition, code: schema.cohorts.joinCode, joinedAt: schema.enrollments.joinedAt })
      .from(schema.enrollments).innerJoin(schema.cohorts, eq(schema.cohorts.id, schema.enrollments.cohortId))
      .where(eq(schema.enrollments.userId, me.id)));
  return (
    <div className="prose">
      <p className="kicker">{me.role === "instructor" ? "Instructor" : "Student"}</p>
      <h1 className="page-title" style={{ marginTop: 0 }}>My account</h1>
      {joined && <p className="notice" role="status"><strong>You&apos;ve joined the class.</strong> Welcome.</p>}
      {saved && <p className="notice" role="status"><strong>Saved.</strong></p>}
      <p>Signed in as <strong>{me.email}</strong>.</p>

      <h2>Display name</h2>
      <form action={updateProfile} className="form">
        <label htmlFor="displayName">Name shown to classmates when you choose to be named (optional)</label>
        <input id="displayName" name="displayName" defaultValue={me.displayName ?? ""} maxLength={60} className="search" />
        <button className="button" type="submit">Save</button>
      </form>

      <h2>My classes</h2>
      {classes.length ? (
        <ul>{classes.map((c) => <li key={c.code}>{c.name} <span className="muted small">(edition {c.edition}, joined {c.joinedAt.toISOString().slice(0, 10)})</span></li>)}</ul>
      ) : (
        <p>You haven&apos;t joined a class yet. <Link href="/join">Join with a class code</Link>.</p>
      )}
      {me.role === "instructor" && <p><Link className="button" href="/instructor">Instructor page</Link></p>}

      <h2>My feedback</h2>
      <p className="muted">Coming soon: your comments on lessons, practice evaluations and Socratic dialogues will be listed here.</p>

      <h2>What we keep</h2>
      <p className="small">Your email address, display name, the classes you join, and a record of account actions (signing in, joining a class). The course is pass/fail and nothing on this site is a grade. Ask the instructor to delete your account at any time.</p>

      <form action={doSignOut}><button className="button" type="submit">Sign out</button></form>
      {classes.length > 0 && <p className="small muted" style={{ marginTop: "2em" }}>Class code{classes.length > 1 ? "s" : ""}: {classes.map((c) => formatCode(c.code)).join(", ")}</p>}
    </div>
  );
}
