"use client";
import Link from "next/link";
import { useMe, loadMe } from "./api";

/** Header link: "Sign in", or the signed-in name with "Sign out". Hidden until sign-in is set up. */
export function Account() {
  const me = useMe();
  if (!me?.enabled) return null;
  if (!me.user) return <Link className="account" href="/signin">Sign in</Link>;
  async function signOut() {
    await fetch("/api/auth/signout", { method: "POST" });
    await loadMe(true);
    window.location.reload();
  }
  return (
    <span className="account small">
      {me.user.name || me.user.email}{me.user.role === "instructor" ? " (instructor)" : ""} ·{" "}
      <button className="linklike" onClick={signOut}>Sign out</button>
    </span>
  );
}
