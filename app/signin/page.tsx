import type { Metadata } from "next";
import { SignIn } from "@/components/interact/SignIn";

export const metadata: Metadata = { title: "Sign in" };

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ expired?: string; next?: string }> }) {
  const sp = await searchParams;
  const next = sp.next?.startsWith("/") && !sp.next.startsWith("//") ? sp.next : "/";
  return (
    <section className="prose">
      <h1 className="page-title">Sign in</h1>
      {sp.expired && <p className="notice" role="alert">That sign-in link has expired or was already used. Ask for a new one below.</p>}
      <SignIn next={next} />
    </section>
  );
}
