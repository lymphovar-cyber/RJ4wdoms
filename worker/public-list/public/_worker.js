const ALLOWED_METHODS = new Set(["GET", "POST", "DELETE", "OPTIONS"]);
const FORWARD_REQUEST_HEADERS = ["Origin", "Content-Type", "Content-Length", "CF-Connecting-IP"];
const FORWARD_RESPONSE_HEADERS = [
  "Content-Type",
  "Cache-Control",
  "Retry-After",
  "Allow",
  "Access-Control-Allow-Origin",
  "Access-Control-Allow-Methods",
  "Access-Control-Allow-Headers",
  "Access-Control-Max-Age"
];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const headers = new Headers({
      "Cache-Control": "no-store",
      "Vary": "Origin",
      "X-Content-Type-Options": "nosniff"
    });
    const requestOrigin = request.headers.get("Origin");
    if (requestOrigin && requestOrigin === env.SITE_ORIGIN) {
      headers.set("Access-Control-Allow-Origin", env.SITE_ORIGIN);
    }

    const respond = (error, status) => Response.json({ error }, { status, headers });
    if (url.pathname !== "/api/signatures") return respond("not_found", 404);
    if (!ALLOWED_METHODS.has(request.method)) {
      headers.set("Allow", "GET, POST, DELETE, OPTIONS");
      return respond("method_not_allowed", 405);
    }

    const upstream = new URL("/api/signatures", url.origin);
    const view = url.searchParams.get("view");
    if (view) upstream.searchParams.set("view", view);
    if (request.method === "GET" && view === "public") {
      const offset = Number(url.searchParams.get("offset") || "0");
      if (!Number.isSafeInteger(offset) || offset < 0) return respond("invalid_offset", 400);
      upstream.searchParams.set("offset", String(offset));
    }

    const upstreamHeaders = new Headers();
    for (const name of FORWARD_REQUEST_HEADERS) {
      const value = request.headers.get(name);
      if (value) upstreamHeaders.set(name, value);
    }

    const init = {
      method: request.method,
      headers: upstreamHeaders
    };
    if (request.method === "POST" || request.method === "DELETE") {
      init.body = request.body;
    }

    try {
      const response = await env.SIGNATURES.fetch(new Request(upstream, init));
      for (const name of FORWARD_RESPONSE_HEADERS) {
        const value = response.headers.get(name);
        if (value) headers.set(name, value);
      }
      return new Response(response.body, { status: response.status, headers });
    } catch {
      return respond("upstream_unavailable", 502);
    }
  }
};
