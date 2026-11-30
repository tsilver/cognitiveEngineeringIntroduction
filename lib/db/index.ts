import "server-only";
import postgres from "postgres";
import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import { sql } from "drizzle-orm";
import * as schema from "./schema";

type DB = PostgresJsDatabase<typeof schema>;
const g = globalThis as unknown as { __cogengDb?: DB };

/** The app's database connection (the restricted app role, via Supabase's transaction pooler). */
export function db(): DB {
  if (!g.__cogengDb) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set (see docs/SECRETS.md).");
    // prepare:false is required by Supabase's transaction pooler.
    const client = postgres(url, { prepare: false, max: 5, idle_timeout: 20 });
    g.__cogengDb = drizzle(client, { schema });
  }
  return g.__cogengDb;
}

export type Tx = Parameters<Parameters<DB["transaction"]>[0]>[0];
export type Actor = { id: string; role: "student" | "instructor" };

/**
 * Runs queries as a signed-in user. Row-level security policies read app.user_id and app.role,
 * which are set for this transaction only.
 */
export function asUser<T>(actor: Actor, fn: (tx: Tx) => Promise<T>): Promise<T> {
  return db().transaction(async (tx) => {
    await tx.execute(sql`select set_config('app.user_id', ${actor.id}, true), set_config('app.role', ${actor.role}, true)`);
    return fn(tx);
  });
}

export { schema };
