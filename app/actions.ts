"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { AuthError } from "next-auth";
import { and, eq } from "drizzle-orm";
import { signIn, signOut } from "@/auth";
import { asUser, schema } from "@/lib/db";
import { JOIN_COOKIE, findOpenCohort, joinCohort, newJoinCode, normalizeCode, requireInstructor, requireUser, getCurrentUser } from "@/lib/accounts";
import { getCourse } from "@/lib/content";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const safeNext = (n: unknown) => (typeof n === "string" && n.startsWith("/") && !n.startsWith("//") ? n : "/me");

async function sendLink(email: string, redirectTo: string) {
  try {
    await signIn("resend", { email, redirectTo });
  } catch (e) {
    if (e instanceof AuthError) redirect(`/signin?error=${encodeURIComponent(e.type)}`);
    throw e; // includes Next.js redirects
  }
}

export async function requestSignIn(form: FormData) {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL.test(email)) redirect("/signin?error=BadEmail");
  await sendLink(email, safeNext(form.get("next")));
}

export async function requestJoin(form: FormData) {
  const code = normalizeCode(String(form.get("code") ?? ""));
  if (!(await findOpenCohort(code))) redirect("/join?error=BadCode");
  const jar = await cookies();
  jar.set(JOIN_COOKIE, code, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 60 * 60, path: "/" });

  const user = await getCurrentUser();
  if (user) redirect("/join/complete"); // already signed in: enroll now
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL.test(email)) redirect("/join?error=BadEmail");
  await sendLink(email, "/join/complete");
}

export async function updateProfile(form: FormData) {
  const user = await requireUser();
  const name = String(form.get("displayName") ?? "").trim().slice(0, 60) || null;
  await asUser(user, async (tx) => {
    await tx.update(schema.users).set({ displayName: name }).where(eq(schema.users.id, user.id));
    await tx.insert(schema.events).values({ actorId: user.id, type: "profile.update", payload: {} });
  });
  revalidatePath("/me");
  redirect("/me?saved=1");
}

export async function doSignOut() {
  await signOut({ redirectTo: "/" });
}

export async function createCohort(form: FormData) {
  const me = await requireInstructor();
  const name = String(form.get("name") ?? "").trim().slice(0, 120);
  if (!name) redirect("/instructor?error=NoName");
  const edition = String(form.get("edition") ?? "").trim() || getCourse().edition;
  const startsOn = String(form.get("startsOn") ?? "") || null;
  const endsOn = String(form.get("endsOn") ?? "") || null;
  await asUser(me, async (tx) => {
    // Retry on the (unlikely) chance of a duplicate code.
    for (let i = 0; i < 5; i++) {
      const joinCode = newJoinCode();
      const taken = await tx.select({ id: schema.cohorts.id }).from(schema.cohorts).where(eq(schema.cohorts.joinCode, joinCode));
      if (taken.length) continue;
      const [c] = await tx.insert(schema.cohorts).values({ name, edition, joinCode, startsOn, endsOn }).returning({ id: schema.cohorts.id });
      await tx.insert(schema.events).values({ actorId: me.id, type: "cohort.create", payload: { cohortId: c.id, name } });
      return;
    }
    throw new Error("Could not create a unique join code.");
  });
  revalidatePath("/instructor");
  redirect("/instructor");
}

export async function setCohortOpen(form: FormData) {
  const me = await requireInstructor();
  const id = String(form.get("id"));
  const open = form.get("open") === "true";
  await asUser(me, async (tx) => {
    await tx.update(schema.cohorts).set({ open }).where(eq(schema.cohorts.id, id));
    await tx.insert(schema.events).values({ actorId: me.id, type: open ? "cohort.open" : "cohort.close", payload: { cohortId: id } });
  });
  revalidatePath("/instructor");
}

export async function newCohortCode(form: FormData) {
  const me = await requireInstructor();
  const id = String(form.get("id"));
  await asUser(me, async (tx) => {
    await tx.update(schema.cohorts).set({ joinCode: newJoinCode() }).where(eq(schema.cohorts.id, id));
    await tx.insert(schema.events).values({ actorId: me.id, type: "cohort.new_code", payload: { cohortId: id } });
  });
  revalidatePath("/instructor");
}

export async function removeEnrollment(form: FormData) {
  const me = await requireInstructor();
  const userId = String(form.get("userId"));
  const cohortId = String(form.get("cohortId"));
  await asUser(me, async (tx) => {
    await tx.delete(schema.enrollments).where(and(eq(schema.enrollments.userId, userId), eq(schema.enrollments.cohortId, cohortId)));
    await tx.insert(schema.events).values({ actorId: me.id, type: "cohort.remove_student", payload: { cohortId, userId } });
  });
  revalidatePath("/instructor");
}
