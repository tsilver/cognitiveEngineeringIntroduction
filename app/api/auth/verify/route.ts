import { NextRequest, NextResponse } from "next/server";
import { redeemLoginToken, startSession } from "@/lib/server/auth";

export const dynamic = "force-dynamic";

// Step 2 of sign-in: the link in the email lands here, once.
export async function GET(req: NextRequest) {
  const t = req.nextUrl.searchParams.get("t") ?? "";
  const nextRaw = req.nextUrl.searchParams.get("next") ?? "/";
  const next = nextRaw.startsWith("/") && !nextRaw.startsWith("//") ? nextRaw : "/";
  const user = t ? await redeemLoginToken(t) : null;
  if (!user) return NextResponse.redirect(new URL("/signin?expired=1", req.nextUrl.origin));
  await startSession(user.id);
  return NextResponse.redirect(new URL(next, req.nextUrl.origin));
}
