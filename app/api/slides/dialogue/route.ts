import { NextRequest } from "next/server";
import { db } from "@/lib/server/db";
import { cleanText, fail, json, requireUser } from "@/lib/server/http";
import { getInteractions } from "@/lib/interactions";
import { MAX_TUTOR_TURNS, TUTOR_MODEL, tutorPromptRef, tutorReply, type Turn } from "@/lib/server/tutor";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Starts or continues the Socratic dialogue on one of the student's own answers.
// Body: { responseId, message? }. Without a dialogue yet, the tutor opens with a question about the answer.
export async function POST(req: NextRequest) {
  const user = await requireUser();
  if (user instanceof Response) return user;
  if (!process.env.ANTHROPIC_API_KEY) return fail(503, "The tutor is not set up on this site yet.");
  const b = await req.json().catch(() => ({}));
  const sql = db();

  const [resp] = await sql<{ id: number; week: number; deck_version: string; slide: number; item: number; body: string }[]>`
    select id::int, week, deck_version, slide, item, body from slide_responses
    where id = ${Number(b.responseId) || 0} and user_id = ${user.id}`;
  if (!resp) return fail(404, "Answer not found.");
  const cfg = getInteractions(resp.week);
  const slideCfg = cfg?.deckVersion === resp.deck_version ? cfg.slides[String(resp.slide)] : undefined;
  if (slideCfg?.mode !== "socratic") return fail(400, "This slide has no tutor.");

  let [dlg] = await sql<{ id: number; status: string }[]>`
    select id::int, status from dialogues where response_id = ${resp.id}`;
  let turns: Turn[];
  if (!dlg) {
    [dlg] = await sql<{ id: number; status: string }[]>`
      insert into dialogues (user_id, response_id, week, prompt_ref, model)
      values (${user.id}, ${resp.id}, ${resp.week}, ${tutorPromptRef()}, ${TUTOR_MODEL})
      on conflict (response_id) do update set status = dialogues.status
      returning id::int, status`;
    await sql`insert into dialogue_turns (dialogue_id, role, body) values (${dlg.id}, 'student', ${resp.body})`;
    turns = [{ role: "student", body: resp.body }];
  } else {
    if (dlg.status !== "open") return fail(409, "This conversation is finished.");
    const prev = await sql<Turn[]>`select role, body from dialogue_turns where dialogue_id = ${dlg.id} order by id`;
    if (prev.at(-1)?.role === "student") {
      // The tutor failed last time: ask again without a new student turn.
      turns = prev.map((t) => ({ role: t.role, body: t.body }));
      return await answer(turns);
    }
    const message = cleanText(b.message, 2000);
    if (!message) return fail(400, "Write a reply first.");
    await sql`insert into dialogue_turns (dialogue_id, role, body) values (${dlg.id}, 'student', ${message})`;
    turns = [...prev.map((t) => ({ role: t.role, body: t.body })), { role: "student", body: message }];
    // After the tutor's last question, the student's one-sentence summary closes the dialogue.
    if (prev.filter((t) => t.role === "tutor").length >= MAX_TUTOR_TURNS) {
      await sql`update dialogues set status = 'closed' where id = ${dlg.id}`;
      return json({ status: "closed", reply: null });
    }
  }

  return await answer(turns);

  async function answer(t: Turn[]) {
    let reply: { text: string; model: string };
    try {
      reply = await tutorReply({ week: resp.week, slide: resp.slide, item: resp.item, turns: t });
    } catch (e) {
      console.error(e);
      return fail(502, "The tutor is not available right now. Your answer is saved; try again in a moment.");
    }
    await sql`insert into dialogue_turns (dialogue_id, role, body, model) values (${dlg.id}, 'tutor', ${reply.text}, ${reply.model})`;
    return json({ status: "open", reply: reply.text });
  }
}
