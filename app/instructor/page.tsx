import type { Metadata } from "next";
import { desc, eq } from "drizzle-orm";
import { createCohort, newCohortCode, removeEnrollment, setCohortOpen } from "@/app/actions";
import { formatCode, requireInstructor } from "@/lib/accounts";
import { asUser, schema } from "@/lib/db";
import { getCourse } from "@/lib/content";

export const metadata: Metadata = { title: "Instructor" };
export const dynamic = "force-dynamic";

export default async function Instructor({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const me = await requireInstructor();
  const { cohorts, roster } = await asUser(me, async (tx) => ({
    cohorts: await tx.select().from(schema.cohorts).orderBy(desc(schema.cohorts.createdAt)),
    roster: await tx.select({ cohortId: schema.enrollments.cohortId, userId: schema.users.id, email: schema.users.email, displayName: schema.users.displayName, joinedAt: schema.enrollments.joinedAt })
      .from(schema.enrollments).innerJoin(schema.users, eq(schema.users.id, schema.enrollments.userId)).orderBy(schema.enrollments.joinedAt),
  }));
  return (
    <>
      <h1 className="page-title">Instructor</h1>
      {error === "NoName" && <p className="notice" role="alert"><strong>Give the class a name.</strong></p>}

      <h2>Classes</h2>
      {cohorts.length === 0 && <p className="muted">No classes yet. Create one below; students join it with its code.</p>}
      {cohorts.map((c) => {
        const students = roster.filter((r) => r.cohortId === c.id);
        return (
          <section key={c.id} className="card" style={{ marginBottom: "1em", maxWidth: "52rem" }} aria-labelledby={`c-${c.id}`}>
            <h3 id={`c-${c.id}`} style={{ marginTop: 0 }}>{c.name} {c.open ? <span className="chip accent">Open</span> : <span className="chip">Closed</span>}</h3>
            <p className="small muted">Edition {c.edition}{c.startsOn ? ` · ${c.startsOn} to ${c.endsOn ?? "?"}` : ""} · {students.length} student{students.length === 1 ? "" : "s"}</p>
            <p>Class code: <strong style={{ fontSize: "1.4rem", letterSpacing: "0.08em" }}>{formatCode(c.joinCode)}</strong></p>
            <div className="actions">
              <form action={setCohortOpen}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="open" value={String(!c.open)} />
                <button className="button" type="submit">{c.open ? "Close to new students" : "Reopen"}</button></form>
              <form action={newCohortCode}><input type="hidden" name="id" value={c.id} /><button className="button" type="submit">New code</button></form>
            </div>
            {students.length > 0 && (
              <div className="table-wrap">
                <table className="data small">
                  <thead><tr><th scope="col">Student</th><th scope="col">Email</th><th scope="col">Joined</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
                  <tbody>
                    {students.map((s) => (
                      <tr key={s.userId}>
                        <td>{s.displayName ?? <span className="muted">(no name)</span>}</td>
                        <td>{s.email}</td>
                        <td>{s.joinedAt.toISOString().slice(0, 10)}</td>
                        <td><form action={removeEnrollment}><input type="hidden" name="userId" value={s.userId} /><input type="hidden" name="cohortId" value={c.id} />
                          <button className="copy" type="submit">Remove</button></form></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        );
      })}

      <h2>New class</h2>
      <form action={createCohort} className="form" style={{ maxWidth: "30rem" }}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" required placeholder="Spring 2027 Honors" className="search" />
        <label htmlFor="edition">Edition</label>
        <input id="edition" name="edition" defaultValue={getCourse().edition} className="search" />
        <label htmlFor="startsOn">Starts</label>
        <input id="startsOn" name="startsOn" type="date" className="search" />
        <label htmlFor="endsOn">Ends</label>
        <input id="endsOn" name="endsOn" type="date" className="search" />
        <button className="button primary" type="submit">Create class and code</button>
      </form>
    </>
  );
}
