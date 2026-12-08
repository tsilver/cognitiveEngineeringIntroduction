"use client";
import { useState } from "react";
import { api, qs, usePoll, type Note, type SlideKey } from "./api";

/**
 * Notes on one slide, about its content or its delivery. Students see their own notes.
 * The instructor sees everyone's and can promote any note to a Teacher note.
 * `teacherOnly` shows just the Teacher notes (presenter view).
 */
export function SlideNotes({ k, instructor, dark, teacherOnly }: { k: SlideKey; instructor: boolean; dark?: boolean; teacherOnly?: boolean }) {
  const { data, error, refresh } = usePoll<{ notes: Note[] }>(`/api/slides/notes?${qs(k)}`, instructor ? 8000 : 0);
  const [body, setBody] = useState("");
  const [kind, setKind] = useState<"content" | "delivery">("content");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const id = `note-w${k.week}s${k.slide}${teacherOnly ? "p" : ""}`;

  async function act(fn: () => Promise<unknown>) {
    setBusy(true); setErr(null);
    try { await fn(); refresh(); } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  }
  const add = () => act(async () => {
    await api("/api/slides/notes", { method: "POST", body: JSON.stringify({ ...k, kind, body }) });
    setBody("");
  });
  const promote = (n: Note) => act(() => api("/api/slides/notes", { method: "PATCH", body: JSON.stringify({ id: n.id, teacherNote: !n.teacherNote }) }));
  const remove = (n: Note) => act(() => api(`/api/slides/notes?id=${n.id}`, { method: "DELETE" }));

  const notes = (data?.notes ?? []).filter((n) => !teacherOnly || n.teacherNote);
  return (
    <section className={`notes ${dark ? "dark" : "card"}`} aria-label={teacherOnly ? "Teacher notes" : "Notes on this slide"}>
      <h3>{teacherOnly ? "Teacher notes" : instructor ? "Notes on this slide" : "Your notes on this slide"}</h3>
      {!teacherOnly && (
        <p className="small muted">
          {instructor
            ? "Your notes become Teacher notes. Promote a student's note to make it one."
            : "Note anything about the content or how it was presented. Your instructor reads these to improve the course."}
        </p>
      )}
      {error && <p className="error">{error}</p>}
      <ul className="note-list">
        {notes.map((n) => (
          <li key={n.id} className={n.teacherNote ? "teacher" : ""}>
            <span className="chip">{n.kind}</span>{n.teacherNote && !teacherOnly && <span className="chip accent">Teacher note</span>}{" "}
            {instructor && n.author && <strong>{n.author}: </strong>}{n.body}
            {instructor && !teacherOnly && (
              <button className="linklike" disabled={busy} onClick={() => promote(n)}>{n.teacherNote ? "Unmark" : "Make Teacher note"}</button>
            )}
            {n.mine && !teacherOnly && <button className="linklike" disabled={busy} onClick={() => remove(n)}>Delete</button>}
          </li>
        ))}
        {data && !notes.length && <li className="muted small">{teacherOnly ? "None yet." : "No notes yet."}</li>}
      </ul>
      <div className="note-form">
        <label htmlFor={id} className="sr-only">New note</label>
        <textarea id={id} rows={2} value={body} onChange={(e) => setBody(e.target.value)} maxLength={4000}
          placeholder={teacherOnly ? "Quick note while presenting" : "Add a note"} />
        <div className="row">
          <fieldset className="kind">
            <legend className="sr-only">Note is about</legend>
            <label><input type="radio" name={`${id}-kind`} checked={kind === "content"} onChange={() => setKind("content")} /> Content</label>
            <label><input type="radio" name={`${id}-kind`} checked={kind === "delivery"} onChange={() => setKind("delivery")} /> Delivery</label>
          </fieldset>
          <button className="button" disabled={!body.trim() || busy} onClick={add}>Save note</button>
        </div>
      </div>
      {err && <p className="error" role="alert">{err}</p>}
      {instructor && !teacherOnly && (
        <p className="small"><a href={`/api/slides/notes/export?week=${k.week}`}>Download all of this week&apos;s notes (Markdown)</a>, Teacher notes first, without student names, as input for the next version.</p>
      )}
    </section>
  );
}
