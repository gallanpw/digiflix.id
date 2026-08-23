import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import * as schema from "./schema";

// Dev default: a local SQLite file (libSQL-compatible), zero external setup.
// To point this at a real Turso database, set DATABASE_URL to the
// libsql:// endpoint and DATABASE_AUTH_TOKEN to the Turso auth token —
// no code changes needed, same client works for both.
const client = createClient({
  url: process.env.DATABASE_URL ?? "file:local.db",
  authToken: process.env.DATABASE_AUTH_TOKEN,
});

export const db = drizzle(client, { schema });
