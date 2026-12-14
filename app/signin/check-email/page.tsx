import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Check your email" };

export default function CheckEmail() {
  return (
    <div className="prose">
      <h1 className="page-title">Check your email</h1>
      <p>We sent you a sign-in link. It works once and expires in 15 minutes.</p>
      <p className="muted small">No email after a few minutes? Check your spam folder, then <Link href="/signin">ask for a new link</Link>.</p>
    </div>
  );
}
