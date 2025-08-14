# Cloudflare Config (to be implemented)

## WAF / Firewall Rules
- **Allow verified bots**: Expression `cf.client.bot` → Action: Allow
- **Challenge/Block AI crawlers by UA** (optional): list UAs to challenge
- **Rate limit dynamic**: When path contains `.asp` AND NOT `cf.client.bot`
  - e.g., 60 req / 10s / IP → Managed Challenge or Block

## Cache Rules
- **Logged-in (credentials cookie valid)**: Bypass cache
- **Anonymous .asp**: Cache Everything, Edge TTL 30m, serve stale on error
- **Custom cache key/transform**: Drop noise params (`utm_*`, `gclid`, etc.)

## Transform Rules
- Canonicalize player URLs if possible (e.g., `/player/12345`)
- Strip non-essential query parameters on cacheable paths

## Tiered Cache
- Enable globally to improve long-tail hit ratio
