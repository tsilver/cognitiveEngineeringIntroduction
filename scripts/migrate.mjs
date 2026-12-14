// Applies infra/supabase/migrations/*.sql in order, using DATABASE_MIGRATION_URL (the course
// owner role; see docs/SECRETS.md). Each file records itself in the schema's _migrations table
// and refuses to run twice, so already-applied files are skipped.
// Usage: DATABASE_MIGRATION_URL=... npm run db:migrate   (or paste each file into the Supabase SQL Editor)
import fs from "node:fs";
import path from "node:path";
import postgres from "postgres";

const url = process.env.DATABASE_MIGRATION_URL;
if (!url) { console.error("Set DATABASE_MIGRATION_URL (the owner role's session-pooler connection string)."); process.exit(1); }
const dir = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../infra/supabase/migrations");
const sql = postgres(url, { max: 1, onnotice: () => {} });
try {
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
    try {
      await sql.unsafe(fs.readFileSync(path.join(dir, f), "utf8"));
      console.log(`applied  ${f}`);
    } catch (e) {
      if (/already applied/.test(String(e.message))) console.log(`skipped  ${f} (already applied)`);
      else { console.error(`FAILED   ${f}: ${e.message}`); process.exitCode = 1; break; }
    }
  }
} finally { await sql.end(); }
