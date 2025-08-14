export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Only handle .asp (adjust routes if needed)
    if (!url.pathname.toLowerCase().endsWith(".asp")) {
      return fetch(request);
    }

    // Parse cookies
    const cookies = parseCookies(request.headers.get("Cookie") || "");
    const token = cookies["credentials"];

    // Verify JWT (HS256) – switch to RS256 helper if needed
    const payload = token ? await verifyHS256JWT(token, env.JWT_SECRET) : null;
    const isLoggedIn = !!(payload && !isExpired(payload));

    // Normalize query (keep only essential params)
    normalizeQuery(url, {
      keep: ["playerId", "id", "page"],
      drop: ["gclid", "fbclid", "mc_cid", "mc_eid"],
      dropPrefixes: ["utm_", "icid"]
    });

    // Build clean cache key
    const cacheKey = new Request(url.toString(), { method: "GET" });

    // Prepare origin request; strip cookies for anonymous
    const headers = new Headers(request.headers);
    if (!isLoggedIn) headers.delete("Cookie");

    const originReq = new Request(url.toString(), {
      method: request.method,
      headers,
      body: request.body,
      redirect: "follow"
    });

    if (isLoggedIn) {
      // Logged-in -> bypass cache
      return fetch(originReq, { cf: { cacheTtl: 0, cacheEverything: false } });
    } else {
      // Anonymous -> cache at edge
      const res = await fetch(originReq, {
        cf: {
          cacheEverything: true,
          cacheKey,
          cacheTtl: 1800,
          cacheTtlByStatus: { "200-299": 1800, "404": 300, "500-599": 86400 }
        }
      });
      const out = new Response(res.body, res);
      out.headers.set("Cache-Control",
        "public, s-maxage=1800, max-age=60, stale-while-revalidate=600, stale-if-error=86400"
      );
      return out;
    }
  }
};

function parseCookies(h) {
  const out = {};
  h.split(";").forEach(p => {
    const i = p.indexOf("=");
    if (i > -1) out[p.slice(0, i).trim()] = p.slice(i + 1).trim();
  });
  return out;
}

function isExpired(payload) {
  if (!payload || typeof payload.exp !== "number") return true;
  const now = Math.floor(Date.now() / 1000);
  return payload.exp <= now;
}

function normalizeQuery(url, { keep = [], drop = [], dropPrefixes = [] } = {}) {
  const q = url.searchParams;
  const toDrop = new Set();
  for (const [k] of q) {
    if (keep.includes(k)) continue;
    if (drop.includes(k)) { toDrop.add(k); continue; }
    if (dropPrefixes.some(pref => k.startsWith(pref))) { toDrop.add(k); continue; }
    toDrop.add(k);
  }
  for (const k of toDrop) q.delete(k);
  const sorted = [...q.entries()].sort(([a],[b]) => a.localeCompare(b));
  url.search = "";
  for (const [k,v] of sorted) url.searchParams.append(k,v);
}

// HS256 verification
async function verifyHS256JWT(token, secret) {
  try {
    const [h, p, s] = token.split(".");
    if (!h || !p || !s) return null;
    const enc = new TextEncoder();
    const data = enc.encode(`${h}.${p}`);
    const key = await crypto.subtle.importKey(
      "raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]
    );
    const ok = await crypto.subtle.verify("HMAC", key, b64uToU8(s), data);
    if (!ok) return null;
    const header = JSON.parse(b64uToStr(h));
    if (header.alg !== "HS256" || header.typ !== "JWT") return null;
    return JSON.parse(b64uToStr(p));
  } catch { return null; }
}

function b64uToStr(b64u) {
  const bin = atob(b64u.replace(/-/g, "+").replace(/_/g, "/"));
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}
function b64uToU8(b64u) {
  const bin = atob(b64u.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(bin, c => c.charCodeAt(0));
}

// RS256 alternative (use env.JWT_PUBLIC_KEY and swap verify function) is documented in /docs/worker.md
