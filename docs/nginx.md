# nginx Reverse Proxy Plan

## Goals
- Cheap connection limiting (`limit_conn`) and request rate limiting (`limit_req`)
- Optional 1–5s microcache for anonymous GETs to soak bursts
- Preserve Cloudflare real client IP

## Tasks
- Install nginx on a small Linux VM (behind Cloudflare, in front of IIS)
- Configure `set_real_ip_from` for Cloudflare IP ranges
- Define upstream `iis_backend` to your internal IIS server(s)
- Tune `proxy_read_timeout`, keepalive, and buffer sizes
- Add microcache for GET/200 responses on selected paths
