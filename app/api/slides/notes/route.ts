import { NextRequest } from "next/server";
import { db } from "@/lib/server/db";
import { cleanText, fail, json, requireUser, slideRef } from "@/lib/server/http";

export const dynamic = "force-dynamic";

type Row = { id: number; kind: string; body: string; teacher_note: boolean; created_at: string; name: string; role: string; mine: boolean };

// Notes on a slide. Students see their own; the instructor sees everyone's, with names.
export async function GET(req: NextRequest) {
  const user = await requireUser();
  if (user instanceof Response) return user;
  const p = req.nextUrl.searchParams;
  const ref = slideRef({ week: p.get("week"), v: p.get("v"), slide: p.get("slide") });
  if (!ref) return fail(400, "Unknown slide.");
  const all = user.role === "instructor";
  const sql = db();
  const rows = await sql<Row[]>`
    select n.id::int, n.kind, n.body, n.teacher_note, n.created_at, u.name, u.role, (n.user_id = ${user.id}) as mine
    from slide_notes n join users u on u.id = n.user_id
    where n.week = ${ref.week} and n.deck_version = ${ref.deckVersion} and n.slide = ${ref.slide}
      ${all ? sql`` : sql`and n.user_id = ${user.id}`}
    order by n.teacher_note desc, n.created_at`;
  return json({
    role: user.role,
    notes: rows.map((n) => ({
      id: n.id, kind: n.kind, body: n.body, teacherNote: n.teacher_note, createdAt: n.created_at, mine: n.mine,
      author: all ? (n.role === "instructor" ? "Instructor" : n.name || "(no name)") : undefined,
    })),
  });
}

export async function POST(req: NextRequest) {
  const user = await requireUser();
  if (user instanceof Response) return user;
  const b = await req.json().catch(() => ({}));
  const ref = slideRef(b);
  if (!ref) return fail(400, "Unknown slide.");
  const kind = b.kind === "delivery" ? "delivery" : b.kind === "content" ? "content" : null;
  if (!kind) return fail(400, "Choose content or delivery.");
  const body = cleanText(b.body);
  if (!body) return fail(400, "Write a note first (up to 4,000 characters).");
  // The instructor's own notes are Teacher notes from the start.
  const teacher = user.role === "instructor";
  const [n] = await db()<{ id: number }[]>`
    insert into slide_notes (user_id, week, deck_version, slide, kind, body, teacher_note, promoted_by)
    values (${user.id}, ${ref.week}, ${ref.deckVersion}, ${ref.slide}, ${kind}, ${body}, ${teacher}, ${teacher ? user.id : null})
    returning id::int`;
  return json({ id: n.id });
}

// Instructor: promote a note to a Teacher note, or take it back.
export async function PATCH(req: NextRequest) {
  const user = await requireUser();
  if (user instanceof Response) return user;
  if (user.role !== "instructor") return fail(403, "Only the instructor can do that.");
  const b = await req.json().catch(() => ({}));
  const on = Boolean(b.teacherNote);
  const rows = await db()`
    update slide_notes set teacher_note = ${on}, promoted_by = ${on ? user.id : null}
    where id = ${Number(b.id) || 0} returning id`;
  return rows.length ? json({ ok: true }) : fail(404, "Note not found.");
}

// Authors can delete their own notes.
export async function DELETE(req: NextRequest) {
  const user = await requireUser();
  if (user instanceof Response) return user;
  const id = Number(req.nextUrl.searchParams.get("id")) || 0;
  const rows = await db()`delete from slide_notes where id = ${id} and user_id = ${user.id} returning id`;
  return rows.length ? json({ ok: true }) : fail(404, "Note not found.");
}
