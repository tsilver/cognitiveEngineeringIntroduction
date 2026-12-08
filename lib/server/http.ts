import "server-only";
import { NextResponse } from "next/server";
import { getSlides, publishedWeeks } from "@/lib/content";
import { currentUser, type User } from "./auth";
import { hasDb } from "./db";

export const json = (data: unknown, status = 200) => NextResponse.json(data, { status });
export const fail = (status: number, error: string) => NextResponse.json({ error }, { status });

/** The signed-in user, or a response to return instead. */
export async function requireUser(): Promise<User | NextResponse> {
  if (!hasDb()) return fail(503, "Sign-in is not set up on this site yet.");
  const u = await currentUser();
  return u ?? fail(401, "Please sign in.");
}

/** Checks that week/deck version/slide name a real slide in the current deck. */
export function slideRef(input: { week?: unknown; v?: unknown; slide?: unknown }) {
  const week = Number(input.week);
  const slide = Number(input.slide);
  if (!publishedWeeks().some((w) => w.week === week)) return null;
  const deck = getSlides(week);
  if (input.v !== deck.version) return null;
  if (!Number.isInteger(slide) || slide < 1 || slide > deck.slides.length) return null;
  return { week, deckVersion: deck.version, slide };
}

export function cleanText(v: unknown, max = 4000): string | null {
  if (typeof v !== "string") return null;
  const t = v.trim();
  return t.length >= 1 && t.length <= max ? t : null;
}
