# Rollout Plan

1. Baseline & inventory (paths, params, plan level, current RPS/errors)
2. Deploy robots.txt + initial sitemaps
3. Cloudflare rules: Allow verified bots; rate-limit `.asp` where NOT verified
4. Deploy Worker on `.asp` routes (anonymous cache, logged-in bypass)
5. Insert nginx reverse proxy; enable limits and optional microcache
6. Monitor & tune (hit ratio, miss reasons, origin RPS, TTFB)
7. Lock configuration, document decisions

Date started: 2025-08-14
