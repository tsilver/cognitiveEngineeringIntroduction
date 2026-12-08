import "server-only";
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { db } from "./db";

export type User = { id: number; email: string; name: string; role: "student" | "instructor" };

const COOKIE = "ce_session";
const SESSION_DAYS = 120; // one term
const LINK_MINUTES = 20;

function secret(): string {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error("AUTH_SECRET is not set (32+ characters)");
  return s;
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function instructorEmails(): string[] {
  return (process.env.INSTRUCTOR_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function normalizeEmail(e: unknown): string | null {
  if (typeof e !== "string") return null;
  const v = e.trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && v.length <= 200 ? v : null;
}

/** Constant-time comparison of the class join code. */
export function joinCodeOk(code: unknown): boolean {
  const expected = process.env.CLASS_JOIN_CODE;
  if (!expected || typeof code !== "string") return false;
  const a = Buffer.from(code.trim().toUpperCase());
  const b = Buffer.from(expected.trim().toUpperCase());
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function hashToken(t: string): string {
  return crypto.createHash("sha256").update(t).digest("hex");
}

export async function createLoginToken(email: string, name: string): Promise<string> {
  const token = crypto.randomBytes(32).toString("base64url");
  await db()`insert into login_tokens (token_hash, email, name, expires_at)
             values (${hashToken(token)}, ${email}, ${name}, now() + ${`${LINK_MINUTES} minutes`}::interval)`;
  return token;
}

/** Uses a sign-in token once and returns the user, creating the account on first sign-in. */
export async function redeemLoginToken(token: string): Promise<User | null> {
  const sql = db();
  const rows = await sql<{ email: string; name: string }[]>`
    update login_tokens set used_at = now()
    where token_hash = ${hashToken(token)} and used_at is null and expires_at > now()
    returning email, name`;
  if (!rows.length) return null;
  const { email, name } = rows[0];
  const role = instructorEmails().includes(email) ? "instructor" : "student";
  const [u] = await sql<User[]>`
    insert into users (email, name, role, last_seen_at) values (${email}, ${name}, ${role}, now())
    on conflict (email) do update set
      role = excluded.role,
      name = case when excluded.name <> '' then excluded.name else users.name end,
      last_seen_at = now()
    returning id::int, email, name, role`;
  return u;
}

export async function startSession(userId: number) {
  const exp = Date.now() + SESSION_DAYS * 864e5;
  const payload = Buffer.from(JSON.stringify({ u: userId, exp })).toString("base64url");
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 86400,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function currentUser(): Promise<User | null> {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return null;
  const [payload, sig] = raw.split(".");
  if (!payload || !sig) return null;
  const expected = sign(payload);
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  let data: { u: number; exp: number };
  try {
    data = JSON.parse(Buffer.from(payload, "base64url").toString());
  } catch {
    return null;
  }
  if (!data.u || data.exp < Date.now()) return null;
  const rows = await db()<User[]>`select id::int, email, name, role from users where id = ${data.u}`;
  return rows[0] ?? null;
}

export async function sendSignInEmail(to: string, link: string): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`[dev] sign-in link for ${to}: ${link}`);
      return;
    }
    throw new Error("RESEND_API_KEY and EMAIL_FROM must be set to send sign-in links");
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      subject: "Your Cognitive Engineering sign-in link",
      text: `Use this link to sign in. It works once and expires in ${LINK_MINUTES} minutes.\n\n${link}\n\nIf you did not ask for it, ignore this email.`,
    }),
  });
  if (!res.ok) throw new Error(`Resend returned ${res.status}`);
}
