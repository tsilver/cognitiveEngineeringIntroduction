"use client";
import type { SlideInteraction } from "@/lib/interactions";
import { useMe, type SlideKey } from "./api";
import { SignIn } from "./SignIn";
import { SlideRespond } from "./SlideRespond";
import { LiveResponses } from "./LiveResponses";
import { SlideNotes } from "./SlideNotes";

/** Everything under a slide: answer boxes or live answers, and notes. Hidden until sign-in is set up. */
export function SlidePanel({ k, cfg, where }: { k: SlideKey; cfg?: SlideInteraction; where: "page" | "presenter" | "audience" }) {
  const me = useMe();
  if (!me?.enabled) return null;
  const user = me.user;
  const instructor = user?.role === "instructor";

  if (where === "audience") {
    return instructor && cfg ? <LiveResponses k={k} cfg={cfg} anonymous dark /> : null;
  }
  if (where === "presenter") {
    if (!instructor) return <p className="small" style={{ color: "#9aabb9" }}>Sign in as the instructor to see answers and Teacher notes here.</p>;
    return (
      <>
        {cfg && <LiveResponses k={k} cfg={cfg} dark />}
        <SlideNotes k={k} instructor dark teacherOnly />
      </>
    );
  }
  if (!user) {
    return (
      <section className="card respond no-print">
        <h3>{cfg ? "Answer this slide" : "Notes on this slide"}</h3>
        <SignIn />
      </section>
    );
  }
  return (
    <div className="slide-panel no-print">
      {cfg && (instructor ? <section className="card"><LiveResponses k={k} cfg={cfg} /></section> : <SlideRespond k={k} cfg={cfg} />)}
      <SlideNotes k={k} instructor={instructor} />
    </div>
  );
}
