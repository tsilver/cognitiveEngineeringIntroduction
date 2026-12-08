"use client";
import type { SlideInteraction } from "@/lib/interactions";
import { qs, usePoll, type Response, type SlideKey } from "./api";

/**
 * Instructor's live view of every answer on a slide, refreshed every few seconds.
 * `anonymous` hides names and dialogues (for the projector).
 */
export function LiveResponses({ k, cfg, anonymous, dark }: { k: SlideKey; cfg: SlideInteraction; anonymous?: boolean; dark?: boolean }) {
  const { data, error } = usePoll<{ responses: Response[]; role: string }>(`/api/slides/responses?${qs(k)}`, 4000);
  const responses = data?.responses ?? [];
  const people = new Set(responses.map((r) => r.authorKey)).size;
  return (
    <section className={`live ${dark ? "dark" : ""} ${anonymous ? "wall" : ""}`} aria-label="Student answers" aria-live="polite">
      <h2>{anonymous ? "Class answers" : `Live answers · ${people} ${people === 1 ? "student" : "students"}`}</h2>
      {error && <p className="error">{error}</p>}
      {cfg.items.map((prompt, item) => {
        const rs = responses.filter((r) => r.item === item);
        return (
          <div key={item} className="live-item">
            {cfg.items.length > 1 && <h3>{prompt}</h3>}
            {!rs.length && <p className="muted small">No answers yet.</p>}
            <ul>
              {rs.map((r) => (
                <li key={r.id}>
                  {!anonymous && <strong>{r.author}: </strong>}
                  {r.body}
                  {!anonymous && r.dialogue && r.dialogue.turns.length > 0 && (
                    <details>
                      <summary>Tutor dialogue ({r.dialogue.turns.length} turns{r.dialogue.status === "closed" ? ", done" : ""})</summary>
                      {r.dialogue.turns.map((t, j) => (
                        <p key={j} className={`turn ${t.role}`}><span className="who">{t.role === "tutor" ? "Tutor" : r.author}</span> {t.body}</p>
                      ))}
                    </details>
                  )}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
