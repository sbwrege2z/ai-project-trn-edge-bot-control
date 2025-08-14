# TRN — Edge Hardening & Bot Control

## Problem
Legacy IIS/Classic ASP origins become unstable under crawler/AI load.

## Objective
Preserve Google/Bing indexing while offloading anonymous traffic to Cloudflare, rate‑limiting non‑verified bots, and shielding the Windows 2003/2012 origins.

## Non‑Goals
No app rewrite; no change to logged‑in content/permissions.

## Success Metrics (fill in targets)
- ≥80% anonymous GETs served at edge (target: __)
- Peak origin RPS ≤ __
- P95 TTFB (anonymous) ≤ __ ms
- 0 incidents of private content cached/shared

## Stack & Constraints
- Windows 2003/2012, IIS + Classic ASP
- Cloudflare plan: __
- JWT‑like cookie: `credentials` (alg: __, exp: yes/no)
- Optional nginx reverse proxy in front of IIS

## High‑Risk/Heavy Endpoints (examples; adjust)
- /player.asp (params: playerId)
- /rankings.asp (params: class, gender, page)
- /activity.asp (params: playerId, page)
- Crawl traps: /search.asp, sessionized URLs, infinite filters/sorts

## Key Decisions (live list)
- Allow `cf.client.bot`; rate‑limit others
- Cache anonymous via Worker using `credentials` cookie verification
- Normalize cache key; strip noise params
- Optional nginx with limit_conn/limit_req + microcache

## Links
- Cloudflare dashboard: __
- Bing Webmaster Tools: __
- Monitoring/Logs: __

_Last updated: 2025-08-14_
