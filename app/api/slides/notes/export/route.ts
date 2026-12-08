import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/server/db";
import { fail, requireUser } from "@/lib/server/http";
import { getSlides, publishedWeeks } from "@/lib/content";

export const dynamic = "force-dynamic";

// Instructor: every note for a week as Markdown, Teacher notes first, without student names.
// This is the brief for the next deck/lesson version (CLAUDE.md: a content change is a new version).
export async function GET(req: NextRequest) {
  const user = await requireUser();
  if (user instanceof Response) return user;
  if (user.role !== "instructor") return fail(403, "Only the instructor can do that.");
  const week = Number(req.nextUrl.searchParams.get("week"));
  if (!publishedWeeks().some((w) => w.week === week)) return fail(400, "Unknown week.");
  const deck = getSlides(week);
  const rows = await db()<{ slide: number; kind: string; body: string; teacher_note: boolean; role: string; created_at: Date }[]>`
    select n.slide, n.kind, n.body, n.teacher_note, u.role, n.created_at
    from slide_notes n join users u on u.id = n.user_id
    where n.week = ${week} and n.deck_version = ${deck.version}
    order by n.slide, n.teacher_note desc, n.created_at`;
  const lines = [`# Week ${week} slide notes (deck ${deck.version})`, "", `Exported ${new Date().toISOString().slice(0, 10)}. Student names are left out.`];
  let cur = 0;
  for (const r of rows) {
    if (r.slide !== cur) {
      cur = r.slide;
      const s = deck.slides[cur - 1] as Record<string, unknown>;
      lines.push("", `## Slide ${cur}: ${String(s.heading ?? s.title ?? s.type)}`, "");
    }
    const who = r.role === "instructor" ? "instructor" : "student";
    lines.push(`- ${r.teacher_note ? "**Teacher note** · " : ""}${r.kind} · ${who}: ${r.body.replace(/\n+/g, " ")}`);
  }
  if (!rows.length) lines.push("No notes yet.");
  return new NextResponse(lines.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `attachment; filename="week-${String(week).padStart(2, "0")}-slide-notes.md"`,
    },
  });
}
