import { init, json, hasDb, q } from "./_db.js";

export async function GET() {
  if (!hasDb) return json({ ok: false, error: "TURSO_DATABASE_URL is not set" }, 500);
  try {
    await init();
    await q("SELECT 1");
    return json({ ok: true, db: "turso", now: Date.now() });
  } catch (e) { return json({ ok: false, error: String(e) }, 500); }
}
