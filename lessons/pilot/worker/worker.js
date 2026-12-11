/**
 * Maritime English — lesson sessions backend (Cloudflare Worker + KV).
 * Sessions live 24h (KV expirationTtl 86400) and are deleted on "Finish lesson".
 * Creation requires TEACHER_SECRET; results/progress reads and deletion require
 * a per-session teacher token. Student links contain only the classroom code.
 *
 * KV binding: ME_SESSIONS (see wrangler.toml).
 * Routes:
 *   POST   /api/session                 {topic}            -> {code}
 *   GET    /api/session/:code           -> {code, topic, createdAt} | 404
 *   POST   /api/session/:code/submit    {surname, group, answers} -> server result
 *   GET    /api/session/:code/results   -> [results]
 *   POST   /api/session/:code/progress  {surname, group, currentTask, answered, total, perTask, startedAt, updatedAt} -> {ok}
 *   GET    /api/session/:code/progress  -> [progress records]
 *   DELETE /api/session/:code           -> deletes session + its results + progress
 */
import lessons from './lessons.generated.js';
import { scoreLesson } from './scoring.js';
const TTL = 86400;
const hash = async value => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)))).map(b => b.toString(16).padStart(2, '0')).join('');

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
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
    const origin = request.headers.get('Origin');
    const allowed = (env.ALLOWED_ORIGINS || 'https://maritime-english-ship-trainer.vercel.app').split(',').map(s => s.trim());
    if (origin && !allowed.includes(origin)) return json({error: 'Origin forbidden'}, 403);
    const response = await handle(request, env);
    const out = new Response(response.body, response);
    out.headers.set('Vary', 'Origin');
    if (allowed.includes(origin)) out.headers.set('Access-Control-Allow-Origin', origin);
    return out;
  }
};
async function handle(request, env) {
  try {
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Methods": "GET,POST,DELETE,OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization",
        },
      });
    }
    const url = new URL(request.url);
    if (env.API_RATE_LIMITER) {
      const limit = await env.API_RATE_LIMITER.limit({key: request.headers.get('CF-Connecting-IP') || 'unknown'});
      if (!limit.success) return json({error: 'Too many requests'}, 429);
    }
    if (request.method === 'POST') {
      const text = await request.clone().text();
      if (text.length > 16384) return json({error: 'Request too large'}, 413);
    }
    const parts = url.pathname.split("/").filter(Boolean); // ["api","session", code?, action?]
    if (parts[0] !== "api" || parts[1] !== "session") return json({ error: "not found" }, 404);

    // POST /api/session — create a new session
    if (request.method === "POST" && parts.length === 2) {
      if (!env.TEACHER_SECRET) return json({error: 'Teacher access is not configured'}, 503);
      if (request.headers.get('Authorization') !== 'Bearer ' + env.TEACHER_SECRET) return json({error: 'Teacher access required'}, 401);
      const body = await request.json().catch(() => ({}));
      if (!body || !Object.hasOwn(lessons, body.topic)) return json({error: 'Unknown topic'}, 400);
      const c = code();
      if (await env.ME_SESSIONS.get('session:' + c)) return json({error: 'Please retry session creation'}, 409);
      const teacherToken = crypto.randomUUID() + crypto.randomUUID();
      const listen = Array.from({length: lessons[body.topic].vocab.length}, (_, i) => i);
      for (let i = listen.length - 1; i > 0; i--) {
        const j = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1);
        [listen[i], listen[j]] = [listen[j], listen[i]];
      }
      listen.length = 3;
      await env.ME_SESSIONS.put("session:" + c, JSON.stringify({
        code: c, topic: body.topic || "water-transport", createdAt: new Date().toISOString(),
        teacherHash: await hash(teacherToken), listen,
      }), { expirationTtl: TTL });
      return json({ code: c, teacherToken });
    }

    const c = (parts[2] || "").toUpperCase();
    if (!/^[A-Z0-9]{6}$/.test(c)) return json({ error: "bad code" }, 400);
    const key = "session:" + c;
    const rawSession = await env.ME_SESSIONS.get(key);
    if (!rawSession) return json({error: 'Session not found'}, 404);
    const session = JSON.parse(rawSession);
    if (!session.teacherHash) return json({error: 'Legacy session: create a new lesson'}, 410);
    const ttl = Math.ceil((Date.parse(session.createdAt) + TTL * 1000 - Date.now()) / 1000);
    if (ttl < 60) return json({error: 'Session expired'}, 410);
    if (request.method === 'DELETE' || (request.method === 'GET' && parts.length > 3)) {
      const token = (request.headers.get('Authorization') || '').replace(/^Bearer /, '');
      if (await hash(token) !== session.teacherHash) return json({error: 'Teacher access required'}, 403);
    }

    // GET /api/session/:code
    if (request.method === "GET" && parts.length === 3) {
      const raw = await env.ME_SESSIONS.get(key);
      if (!raw) return json({ error: "session not found" }, 404);
      return json({code: c, topic: session.topic, createdAt: session.createdAt, listen: session.listen});
    }
    // POST /api/session/:code/submit
    if (request.method === "POST" && parts[3] === "submit") {
      if (!(await env.ME_SESSIONS.get(key))) return json({ error: "session not found" }, 404);
      const body = await request.json().catch(() => null);
      if (!validIdentity(body) || !body.answers || typeof body.answers !== 'object') {
        return json({ error: "bad result" }, 400);
      }
      const id = await hash(JSON.stringify([body.surname.trim(), body.group.trim()]));
      const existing = await env.ME_SESSIONS.get('result:' + c + ':' + id);
      if (existing) return json({ok: true, ...JSON.parse(existing)});
      const result = {
        id, surname: String(body.surname).slice(0, 60), group: String(body.group).slice(0, 40),
        ...scoreLesson(lessons[session.topic], body.answers, session.listen),
        submittedAt: new Date().toISOString(),
      };
      await env.ME_SESSIONS.put("result:" + c + ":" + id, JSON.stringify(result), { expirationTtl: ttl });
      return json({ ok: true, ...result });
    }
    // GET /api/session/:code/results
    if (request.method === "GET" && parts[3] === "results") {
      if (!(await env.ME_SESSIONS.get(key))) return json({ error: "session not found" }, 404);
      const list = await listAll(env.ME_SESSIONS, "result:" + c + ":");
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
      if (!validIdentity(body) || !Number.isInteger(body.answered) || body.answered < 0 || body.answered > lessons[session.topic].tasks.maxScore) {
        return json({ error: "bad progress" }, 400);
      }
      const pkey = "progress:" + c + ":" + encodeURIComponent(body.surname) + "|" + encodeURIComponent(body.group);
      const rec = {
        surname: String(body.surname).slice(0, 60), group: String(body.group).slice(0, 40),
        currentTask: null, answered: body.answered, total: lessons[session.topic].tasks.maxScore,
        perTask: {}, startedAt: null, updatedAt: Date.now(),
      };
      await env.ME_SESSIONS.put(pkey, JSON.stringify(rec), { expirationTtl: ttl });
      return json({ ok: true });
    }
    // GET /api/session/:code/progress — all live progress records for the session
    if (request.method === "GET" && parts[3] === "progress") {
      if (!(await env.ME_SESSIONS.get(key))) return json({ error: "session not found" }, 404);
      const list = await listAll(env.ME_SESSIONS, "progress:" + c + ":");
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
      const list = await listAll(env.ME_SESSIONS, "result:" + c + ":");
      for (const k of list.keys) await env.ME_SESSIONS.delete(k.name);
      const listP = await listAll(env.ME_SESSIONS, "progress:" + c + ":");
      for (const k of listP.keys) await env.ME_SESSIONS.delete(k.name);
      return json({ ok: true });
    }
    return json({ error: "not found" }, 404);
  } catch (error) {
    console.error('Session request failed', error.name);
    return json({error: 'Request could not be processed'}, 500);
  }
}
function validIdentity(body) {
  return body && typeof body.surname === 'string' && body.surname.trim().length > 0 && body.surname.length <= 60 && typeof body.group === 'string' && body.group.trim().length > 0 && body.group.length <= 40;
}
async function listAll(kv, prefix) {
  const keys = []; let cursor;
  do {
    const page = await kv.list({prefix, cursor});
    keys.push(...page.keys);
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return {keys};
}
