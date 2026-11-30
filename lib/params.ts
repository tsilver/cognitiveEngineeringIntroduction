import { notFound } from "next/navigation";
import { getWeekSummary, publishedWeeks } from "@/lib/content";

export const weekParams = () => publishedWeeks().map((w) => ({ n: String(w.week) }));

export async function resolveWeek(params: Promise<{ n: string }>) {
  const { n } = await params;
  const num = Number(n);
  const w = Number.isInteger(num) ? getWeekSummary(num) : undefined;
  if (!w || w.status === "planned") notFound();
  return w;
}
