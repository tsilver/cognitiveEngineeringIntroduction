"use client";
import { useState } from "react";
import type { SlideInteraction } from "@/lib/interactions";
import { api, qs, usePoll, type Response, type SlideKey } from "./api";

/** A student's answer boxes for one slide, each followed by its Socratic dialogue. */
export function SlideRespond({ k, cfg }: { k: SlideKey; cfg: SlideInteraction }) {
  const { data, error, refresh } = usePoll<{ responses: Response[] }>(`/api/slides/responses?${qs(k)}`, 0);
  return (
    <section className="respond card" aria-label="Your answers">
      <h3>Your turn</h3>
      {cfg.intro && <p className="small">{cfg.intro}</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {cfg.items.map((prompt, item) => (
        <Item key={item} k={k} item={item} prompt={prompt} socratic={cfg.mode === "socratic"}
          resp={data?.responses.find((r) => r.item === item)} loaded={!!data} onChange={refresh} />
      ))}
      <p className="small muted">Only your instructor sees your name with your answers. Tutor replies come from Claude, an AI model; the conversation is saved for your instructor.</p>
    </section>
  );
}

function Item({ k, item, prompt, socratic, resp, loaded, onChange }: {
  k: SlideKey; item: number; prompt: string; socratic: boolean; resp?: Response; loaded: boolean; onChange: () => void;
}) {
  const [draft, setDraft] = useState("");
  const [editing, setEditing] = useState(false);
  const [reply, setReply] = useState("");
  const [busy, setBusy] = useState<null | "save" | "tutor">(null);
  const [error, setError] = useState<string | null>(null);
  const id = `w${k.week}s${k.slide}i${item}`;

  async function run(kind: "save" | "tutor", fn: () => Promise<unknown>) {
    setBusy(kind); setError(null);
    try { await fn(); onChange(); } catch (e) { setError((e as Error).message); } finally { setBusy(null); }
  }

  const save = () => run("save", async () => {
    const r = await api<{ id: number }>("/api/slides/responses", { method: "POST", body: JSON.stringify({ ...k, item, body: draft }) });
    setEditing(false);
    if (socratic && !resp?.dialogue) {
      onChange();
      setBusy("tutor");
      await api("/api/slides/dialogue", { method: "POST", body: JSON.stringify({ responseId: r.id }) });
    }
  });
  const send = () => run("tutor", async () => {
    await api("/api/slides/dialogue", { method: "POST", body: JSON.stringify({ responseId: resp!.id, message: reply }) });
    setReply("");
  });
  const retry = () => run("tutor", () => api("/api/slides/dialogue", { method: "POST", body: JSON.stringify({ responseId: resp!.id }) }));

  const turns = resp?.dialogue?.turns ?? [];
  const last = turns.at(-1);
  const open = resp?.dialogue?.status === "open";

  return (
    <div className="respond-item">
      <label htmlFor={id} className="prompt">{prompt}</label>
      {loaded && (!resp || editing) ? (
        <>
          <textarea id={id} rows={4} value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={4000} />
          <div className="row">
            <button className="button primary" disabled={!draft.trim() || !!busy} onClick={save}>
              {busy === "save" ? "Saving…" : resp ? "Save changes" : "Submit answer"}
            </button>
            {editing && <button className="button" onClick={() => setEditing(false)}>Cancel</button>}
          </div>
        </>
      ) : resp ? (
        <div className="thread" aria-live="polite">
          <div className="turn student"><span className="who">You</span> {resp.body}
            {!resp.dialogue && <button className="linklike" onClick={() => { setDraft(resp.body); setEditing(true); }}>Edit</button>}
          </div>
          {turns.map((t, j) => (
            <div key={j} className={`turn ${t.role}`}><span className="who">{t.role === "tutor" ? "Tutor" : "You"}</span> {t.body}</div>
          ))}
          {busy === "tutor" && <div className="turn tutor pending"><span className="who">Tutor</span> thinking…</div>}
          {socratic && !busy && (!resp.dialogue || (open && last?.role === "student")) && (
            <button className="button" onClick={retry}>{resp.dialogue ? "Ask the tutor again" : "Start the conversation"}</button>
          )}
          {open && last?.role === "tutor" && !busy && (
            <div className="reply">
              <label className="sr-only" htmlFor={`${id}r`}>Your reply</label>
              <textarea id={`${id}r`} rows={3} value={reply} onChange={(e) => setReply(e.target.value)} maxLength={2000} placeholder="Your reply" />
              <button className="button primary" disabled={!reply.trim()} onClick={send}>Reply</button>
            </div>
          )}
          {resp.dialogue?.status === "closed" && <p className="small muted">Conversation complete. Thanks for thinking it through.</p>}
        </div>
      ) : null}
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  );
}
