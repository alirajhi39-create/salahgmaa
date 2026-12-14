import { db, q, init, json, TOPIC_RE, teacherOk } from "./_db.js";

const SITE_TOPIC = "alaroos-site-config-q7m2";

/** GET /api/events?topics=a,b&since=123  → events after id (event log used for sync) */
export async function GET(req: Request) {
  await init();
  const u = new URL(req.url);
  const topics = (u.searchParams.get("topics") || "").split(",").filter((t) => TOPIC_RE.test(t)).slice(0, 10);
  const since = Math.max(0, Number(u.searchParams.get("since") || 0) || 0);
  if (!topics.length) return json({ events: [], now: Date.now() });
  const marks = topics.map(() => "?").join(",");
  const rs = await q(`SELECT id, topic, body, created_at AS t FROM events WHERE topic IN (${marks}) AND id > ? ORDER BY id ASC LIMIT 3000`, [...topics, since]);
  const events = rs.rows.map((r) => {
    let body: unknown = null;
    try { body = JSON.parse(String(r.body)); } catch { /* skip */ }
    return { id: Number(r.id), topic: String(r.topic), t: Number(r.t), body };
  }).filter((e) => e.body);
  return json({ events, now: Date.now() });
}

/** POST /api/events {topic, body, rk?}  — rk = "replace key": keeps only the latest event for that key */
export async function POST(req: Request) {
  await init();
  let p: { topic?: string; body?: unknown; rk?: string };
  try { p = await req.json(); } catch { return json({ error: "bad json" }, 400); }
  if (!p.topic || !TOPIC_RE.test(p.topic) || !p.body || typeof p.body !== "object") return json({ error: "bad request" }, 400);
  if (p.topic === SITE_TOPIC && !teacherOk(req)) return json({ error: "unauthorized" }, 401); // only the teacher changes site settings
  const body = JSON.stringify(p.body);
  if (body.length > 200_000) return json({ error: "too large" }, 413);
  const rk = typeof p.rk === "string" && p.rk.length <= 120 ? p.rk : null;
  const now = Date.now();
  // replace-key: delete the old row and insert a new one (new id ⇒ pollers see the update)
  const stmts = [
    ...(rk ? [{ sql: "DELETE FROM events WHERE topic = ? AND rk = ?", args: [p.topic, rk] }] : []),
    { sql: "INSERT INTO events (topic, rk, body, created_at) VALUES (?, ?, ?, ?)", args: [p.topic, rk, body, now] },
  ];
  const res = await db().batch(stmts, "write");
  const id = Number(res[res.length - 1].lastInsertRowid ?? 0);
  // light housekeeping: race channels are only needed for a few days
  if (Math.random() < 0.02) await q("DELETE FROM events WHERE topic LIKE '%-race-%' AND created_at < ?", [now - 3 * 86400_000]);
  return json({ id, t: now });
}

/** DELETE /api/events?ns=<lesson sync namespace>&audioPrefix=<prefix>  (teacher only)
 *  Erases all saved data of one lesson: progress, roster, competitions, race logs, and its uploaded sounds. */
export async function DELETE(req: Request) {
  if (!teacherOk(req)) return json({ error: "unauthorized" }, 401);
  await init();
  const u = new URL(req.url);
  const ns = u.searchParams.get("ns") || "";
  if (!/^[a-z0-9-]{8,60}$/.test(ns)) return json({ error: "bad request" }, 400);
  const ev = await q("DELETE FROM events WHERE topic LIKE ?", [ns + "-%"]);
  const ap = u.searchParams.get("audioPrefix");
  let audio = 0;
  if (ap !== null) {
    const rs = ap
      ? await q("DELETE FROM audio WHERE key LIKE ?", [ap.replace(/[%_]/g, "") + "%"])
      : await q("DELETE FROM audio WHERE key NOT GLOB '[a-z]*:*'");
    audio = rs.rowsAffected;
  }
  return json({ ok: true, events: ev.rowsAffected, audio });
}
