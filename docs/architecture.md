# Architecture (Current → Target)

## Current (simplified)
User/Bot → Cloudflare → IIS (Classic ASP)

## Target
User/Bot
  → Cloudflare (WAF, Rate Limits, Tiered Cache)
  → Cloudflare Worker (JWT-aware: cache anonymous, bypass logged-in)
  → nginx reverse proxy (connection caps, optional microcache)
  → IIS (Classic ASP)

### Notes
- Verified search bots allowed via `cf.client.bot`.
- Non-verified automation is rate-limited/challenged.
- Anonymous GETs cached at edge with `stale-while-revalidate`/`stale-if-error`.
- Logged-in requests always bypass cache.
