import { q, init, json, teacherOk } from "./_db.js";

/** GET /api/audio → list {key, v, size}; GET /api/audio?key=st-1 → {key, data, v} */
export async function GET(req: Request) {
  await init();
  const key = new URL(req.url).searchParams.get("key");
  if (key) {
    const rs = await q("SELECT key, data, updated_at AS v FROM audio WHERE key = ?", [key]);
    if (!rs.rows.length) return json({ error: "not found" }, 404);
    const r = rs.rows[0];
    return json({ key: String(r.key), data: String(r.data), v: Number(r.v) });
  }
  const rs = await q("SELECT key, updated_at AS v, length(data) AS size FROM audio ORDER BY key");
  return json({ items: rs.rows.map((r) => ({ key: String(r.key), v: Number(r.v), size: Number(r.size) })) });
}

/** PUT /api/audio {key, data}  (teacher only) */
export async function PUT(req: Request) {
  if (!teacherOk(req)) return json({ error: "unauthorized" }, 401);
  await init();
  let p: { key?: string; data?: string };
  try { p = await req.json(); } catch { return json({ error: "bad json" }, 400); }
  if (!p.key || !/^[a-z0-9:_-]{1,60}$/i.test(p.key) || typeof p.data !== "string" || !p.data.startsWith("data:")) return json({ error: "bad request" }, 400);
  const v = Date.now();
  await q("INSERT INTO audio (key, data, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at", [p.key, p.data, v]);
  return json({ ok: true, v });
}

/** DELETE /api/audio?key=st-1  (teacher only) */
export async function DELETE(req: Request) {
  if (!teacherOk(req)) return json({ error: "unauthorized" }, 401);
  await init();
  const key = new URL(req.url).searchParams.get("key");
  if (!key) return json({ error: "bad request" }, 400);
  await q("DELETE FROM audio WHERE key = ?", [key]);
  return json({ ok: true });
}
