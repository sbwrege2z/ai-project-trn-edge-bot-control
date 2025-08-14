# Robots & Sitemap Plan

## Indexable Sections (proposed)
- /players/ (canonical player pages)
- /rankings/
- /articles/

## Exclusions
- /account/
- /search/
- Any URL with `sessionid` in query
- Infinite combinations of sort/filter parameters

## robots.txt (final copy lives in /config/robots.txt)
- Allow key sections for Google/Bing
- Disallow crawl traps
- Publish `Sitemap: https://www.tennisrecruiting.net/sitemap-index.xml`

## Sitemaps
- Sitemap index: `/sitemap-index.xml`
- Partitions:
  - players: multiple files (≤50k URLs each)
  - rankings: monthly files
  - articles: yearly files
- Fields: `<loc>`, `<lastmod>` (ISO-8601). `changefreq`/`priority` are optional
- Regeneration cadence: nightly via script in `/scripts/generate-sitemaps.py`
