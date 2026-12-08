"use client";
import { useCallback, useEffect, useState } from "react";
import type { SlideInteraction } from "@/lib/interactions";
import { SlidePanel } from "@/components/interact/SlidePanel";

type Props = {
  slides: React.ReactNode[]; notes: (string | undefined)[]; labels: string[];
  /** Week and deck version, for answers and notes. */
  week?: number; deckVersion?: string;
  /** Slides that collect answers, keyed by 1-based slide number. */
  interactions?: Record<string, SlideInteraction>;
};
type Mode = "one" | "grid" | "presenter" | "audience";

export function DeckViewer({ slides, notes, labels, week, deckVersion, interactions }: Props) {
  const total = slides.length;
  const [i, setI] = useState(0);
  const [mode, setMode] = useState<Mode>("one");
  const [showNotes, setShowNotes] = useState(false);
  const [wall, setWall] = useState(false);
  const key = week && deckVersion ? { week, v: deckVersion, slide: i + 1 } : null;
  const cfg = interactions?.[String(i + 1)];

  // Deep link: #slide-3
  useEffect(() => {
    const read = () => {
      const m = /^#slide-(\d+)$/.exec(window.location.hash);
      if (m) setI(Math.min(total - 1, Math.max(0, Number(m[1]) - 1)));
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [total]);
  useEffect(() => {
    if (mode !== "grid") history.replaceState(null, "", `#slide-${i + 1}`);
  }, [i, mode]);

  const go = useCallback((d: number) => setI((x) => Math.min(total - 1, Math.max(0, x + d))), [total]);

  useEffect(() => {
    if (mode === "grid") return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); go(1); }
      else if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go(-1); }
      else if (e.key === "Home") setI(0);
      else if (e.key === "End") setI(total - 1);
      else if (e.key === "Escape" && (mode === "presenter" || mode === "audience")) exitPresent();
      else if (e.key.toLowerCase() === "n" && mode === "one") setShowNotes((v) => !v);
      else if (e.key.toLowerCase() === "r" && mode === "audience") setWall((v) => !v);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function present(m: "presenter" | "audience") {
    setMode(m);
    document.documentElement.requestFullscreen?.().catch(() => {});
  }
  function exitPresent() {
    setMode("one");
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }
  useEffect(() => {
    const onFs = () => { if (!document.fullscreenElement) setMode((m) => (m === "presenter" || m === "audience" ? "one" : m)); };
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const nav = (
    <div className="deck-bar" role="group" aria-label="Slide controls">
      <button className="button" onClick={() => go(-1)} disabled={i === 0}>← Previous</button>
      <span className="count" aria-live="polite">Slide {i + 1} of {total}</span>
      <button className="button" onClick={() => go(1)} disabled={i === total - 1}>Next →</button>
    </div>
  );

  if (mode === "presenter" || mode === "audience") {
    return (
      <div className={`presenter ${mode}`} role="dialog" aria-label="Presenting slides">
        <div className="stage">
          {mode === "audience" && wall && key && cfg ? <SlidePanel k={key} cfg={cfg} where="audience" /> : slides[i]}
          {nav}
          <div className="deck-bar">
            <button className="button" onClick={exitPresent}>Exit (Esc)</button>
            <button className="button" onClick={() => setMode(mode === "presenter" ? "audience" : "presenter")}>
              {mode === "presenter" ? "Hide notes" : "Show notes"}
            </button>
            {mode === "audience" && cfg && (
              <button className="button" onClick={() => setWall((v) => !v)} aria-pressed={wall}>
                {wall ? "Show slide" : "Show answers"} (R)
              </button>
            )}
          </div>
        </div>
        {mode === "presenter" && (
          <aside className="side" aria-label="Speaker notes">
            <h2>Notes · slide {i + 1}</h2>
            <p>{notes[i] ?? "No notes for this slide."}</p>
            {i < total - 1 && <p className="small" style={{ color: "#9aabb9" }}>Next: {labels[i + 1]}</p>}
            {key && <SlidePanel k={key} cfg={cfg} where="presenter" />}
          </aside>
        )}
      </div>
    );
  }

  return (
    <div className="deck">
      <div className="deck-bar no-print">
        <button className="button primary" onClick={() => present("presenter")}>Present with notes</button>
        <button className="button" onClick={() => present("audience")}>Present full screen</button>
        <button className="button" onClick={() => setMode(mode === "grid" ? "one" : "grid")} aria-pressed={mode === "grid"}>
          {mode === "grid" ? "One at a time" : "All slides"}
        </button>
        {mode === "one" && (
          <button className="button" onClick={() => setShowNotes((v) => !v)} aria-pressed={showNotes}>
            {showNotes ? "Hide notes" : "Show notes"} (N)
          </button>
        )}
      </div>

      {mode === "grid" ? (
        <div className="deck-grid">
          {slides.map((s, k) => (
            <figure key={k}>
              {s}
              <figcaption>{k + 1}. {labels[k]}</figcaption>
              {notes[k] && <details><summary>Speaker notes</summary><p>{notes[k]}</p></details>}
            </figure>
          ))}
        </div>
      ) : (
        <>
          <div aria-roledescription="slide" aria-label={`${i + 1} of ${total}: ${labels[i]}`}>
            {slides.map((s, k) => <div key={k} hidden={k !== i}>{s}</div>)}
          </div>
          {nav}
          <p className="small muted no-print">Keys: ← → to move, N for notes. Slide links: add #slide-N to the address.</p>
          {showNotes && (
            <section className="deck-notes card" aria-label="Speaker notes">
              <h3>Speaker notes</h3>
              <p>{notes[i] ?? "No notes for this slide."}</p>
            </section>
          )}
          {key && <SlidePanel key={i} k={key} cfg={cfg} where="page" />}
        </>
      )}
    </div>
  );
}
