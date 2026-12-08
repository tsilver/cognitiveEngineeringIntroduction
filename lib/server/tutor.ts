import "server-only";
import crypto from "node:crypto";
import Anthropic from "@anthropic-ai/sdk";
import { getSlides, readText } from "@/lib/content";
import { getInteractions } from "@/lib/interactions";

export const TUTOR_MODEL = "claude-opus-5-5";
export const MAX_TUTOR_TURNS = 4;
const PROMPT_FILE = "prompts/socratic-tutor.md";

let client: Anthropic | undefined;
function anthropic() {
  if (!client) client = new Anthropic(); // reads ANTHROPIC_API_KEY on the server only
  return client;
}

export function tutorPromptRef(): string {
  const text = readText(PROMPT_FILE);
  return `content/${PROMPT_FILE}#${crypto.createHash("sha256").update(text).digest("hex").slice(0, 12)}`;
}

function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}

/** Plain-text rendering of other slides (e.g. the cases), without their speaker notes. */
function slideContext(slides: Record<string, unknown>[], nums: number[]): string {
  const parts = nums.map((n) => {
    const s = slides[n - 1];
    if (!s) return "";
    const lines = [`Slide ${n}: ${[s.label, s.title ?? s.heading].filter(Boolean).join(" · ")}`];
    if (s.context) lines.push(`Context: ${s.context}`);
    if (s.text) lines.push(String(s.text));
    for (const t of (s.turns as { who: string; text: string }[] | undefined) ?? []) lines.push(`${t.who}: ${t.text}`);
    for (const it of (s.items as unknown[] | undefined) ?? []) lines.push(`- ${typeof it === "string" ? it : JSON.stringify(it)}`);
    return lines.join("\n");
  });
  return parts.filter(Boolean).join("\n\n") || "(none)";
}

export type Turn = { role: "student" | "tutor"; body: string };

/**
 * Asks the tutor for its next turn. `turns` is the conversation so far, starting with the
 * student's original answer. Returns the reply and the model that produced it.
 */
export async function tutorReply(opts: {
  week: number; slide: number; item: number; turns: Turn[];
}): Promise<{ text: string; model: string }> {
  const deck = getSlides(opts.week);
  const s = deck.slides[opts.slide - 1] as Record<string, unknown> | undefined;
  const cfg = getInteractions(opts.week)?.slides[String(opts.slide)];
  if (!s || !cfg) throw new Error("No interaction configured for this slide");
  const tutorTurn = opts.turns.filter((t) => t.role === "tutor").length + 1;

  const body = readText(PROMPT_FILE).split(/^---$/m).slice(1).join("---").trim();
  const system = fill(body, {
    turn: tutorTurn,
    maxTurns: MAX_TUTOR_TURNS,
    week: opts.week,
    slide: opts.slide,
    slideHeading: String(s.heading ?? s.title ?? ""),
    itemPrompt: cfg.items[opts.item] ?? "",
    tutorFocus: cfg.tutorFocus ?? "(none)",
    slideNotes: String(s.notes ?? "(none)"),
    context: slideContext(deck.slides as Record<string, unknown>[], cfg.contextSlides ?? []),
  });

  // The student's words always arrive as user turns; the tutor's as assistant turns.
  const messages: Anthropic.Beta.BetaMessageParam[] = opts.turns.map((t) => ({
    role: t.role === "student" ? "user" : "assistant",
    content: t.body,
  }));

  const res = await anthropic().beta.messages.create({
    model: TUTOR_MODEL,
    max_tokens: 4000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: "low" },
    system,
    messages,
  });
  if (res.stop_reason === "refusal") {
    return { text: "I can't continue this conversation here. Please bring your question to class.", model: res.model };
  }
  const text = res.content
    .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("")
    .trim();
  return { text: text || "Say a bit more about your reasoning: what in the case makes you think so?", model: res.model };
}
