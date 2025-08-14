#!/usr/bin/env python3

"""
Generate sitemap files and a sitemap index from a plaintext URL list.

Usage:
  python generate-sitemaps.py urls.txt https://www.tennisrecruiting.net /output/dir

- urls.txt: one absolute URL per line
- base_url: used only to validate URLs
- output dir: where sitemap-*.xml(.gz) and sitemap-index.xml will be written
"""

import sys, os, gzip, datetime
from urllib.parse import urlparse

MAX_URLS = 50000  # per sitemap
NS = 'http://www.sitemaps.org/schemas/sitemap/0.9'

def write_sitemap(urls, path):
    now = datetime.date.today().isoformat()
    with gzip.open(path, 'wt', encoding='utf-8') as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n')
        f.write(f'<urlset xmlns="{NS}">\n')
        for u in urls:
            f.write("  <url>\n")
            f.write(f"    <loc>{u}</loc>\n")
            f.write(f"    <lastmod>{now}</lastmod>\n")
            f.write("  </url>\n")
        f.write("</urlset>\n")

def write_index(parts, path):
    now = datetime.date.today().isoformat()
    with open(path, 'w', encoding='utf-8') as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n')
        f.write(f'<sitemapindex xmlns="{NS}">\n')
        for loc in parts:
            f.write("  <sitemap>\n")
            f.write(f"    <loc>{loc}</loc>\n")
            f.write(f"    <lastmod>{now}</lastmod>\n")
            f.write("  </sitemap>\n")
        f.write("</sitemapindex>\n")

def main():
    if len(sys.argv) != 4:
        print(__doc__)
        sys.exit(1)
    list_path, base_url, out_dir = sys.argv[1:4]
    os.makedirs(out_dir, exist_ok=True)
    # Load URLs
    with open(list_path, 'r', encoding='utf-8') as f:
        urls = [line.strip() for line in f if line.strip()]
    # Basic validation
    base_host = urlparse(base_url).netloc
    urls = [u for u in urls if urlparse(u).netloc == base_host]
    # Partition
    parts = []
    for i in range(0, len(urls), MAX_URLS):
        chunk = urls[i:i+MAX_URLS]
        part_name = f"sitemap-{i//MAX_URLS+1:04d}.xml.gz"
        part_path = os.path.join(out_dir, part_name)
        write_sitemap(chunk, part_path)
        parts.append(f"{base_url.rstrip('/')}/{part_name}")
    # Index
    write_index(parts, os.path.join(out_dir, "sitemap-index.xml"))
    print(f"Wrote {len(parts)} sitemap parts and sitemap-index.xml to {out_dir}")

if __name__ == "__main__":
    main()
