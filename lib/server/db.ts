import "server-only";
import postgres from "postgres";

// The deployed app connects as the course's restricted app role (docs/SECRETS.md, section 1).
// Transaction pooling (port 6543) does not support prepared statements.
let client: postgres.Sql | undefined;

export function db(): postgres.Sql {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set");
    client = postgres(url, { prepare: false, max: 3, idle_timeout: 20 });
  }
  return client;
}

export function hasDb(): boolean {
  return Boolean(process.env.DATABASE_URL);
}
