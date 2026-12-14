import { createClient, type Client, type InArgs } from "@libsql/client/web";

/** Turso (libSQL / SQLite). Vercel's Turso integration sets these automatically. */
const url = (process.env.TURSO_DATABASE_URL || process.env.LIBSQL_URL || "").trim();
const authToken = (process.env.TURSO_AUTH_TOKEN || process.env.LIBSQL_AUTH_TOKEN || "").trim();
export const hasDb = !!url;

let client: Client | null = null;
export function db(): Client {
  if (!client) client = createClient({ url, authToken: authToken || undefined });
  return client;
}
export async function q(sql: string, args: InArgs = []) {
  return db().execute({ sql, args });
}

let ready: Promise<void> | null = null;
/** Creates tables automatically on first use. */
export function init(): Promise<void> {
  if (!ready) {
    ready = (async () => {
      await db().batch([
        `CREATE TABLE IF NOT EXISTS events (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          topic TEXT NOT NULL,
          rk TEXT,
          body TEXT NOT NULL,
          created_at INTEGER NOT NULL
        )`,
        `CREATE INDEX IF NOT EXISTS events_topic_id ON events(topic, id)`,
        `CREATE INDEX IF NOT EXISTS events_topic_rk ON events(topic, rk)`,
        `CREATE TABLE IF NOT EXISTS audio (
          key TEXT PRIMARY KEY,
          data TEXT NOT NULL,
          updated_at INTEGER NOT NULL
        )`,
      ], "write");
    })().catch((e) => { ready = null; throw e; });
  }
  return ready;
}

export function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}
export const teacherOk = (req: Request) => req.headers.get("x-teacher-pass") === (process.env.TEACHER_PASSWORD || "139613");
export const TOPIC_RE = /^[a-z0-9-]{3,80}$/;
