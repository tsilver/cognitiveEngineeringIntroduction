import { NextRequest } from "next/server";
import { db, hasDb } from "@/lib/server/db";
import { createLoginToken, instructorEmails, joinCodeOk, normalizeEmail, sendSignInEmail } from "@/lib/server/auth";
import { fail, json } from "@/lib/server/http";

export const dynamic = "force-dynamic";

// Step 1 of sign-in: email a one-time link. New students also give their name and the class code.
export async function POST(req: NextRequest) {
  if (!hasDb()) return fail(503, "Sign-in is not set up on this site yet.");
  const b = await req.json().catch(() => ({}));
  const email = normalizeEmail(b.email);
  if (!email) return fail(400, "Enter a valid email address.");
  const next = typeof b.next === "string" && b.next.startsWith("/") && !b.next.startsWith("//") ? b.next : "/";

  const sql = db();
  const [recent] = await sql<{ n: number }[]>`
    select count(*)::int as n from login_tokens where email = ${email} and created_at > now() - interval '15 minutes'`;
  if (recent.n >= 3) return fail(429, "Too many sign-in links. Check your inbox, or wait a few minutes.");

  const existing = await sql`select 1 from users where email = ${email}`;
  const isInstructor = instructorEmails().includes(email);
  let name = "";
  if (!existing.length && !isInstructor) {
    if (!b.code && !b.name) return json({ status: "need_code" });
    if (!joinCodeOk(b.code)) return fail(403, "That class code is not right. Ask your instructor for it.");
    name = typeof b.name === "string" ? b.name.trim().slice(0, 80) : "";
    if (!name) return fail(400, "Enter your name as your instructor knows you.");
  }

  const token = await createLoginToken(email, name);
  const origin = process.env.SITE_URL ?? req.nextUrl.origin;
  const link = `${origin}/api/auth/verify?t=${encodeURIComponent(token)}&next=${encodeURIComponent(next)}`;
  try {
    await sendSignInEmail(email, link);
  } catch (e) {
    console.error(e);
    return fail(502, "The sign-in email could not be sent. Please try again later.");
  }
  return json({ status: "sent" });
}
