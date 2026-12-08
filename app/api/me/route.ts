import { currentUser } from "@/lib/server/auth";
import { hasDb } from "@/lib/server/db";
import { json } from "@/lib/server/http";

export const dynamic = "force-dynamic";
export async function GET() {
  if (!hasDb()) return json({ enabled: false, user: null });
  const user = await currentUser().catch(() => null);
  return json({ enabled: true, user: user && { name: user.name, email: user.email, role: user.role } });
}
