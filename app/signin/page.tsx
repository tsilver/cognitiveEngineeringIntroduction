import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { requestSignIn } from "@/app/actions";
import { getCurrentUser } from "@/lib/accounts";

export const metadata: Metadata = { title: "Sign in" };
export const dynamic = "force-dynamic";

const ERRORS: Record<string, string> = {
  NotEnrolled: "That email address isn't registered for the course yet. If you have a class code, use Join a class.",
  TooSoon: "A sign-in link was sent to that address less than a minute ago. Check your inbox, including spam.",
  BadEmail: "Please enter a valid email address.",
  Verification: "That sign-in link has expired or was already used. Ask for a new one below.",
};

export default async function SignIn({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const { error, next } = await searchParams;
  if (await getCurrentUser()) redirect(next && next.startsWith("/") ? next : "/me");
  const message = error ? ERRORS[error] ?? "Sign-in didn't work. Please try again." : null;
  return (
    <div className="prose">
      <h1 className="page-title">Sign in</h1>
      <p>Enter your email address and we&apos;ll send you a sign-in link. There is no password.</p>
      {message && <p className="notice" role="alert"><strong>Couldn&apos;t send a link.</strong> {message}</p>}
      <form action={requestSignIn} className="form">
        <input type="hidden" name="next" value={next ?? "/me"} />
        <label htmlFor="email">Email address</label>
        <input id="email" name="email" type="email" autoComplete="email" required className="search" />
        <button className="button primary" type="submit">Email me a sign-in link</button>
      </form>
      <p className="small muted">New to the course? <Link href="/join">Join a class with your class code</Link>.</p>
    </div>
  );
}
