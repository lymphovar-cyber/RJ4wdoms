const PATH = "/api/signatures";
const IDENTITIES = new Set([
  "wmu_medical", "wmu_nonmedical", "domestic", "overseas", "other_student", "public",
  "university_hospital_staff", "healthcare_industry", "custom"
]);
const TOKEN_FORMAT = /^[a-f0-9]{64}$/;
const DAY = 24 * 60 * 60 * 1000;
const RETENTION = 180 * DAY;
const BODY_LIMIT = 4096;
const PUBLIC_PAGE_SIZE = 20;
const READ_CACHE_TTL = 15;
const CACHE_ORIGIN = "https://cache.rj4wdoms.internal";

function readCacheKey(view, offset = 0) {
  const url = new URL(PATH, CACHE_ORIGIN);
  if (view === "public") {
    url.searchParams.set("view", "public");
    url.searchParams.set("offset", String(offset));
  }
  return new Request(url.href, { method: "GET" });
}

async function getCachedRead(key) {
  try {
    const cache = globalThis.caches?.default;
    if (!cache) return null;
    const hit = await cache.match(key);
    return hit ? await hit.json() : null;
  } catch {
    return null;
  }
}

async function putCachedRead(key, payload) {
  try {
    const cache = globalThis.caches?.default;
    if (!cache) return;
    await cache.put(key, new Response(JSON.stringify(payload), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": `public, max-age=${READ_CACHE_TTL}`
      }
    }));
  } catch {
    // Ignore cache write errors (e.g., local dev or workers.dev).
  }
}

async function invalidateReadCache() {
  try {
    const cache = globalThis.caches?.default;
    if (!cache) return;
    await Promise.all([
      cache.delete(readCacheKey("count")),
      cache.delete(readCacheKey("public", 0))
    ]);
  } catch {
    // Ignore cache invalidation errors.
  }
}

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

async function readReceipt(database, tokenHash, now) {
  const record = await database.prepare(`
    SELECT COALESCE(display_name, '匿名') AS name, created_at AS createdAt
    FROM signatures
    WHERE token_hash = ? AND expires_at > ? AND identity IS NOT NULL
  `).bind(tokenHash, now).first();
  if (!record) return null;
  const recordHash = await hashToken(JSON.stringify(["rj4wdoms-receipt-v1", tokenHash, record.createdAt, record.name]));
  return { ...record, recordHash };
}

function countStatement(database, now) {
  return database.prepare("SELECT COUNT(*) AS total FROM signatures WHERE identity IS NOT NULL AND expires_at > ?").bind(now);
}

async function listPublic(database, now, offset) {
  const { results } = await database.prepare(
    `SELECT CASE WHEN public_listing = 1 THEN COALESCE(display_name, '匿名') ELSE '匿名' END AS name,
      CASE WHEN public_listing = 1 AND display_name IS NOT NULL THEN identity ELSE NULL END AS identity,
      CASE WHEN public_listing = 1 AND display_name IS NOT NULL THEN custom_identity ELSE NULL END AS customIdentity,
      CASE WHEN public_message = 1 THEN message ELSE NULL END AS message
    FROM signatures
    WHERE identity IS NOT NULL AND expires_at > ? AND (public_listing = 1 OR (public_message = 1 AND message IS NOT NULL))
    ORDER BY created_at DESC, token_hash DESC LIMIT ? OFFSET ?`
  ).bind(now, PUBLIC_PAGE_SIZE + 1, offset).all();
  return { signatures: results.slice(0, PUBLIC_PAGE_SIZE), more: results.length > PUBLIC_PAGE_SIZE };
}

