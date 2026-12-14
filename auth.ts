// Sign-in for students and instructors: email magic links (Auth.js + Resend), sessions in the
// course schema. Who may receive a link: existing users, instructors (INSTRUCTOR_EMAILS), and
// anyone holding a valid, open join code (set by /join).
import NextAuth, { type NextAuthConfig } from "next-auth";
import Resend from "next-auth/providers/resend";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { cookies } from "next/headers";
import { and, eq, gt } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { JOIN_COOKIE, findOpenCohort, isInstructorEmail, logEvent } from "@/lib/accounts";

const LINK_MINUTES = 15;

function config(): NextAuthConfig {
  const devNoEmail = !process.env.RESEND_API_KEY && process.env.NODE_ENV !== "production";
  return {
    adapter: DrizzleAdapter(db(), {
      usersTable: schema.users,
      accountsTable: schema.accounts,
      sessionsTable: schema.sessions,
      verificationTokensTable: schema.verificationTokens,
    }),
    session: { strategy: "database", maxAge: 30 * 24 * 60 * 60 },
    pages: { signIn: "/signin", verifyRequest: "/signin/check-email", error: "/signin" },
    providers: [
      Resend({
        apiKey: process.env.RESEND_API_KEY,
        from: process.env.EMAIL_FROM,
        maxAge: LINK_MINUTES * 60,
        // Local development without an email key: print the link instead of sending it.
        ...(devNoEmail ? { sendVerificationRequest: async ({ identifier, url }) => { console.log(`\n[dev] Sign-in link for ${identifier}:\n${url}\n`); } } : {}),
      }),
    ],
    callbacks: {
      async signIn({ user, email }) {
        if (!email?.verificationRequest) return true; // clicking the link: Auth.js has already checked it
        const address = (user.email ?? "").trim().toLowerCase();
        if (!address) return false;

        // One link per address per minute.
        const recent = await db().select({ e: schema.verificationTokens.expires }).from(schema.verificationTokens)
          .where(and(eq(schema.verificationTokens.identifier, address),
            gt(schema.verificationTokens.expires, new Date(Date.now() + (LINK_MINUTES - 1) * 60_000)))).limit(1);
        if (recent.length) return "/signin?error=TooSoon";

        if (isInstructorEmail(address)) return true;
        const existing = await db().select({ id: schema.users.id }).from(schema.users).where(eq(schema.users.email, address)).limit(1);
        if (existing.length) return true;
        const code = (await cookies()).get(JOIN_COOKIE)?.value;
        if (code && (await findOpenCohort(code))) return true;
        return "/signin?error=NotEnrolled";
      },
      async session({ session, user }) {
        const u = user as typeof user & { role?: string; displayName?: string | null };
        session.user.id = user.id;
        (session.user as { role?: string }).role = u.role ?? "student";
        (session.user as { displayName?: string | null }).displayName = u.displayName ?? null;
        return session;
      },
    },
    events: {
      async signIn({ user }) {
        if (!user.id || !user.email) return;
        // Instructor role comes only from the INSTRUCTOR_EMAILS setting.
        const want = isInstructorEmail(user.email) ? "instructor" : "student";
        const [row] = await db().select({ role: schema.users.role }).from(schema.users).where(eq(schema.users.id, user.id));
        if (row && row.role !== want) {
          await db().update(schema.users).set({ role: want }).where(eq(schema.users.id, user.id));
          await logEvent({ id: user.id, role: want }, "role.set", { role: want });
        }
        await logEvent({ id: user.id, role: want }, "auth.sign_in", {});
      },
    },
    trustHost: true,
  };
}

export const { handlers, auth, signIn, signOut } = NextAuth(config);
