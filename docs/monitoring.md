# Monitoring

- Cloudflare Analytics: bot mix, WAF triggers, cache hit ratio
- Origin (IIS): CPU, worker threads, request queue length, 5xx rates
- nginx (if used): 429 counts, cache hit/miss if microcache is enabled
- Alerts: sustained 5xx from origin, cache hit ratio drops, surges by UA/path
