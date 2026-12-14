import "server-only";
import { randomInt } from "node:crypto";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { asUser, db, schema, type Actor } from "@/lib/db";

export const JOIN_COOKIE = "cogeng_join";

export type CurrentUser = Actor & { email: string; displayName: string | null };

export function isInstructorEmail(email: string): boolean {
  const list = (process.env.INSTRUCTOR_EMAILS ?? "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  return list.includes(email.trim().toLowerCase());
}

/** Join codes: 8 characters without look-alikes (no 0/O, 1/I/L), shown as XXXX-XXXX. */
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export function newJoinCode(): string {
  return Array.from({ length: 8 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
}
export function normalizeCode(input: string): string {
  return input.toUpperCase().replace(/[^A-Z0-9]/g, "");
}
export const formatCode = (c: string) => `${c.slice(0, 4)}-${c.slice(4)}`;

/** An open cohort for a join code. Readable before sign-in (RLS: open cohorts only). */
export async function findOpenCohort(code: string) {
  const c = normalizeCode(code);
  if (c.length !== 8) return null;
  const [row] = await db().select().from(schema.cohorts).where(eq(schema.cohorts.joinCode, c)).limit(1);
  return row && row.open ? row : null;
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const session = await auth();
  const id = session?.user?.id;
  if (!id) return null;
  const [u] = await db().select().from(schema.users).where(eq(schema.users.id, id)).limit(1);
  return u ? { id: u.id, role: u.role, email: u.email, displayName: u.displayName } : null;
}

export async function requireUser(next = "/me"): Promise<CurrentUser> {
  const u = await getCurrentUser();
  if (!u) redirect(`/signin?next=${encodeURIComponent(next)}`);
  return u;
}

export async function requireInstructor(): Promise<CurrentUser> {
  const u = await requireUser("/instructor");
  if (u.role !== "instructor") redirect("/me");
  return u;
}

export async function logEvent(actor: Actor, type: string, payload: Record<string, unknown>) {
  await asUser(actor, (tx) => tx.insert(schema.events).values({ actorId: actor.id, type, payload }));
}

/** Enrolls the user in the cohort with this code. Returns the cohort, or null if the code is not valid. */
export async function joinCohort(user: Actor, code: string) {
  const cohort = await findOpenCohort(code);
  if (!cohort) return null;
  await asUser(user, async (tx) => {
    await tx.insert(schema.enrollments).values({ userId: user.id, cohortId: cohort.id }).onConflictDoNothing();
    await tx.insert(schema.events).values({ actorId: user.id, type: "cohort.join", payload: { cohortId: cohort.id } });
  });
  return cohort;
}
