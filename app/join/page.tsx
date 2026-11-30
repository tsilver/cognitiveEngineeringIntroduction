import type { Metadata } from "next";
import Link from "next/link";
import { requestJoin } from "@/app/actions";
import { getCurrentUser } from "@/lib/accounts";

export const metadata: Metadata = { title: "Join a class" };
export const dynamic = "force-dynamic";

const ERRORS: Record<string, string> = {
  BadCode: "That class code isn't valid or the class is closed. Check the code with your instructor.",
  BadEmail: "Please enter a valid email address.",
};

export default async function Join({ searchParams }: { searchParams: Promise<{ error?: string; code?: string }> }) {
  const { error, code } = await searchParams;
  const user = await getCurrentUser();
  return (
    <div className="prose">
      <h1 className="page-title">Join a class</h1>
      <p>Your instructor gives you a class code. Enter it {user ? "below" : "with your email address"}; we&apos;ll {user ? "add you to the class" : "email you a link to finish joining"}.</p>
      {error && <p className="notice" role="alert"><strong>Couldn&apos;t join.</strong> {ERRORS[error] ?? "Please try again."}</p>}
      <form action={requestJoin} className="form">
        <label htmlFor="code">Class code</label>
        <input id="code" name="code" required defaultValue={code} autoComplete="off" spellCheck={false} placeholder="ABCD-EFGH" className="search" style={{ textTransform: "uppercase", maxWidth: "12rem" }} />
        {!user && (
          <>
            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" required className="search" />
          </>
        )}
        <button className="button primary" type="submit">{user ? "Join the class" : "Email me a link to join"}</button>
      </form>
      <h2>What we keep</h2>
      <p className="small">Your email address (to sign you in), an optional display name, and the classes you join. Feedback you leave later is shown to classmates without your name unless you choose otherwise. Nothing here is graded. <Link href="/me">More on your account page</Link>.</p>
    </div>
  );
}