async function sign(database, hash, { identity, customIdentity, name, message, publicListing, publicMessage }, now) {
  const [write, record, count] = await database.batch([
    database.prepare(`
      INSERT INTO signatures (token_hash, identity, custom_identity, display_name, message, public_listing, public_message, created_at, expires_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(token_hash) DO UPDATE SET identity = excluded.identity, display_name = excluded.display_name,
        custom_identity = excluded.custom_identity,
        message = excluded.message, public_listing = excluded.public_listing, public_message = excluded.public_message,
        created_at = excluded.created_at, expires_at = excluded.expires_at
      WHERE signatures.expires_at <= excluded.created_at
    `).bind(hash, identity, customIdentity, name, message, publicListing, publicMessage, now, now + RETENTION),
    database.prepare(`
      SELECT expires_at, identity IS NULL AS withdrawn,
        (identity IS ? AND custom_identity IS ? AND display_name IS ? AND message IS ? AND public_listing IS ? AND public_message IS ?) AS matches_input
      FROM signatures WHERE token_hash = ?
    `).bind(identity, customIdentity, name, message, publicListing, publicMessage, hash),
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
      ON CONFLICT(token_hash) DO UPDATE SET identity = NULL, display_name = NULL, message = NULL,
        custom_identity = NULL, public_listing = 0, public_message = 0, expires_at = excluded.expires_at
      WHERE signatures.identity IS NOT NULL OR signatures.expires_at <= excluded.created_at
    `).bind(hash, now, now + DAY),
    countStatement(database, now)
  ]);
  return { total: count.results[0].total };
}

export default {
  async fetch(request, env, ctx) {
    const requestOrigin = request.headers.get("Origin");
    const origin = requestOrigin === env.SITE_ORIGIN ? requestOrigin : null;
    const method = request.method;
    const url = new URL(request.url);
    if (url.pathname !== PATH) return respond(origin, 404, { error: "not_found" });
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
      const isRead = method === "GET";
      const limiter = isRead ? (env.READ_LIMIT || env.SIGNATURE_LIMIT) : env.SIGNATURE_LIMIT;
      const key = `${isRead ? "read" : "write"}:${ip}`;
      if (!(await limiter.limit({ key })).success) {
        return respond(origin, 429, { error: "rate_limit" }, { "Retry-After": "60" });
      }
      const now = Date.now();
      if (isRead) {
        const view = url.searchParams.get("view");
        if (view === "public") {
          const offset = Number(url.searchParams.get("offset") || "0");
          if (!Number.isSafeInteger(offset) || offset < 0) return respond(origin, 400, { error: "invalid_offset" });
          const cacheKey = readCacheKey("public", offset);
          const cached = await getCachedRead(cacheKey);
          if (cached) return respond(origin, 200, cached);
          const fresh = await listPublic(env.DB, now, offset);
          ctx?.waitUntil(putCachedRead(cacheKey, fresh));
          return respond(origin, 200, fresh);
        }
        const cacheKey = readCacheKey("count");
        const cached = await getCachedRead(cacheKey);
        if (cached) return respond(origin, 200, cached);
        const fresh = await countStatement(env.DB, now).first();
        ctx?.waitUntil(putCachedRead(cacheKey, fresh));
        return respond(origin, 200, fresh);
      }
      if (request.headers.get("Content-Type")?.split(";", 1)[0].trim().toLowerCase() !== "application/json") {
        return respond(origin, 415, { error: "expected_json" });
      }

      const body = await readBody(request);
      if (typeof body?.token !== "string" || !TOKEN_FORMAT.test(body.token)) {
        return respond(origin, 400, { error: "invalid_input" });
      }
      const hash = await hashToken(body.token);
      if (method === "DELETE") {
        const result = await withdraw(env.DB, hash, now);
        ctx?.waitUntil(invalidateReadCache());
        return respond(origin, 200, result);
      }

      if (url.searchParams.get("view") === "receipt") {
        const receipt = await readReceipt(env.DB, hash, now);
        return receipt ? respond(origin, 200, receipt) : respond(origin, 404, { error: "receipt_not_found" });
      }

      const anonymous = body.anonymous === true;
      const name = anonymous ? "" : typeof body.name === "string" ? body.name.trim() : "";
      const message = typeof body.message === "string" ? body.message.replace(/\r\n?/g, "\n").trim() : "";
      const customIdentity = typeof body.customIdentity === "string" ? body.customIdentity.trim() : "";
      if (!IDENTITIES.has(body.identity) || (!anonymous && !name) || name.length > 40 || /[\x00-\x1f\x7f-\x9f]/.test(name) ||
          (body.identity === "custom"
            ? !customIdentity || [...customIdentity].length > 8 || /[\x00-\x1f\x7f-\x9f]/.test(customIdentity)
            : body.customIdentity !== undefined) ||
          (body.anonymous !== undefined && typeof body.anonymous !== "boolean") ||
          (body.message !== undefined && typeof body.message !== "string") ||
          (body.publicListing !== undefined && typeof body.publicListing !== "boolean") ||
          (body.publicMessage !== undefined && typeof body.publicMessage !== "boolean") ||
          message.length > 500 || /[\x00-\x08\x0b-\x1f\x7f-\x9f]/.test(message)) {
        return respond(origin, 400, { error: "invalid_input" });
      }
      const result = await sign(env.DB, hash, {
        identity: body.identity,
        customIdentity: customIdentity || null,
        name: name || null,
        message: message || null,
        publicListing: !anonymous && body.publicListing === true ? 1 : 0,
        publicMessage: message && body.publicMessage === true ? 1 : 0
      }, now);
      if (result.status === 201) ctx?.waitUntil(invalidateReadCache());
      return respond(origin, result.status, result.payload);
    } catch {
      return respond(origin, 503, { error: "unavailable" });
    }
  },

  async scheduled(_controller, env) {
    await env.DB.prepare("DELETE FROM signatures WHERE expires_at <= ?").bind(Date.now()).run();
  }
};
