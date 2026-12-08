import { NextRequest } from "next/server";
import { db } from "@/lib/server/db";
import { cleanText, fail, json, requireUser, slideRef } from "@/lib/server/http";
import { getInteractions } from "@/lib/interactions";

export const dynamic = "force-dynamic";

type Row = {
  id: number; item: number; body: string; updated_at: string; name: string; user_id: number;
  dialogue_id: number | null; status: string | null;
  turns: { role: "student" | "tutor"; body: string; at: string }[] | null;
};

// Students get their own answers with their tutor dialogue; the instructor gets everyone's.
export async function GET(req: NextRequest) {
  const user = await requireUser();
  if (user instanceof Response) return user;
  const p = req.nextUrl.searchParams;
  const ref = slideRef({ week: p.get("week"), v: p.get("v"), slide: p.get("slide") });
  if (!ref) return fail(400, "Unknown slide.");
  const all = user.role === "instructor";
  const sql = db();
  const rows = await sql<Row[]>`
    select r.id::int, r.item, r.body, r.updated_at, u.name, u.id::int as user_id,
           d.id::int as dialogue_id, d.status,
           (select json_agg(json_build_object('role', t.role, 'body', t.body, 'at', t.created_at) order by t.id)
              from dialogue_turns t where t.dialogue_id = d.id) as turns
    from slide_responses r
    join users u on u.id = r.user_id
    left join dialogues d on d.response_id = r.id
    where r.week = ${ref.week} and r.deck_version = ${ref.deckVersion} and r.slide = ${ref.slide}
      ${all ? sql`` : sql`and r.user_id = ${user.id}`}
    order by r.item, r.updated_at`;
  return json({
    role: user.role,
    responses: rows.map((r) => ({
      id: r.id, item: r.item, body: r.body, updatedAt: r.updated_at,
      author: all ? r.name || "(no name)" : undefined,
      authorKey: all ? r.user_id : undefined,
      dialogue: r.dialogue_id ? { status: r.status, turns: (r.turns ?? []).slice(1) } : null,
    })),
  });
}

export async function POST(req: NextRequest) {
  const user = await requireUser();
  if (user instanceof Response) return user;
  const b = await req.json().catch(() => ({}));
  const ref = slideRef(b);
  if (!ref) return fail(400, "Unknown slide.");
  const cfg = getInteractions(ref.week);
  const slideCfg = cfg && cfg.deckVersion === ref.deckVersion ? cfg.slides[String(ref.slide)] : undefined;
  const item = Number(b.item);
  if (!slideCfg || !Number.isInteger(item) || item < 0 || item >= slideCfg.items.length) {
    return fail(400, "This slide does not take answers.");
  }
  const body = cleanText(b.body);
  if (!body) return fail(400, "Write an answer first (up to 4,000 characters).");
  const sql = db();
  const [r] = await sql<{ id: number }[]>`
    insert into slide_responses (user_id, week, deck_version, slide, item, body)
    values (${user.id}, ${ref.week}, ${ref.deckVersion}, ${ref.slide}, ${item}, ${body})
    on conflict (user_id, week, deck_version, slide, item)
    do update set body = excluded.body, updated_at = now()
    returning id::int`;
  return json({ id: r.id });
}
