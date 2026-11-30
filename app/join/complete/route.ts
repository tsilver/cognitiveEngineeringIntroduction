// Where the join email link lands: enroll the signed-in user in the cohort from the join cookie.
import { NextResponse, type NextRequest } from "next/server";
import { JOIN_COOKIE, getCurrentUser, joinCohort } from "@/lib/accounts";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const to = (path: string) => NextResponse.redirect(new URL(path, req.url));
  const user = await getCurrentUser();
  if (!user) return to("/signin?next=/join/complete");
  const code = req.cookies.get(JOIN_COOKIE)?.value;
  if (!code) return to("/me");
  const cohort = await joinCohort(user, code);
  const res = to(cohort ? "/me?joined=1" : "/join?error=BadCode");
  res.cookies.delete(JOIN_COOKIE);
  return res;
}
