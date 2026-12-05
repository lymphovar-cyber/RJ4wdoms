const PATH = "/api/signatures";
const IDENTITIES = new Set(["wmu_medical", "wmu_nonmedical", "domestic", "overseas", "other_student", "public"]);
const TOKEN_FORMAT = /^[a-f0-9]{64}$/;
const DAY = 24 * 60 * 60 * 1000;
const RETENTION = 180 * DAY;
const BODY_LIMIT = 4096;

function respond(origin, status, payload, extraHeaders = {}) {
  const headers = {
    "Cache-Control": "no-store",
    "Vary": "Origin",
    "X-Content-Type-Options": "nosniff",
    ...extraHeaders
  };
  if (origin) headers["Access-Control-Allow-Origin"] = origin;
  return payload === null ? new Response(null, { status, headers }) : Response.json(payload, { status, headers });
}

async function readBody(request) {
  if (!request.body || Number(request.headers.get("Content-Length")) > BODY_LIMIT) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let length = 0;
  let body = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return JSON.parse(body + decoder.decode());
      length += value.byteLength;
      if (length > BODY_LIMIT) return null;
      body += decoder.decode(value, { stream: true });
    }
  } catch {
    return null;
  } finally {
    reader.cancel().catch(() => {});
  }
}

async function hashToken(token) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

function countStatement(database, now) {
  return database.prepare("SELECT COUNT(*) AS total FROM signatures WHERE identity IS NOT NULL AND expires_at > ?").bind(now);
}

async function sign(database, hash, identity, name, message, now) {
  const [write, record, count] = await database.batch([
    database.prepare(`
      INSERT INTO signatures (token_hash, identity, display_name, message, created_at, expires_at)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(token_hash) DO UPDATE SET identity = excluded.identity, display_name = excluded.display_name,
        message = excluded.message, created_at = excluded.created_at, expires_at = excluded.expires_at
      WHERE signatures.expires_at <= excluded.created_at
    `).bind(hash, identity, name, message, now, now + RETENTION),
    database.prepare(`
      SELECT expires_at, identity IS NULL AS withdrawn,
        (identity IS ? AND display_name IS ? AND message IS ?) AS matches_input
      FROM signatures WHERE token_hash = ?
    `).bind(identity, name, message, hash),
    countStatement(database, now)
  ]);
  const row = record.results[0];
  const total = count.results[0].total;
  if (row.withdrawn) return { status: 409, payload: { error: "withdrawn", total } };
  if (!row.matches_input) return { status: 409, payload: { error: "already_recorded", total, expiresAt: row.expires_at } };
  return { status: write.meta.changes ? 201 : 200, payload: { total, expiresAt: row.expires_at } };
}

async function withdraw(database, hash, now) {
  const [, count] = await database.batch([
    database.prepare(`
      INSERT INTO signatures (token_hash, identity, display_name, created_at, expires_at)
      VALUES (?, NULL, NULL, ?, ?)
      ON CONFLICT(token_hash) DO UPDATE SET identity = NULL, display_name = NULL, message = NULL, expires_at = excluded.expires_at
      WHERE signatures.identity IS NOT NULL OR signatures.expires_at <= excluded.created_at
    `).bind(hash, now, now + DAY),
    countStatement(database, now)
  ]);
  return { total: count.results[0].total };
}

export default {
  async fetch(request, env) {
    const requestOrigin = request.headers.get("Origin");
    const origin = requestOrigin === env.SITE_ORIGIN ? requestOrigin : null;
    const method = request.method;
    if (new URL(request.url).pathname !== PATH) return respond(origin, 404, { error: "not_found" });
    if (!origin && (requestOrigin || method !== "GET")) return respond(null, 403, { error: "origin_not_allowed" });
    if (method === "OPTIONS") {
      return respond(origin, 204, null, {
        "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "600"
      });
    }
    if (!["GET", "POST", "DELETE"].includes(method)) {
      return respond(origin, 405, { error: "method_not_allowed" }, { Allow: "GET, POST, DELETE, OPTIONS" });
    }

    try {
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      const key = `${method === "GET" ? "read" : "write"}:${ip}`;
      if (!(await env.SIGNATURE_LIMIT.limit({ key })).success) {
        return respond(origin, 429, { error: "rate_limit" }, { "Retry-After": "60" });
      }
      const now = Date.now();
      if (method === "GET") return respond(origin, 200, await countStatement(env.DB, now).first());
      if (request.headers.get("Content-Type")?.split(";", 1)[0].trim().toLowerCase() !== "application/json") {
        return respond(origin, 415, { error: "expected_json" });
      }

      const body = await readBody(request);
      if (typeof body?.token !== "string" || !TOKEN_FORMAT.test(body.token)) {
        return respond(origin, 400, { error: "invalid_input" });
      }
      const hash = await hashToken(body.token);
      if (method === "DELETE") return respond(origin, 200, await withdraw(env.DB, hash, now));

      const name = typeof body.name === "string" ? body.name.trim() : "";
      const message = typeof body.message === "string" ? body.message.replace(/\r\n?/g, "\n").trim() : "";
      if (!IDENTITIES.has(body.identity) || !name || name.length > 40 || /[\x00-\x1f\x7f-\x9f]/.test(name) ||
          (body.message !== undefined && typeof body.message !== "string") || message.length > 500 || /[\x00-\x08\x0b-\x1f\x7f-\x9f]/.test(message)) {
        return respond(origin, 400, { error: "invalid_input" });
      }
      const result = await sign(env.DB, hash, body.identity, name, message || null, now);
      return respond(origin, result.status, result.payload);
    } catch {
      return respond(origin, 503, { error: "unavailable" });
    }
  },

  async scheduled(_controller, env) {
    await env.DB.prepare("DELETE FROM signatures WHERE expires_at <= ?").bind(Date.now()).run();
  }
};
