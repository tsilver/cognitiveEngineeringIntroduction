"use client";
import { useState } from "react";
import { api } from "./api";

/** Email sign-in link. New students also give their name and the class code. */
export function SignIn({ next, compact }: { next?: string; compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [needCode, setNeedCode] = useState(false);
  const [state, setState] = useState<"idle" | "busy" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    setError(null);
    try {
      const target = next ?? window.location.pathname + window.location.hash;
      const r = await api<{ status: string }>("/api/auth/request", {
        method: "POST",
        body: JSON.stringify({ email, name: needCode ? name : undefined, code: needCode ? code : undefined, next: target }),
      });
      if (r.status === "need_code") { setNeedCode(true); setState("idle"); }
      else setState("sent");
    } catch (err) {
      setError((err as Error).message);
      setState("idle");
    }
  }

  if (state === "sent") {
    return <p className="notice" role="status">Check your email for a sign-in link. It works once and expires in 20 minutes.</p>;
  }
  return (
    <form className={`signin ${compact ? "compact" : ""}`} onSubmit={submit}>
      {!compact && <p className="small muted">Sign in with your email to answer and take notes. Your answers are seen by your instructor, never by name by classmates.</p>}
      <label>Email <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      {needCode && (
        <>
          <p className="small">First time here? Add your name and the class code from your instructor.</p>
          <label>Your name <input required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label>Class code <input required autoComplete="off" value={code} onChange={(e) => setCode(e.target.value)} /></label>
        </>
      )}
      <button className="button primary" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Email me a sign-in link"}</button>
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  );
}
