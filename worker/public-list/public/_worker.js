export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const headers = new Headers({
      "Cache-Control": "no-store",
      "Vary": "Origin",
      "X-Content-Type-Options": "nosniff"
    });
    if (request.headers.get("Origin") === env.SITE_ORIGIN) {
      headers.set("Access-Control-Allow-Origin", env.SITE_ORIGIN);
    }

    const respond = (error, status) => Response.json({ error }, { status, headers });
    if (url.pathname !== "/api/signatures") return respond("not_found", 404);
    if (request.method !== "GET") {
      headers.set("Allow", "GET");
      return respond("method_not_allowed", 405);
    }
    if (url.searchParams.get("view") !== "public") return respond("not_found", 404);

    const offset = Number(url.searchParams.get("offset") || "0");
    if (!Number.isSafeInteger(offset) || offset < 0) return respond("invalid_offset", 400);

    const upstream = new URL("/api/signatures", url.origin);
    upstream.searchParams.set("view", "public");
    upstream.searchParams.set("offset", String(offset));
    const upstreamHeaders = new Headers();
    const ip = request.headers.get("CF-Connecting-IP");
    if (ip) upstreamHeaders.set("CF-Connecting-IP", ip);
    try {
      const response = await env.SIGNATURES.fetch(new Request(upstream, { headers: upstreamHeaders }));
      headers.set("Content-Type", "application/json; charset=utf-8");
      const retryAfter = response.headers.get("Retry-After");
      if (retryAfter) headers.set("Retry-After", retryAfter);
      return new Response(response.body, { status: response.status, headers });
    } catch {
      return respond("upstream_unavailable", 502);
    }
  }
};
