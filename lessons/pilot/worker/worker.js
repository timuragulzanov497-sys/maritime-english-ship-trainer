/**
 * Maritime English — lesson sessions backend (Cloudflare Worker + KV).
 * Sessions live 24h (KV expirationTtl 86400) and are deleted on "Finish lesson".
 * No auth in the pilot: the 6-char session code is the secret. Add teacher auth
 * before using this beyond one classroom.
 *
 * KV binding: ME_SESSIONS (see wrangler.toml).
 * Routes:
 *   POST   /api/session                 {topic}            -> {code}
 *   GET    /api/session/:code           -> {code, topic, createdAt} | 404
 *   POST   /api/session/:code/submit    {surname, group, score, max, pct, grade} -> {ok}
 *   GET    /api/session/:code/results   -> [results]
 *   POST   /api/session/:code/progress  {surname, group, currentTask, answered, total, perTask, startedAt, updatedAt} -> {ok}
 *   GET    /api/session/:code/progress  -> [progress records]
 *   DELETE /api/session/:code           -> deletes session + its results + progress
 */
const TTL = 86400; // 24 hours

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
  });
}
function code() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  const buf = new Uint8Array(6);
  crypto.getRandomValues(buf);
  for (const b of buf) out += chars[b % chars.length];
  return out;
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET,POST,DELETE,OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      });
    }
    const url = new URL(request.url);
    const parts = url.pathname.split("/").filter(Boolean); // ["api","session", code?, action?]
    if (parts[0] !== "api" || parts[1] !== "session") return json({ error: "not found" }, 404);

    // POST /api/session — create a new session
    if (request.method === "POST" && parts.length === 2) {
      const body = await request.json().catch(() => ({}));
      const c = code();
      await env.ME_SESSIONS.put("session:" + c, JSON.stringify({
        code: c, topic: body.topic || "water-transport", createdAt: new Date().toISOString(),
      }), { expirationTtl: TTL });
      return json({ code: c });
    }

    const c = (parts[2] || "").toUpperCase();
    if (!/^[A-Z0-9]{6}$/.test(c)) return json({ error: "bad code" }, 400);
    const key = "session:" + c;

    // GET /api/session/:code
    if (request.method === "GET" && parts.length === 3) {
      const raw = await env.ME_SESSIONS.get(key);
      if (!raw) return json({ error: "session not found" }, 404);
      return json(JSON.parse(raw));
    }
    // POST /api/session/:code/submit
    if (request.method === "POST" && parts[3] === "submit") {
      if (!(await env.ME_SESSIONS.get(key))) return json({ error: "session not found" }, 404);
      const body = await request.json().catch(() => null);
      if (!body || !body.surname || !body.group || typeof body.score !== "number") {
        return json({ error: "bad result" }, 400);
      }
      const id = "r" + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
      const result = {
        id, surname: String(body.surname).slice(0, 60), group: String(body.group).slice(0, 40),
        score: body.score, max: body.max || 30, pct: body.pct, grade: body.grade,
        submittedAt: new Date().toISOString(),
      };
      await env.ME_SESSIONS.put("result:" + c + ":" + id, JSON.stringify(result), { expirationTtl: TTL });
      return json({ ok: true, id });
    }
    // GET /api/session/:code/results
    if (request.method === "GET" && parts[3] === "results") {
      if (!(await env.ME_SESSIONS.get(key))) return json({ error: "session not found" }, 404);
      const list = await env.ME_SESSIONS.list({ prefix: "result:" + c + ":" });
      const out = [];
      for (const k of list.keys) {
        const raw = await env.ME_SESSIONS.get(k.name);
        if (raw) out.push(JSON.parse(raw));
      }
      out.sort((a, b) => (a.submittedAt || "").localeCompare(b.submittedAt || ""));
      return json(out);
    }
    // POST /api/session/:code/progress — student live progress (upsert by surname+group)
    if (request.method === "POST" && parts[3] === "progress") {
      if (!(await env.ME_SESSIONS.get(key))) return json({ error: "session not found" }, 404);
      const body = await request.json().catch(() => null);
      if (!body || !body.surname || !body.group || typeof body.answered !== "number") {
        return json({ error: "bad progress" }, 400);
      }
      const pkey = "progress:" + c + ":" + encodeURIComponent(body.surname) + "|" + encodeURIComponent(body.group);
      const rec = {
        surname: String(body.surname).slice(0, 60), group: String(body.group).slice(0, 40),
        currentTask: body.currentTask || null, answered: body.answered, total: body.total || 30,
        perTask: body.perTask || {}, startedAt: body.startedAt || null, updatedAt: body.updatedAt || Date.now(),
      };
      await env.ME_SESSIONS.put(pkey, JSON.stringify(rec), { expirationTtl: TTL });
      return json({ ok: true });
    }
    // GET /api/session/:code/progress — all live progress records for the session
    if (request.method === "GET" && parts[3] === "progress") {
      if (!(await env.ME_SESSIONS.get(key))) return json({ error: "session not found" }, 404);
      const list = await env.ME_SESSIONS.list({ prefix: "progress:" + c + ":" });
      const out = [];
      for (const k of list.keys) {
        const raw = await env.ME_SESSIONS.get(k.name);
        if (raw) out.push(JSON.parse(raw));
      }
      out.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      return json(out);
    }
    // DELETE /api/session/:code — finish lesson
    if (request.method === "DELETE" && parts.length === 3) {
      await env.ME_SESSIONS.delete(key);
      const list = await env.ME_SESSIONS.list({ prefix: "result:" + c + ":" });
      for (const k of list.keys) await env.ME_SESSIONS.delete(k.name);
      const listP = await env.ME_SESSIONS.list({ prefix: "progress:" + c + ":" });
      for (const k of listP.keys) await env.ME_SESSIONS.delete(k.name);
      return json({ ok: true });
    }
    return json({ error: "not found" }, 404);
  },
};
