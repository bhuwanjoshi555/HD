"""Run after npm run build. Checks generated pages without network access."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
import csv
import hashlib
import json
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
BUILD = ROOT / ".next/server/app"
BASE = "https://www.himalayandispatch.com"

class Page(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.links, self.canonical, self.images, self.ld, self.robots = [], [], [], [], []
        self.ids, self.meta = set(), {}
        self.h1, self.script, self.buf = 0, False, ""
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            self.ids.add(a["id"])
        if tag == "a" and a.get("href"):
            self.links.append(a["href"])
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical.append(a.get("href"))
        if tag == "meta":
            self.meta[a.get("name") or a.get("property")] = a.get("content")
            if a.get("name") == "robots":
                self.robots.append(a.get("content", ""))
        if tag == "h1":
            self.h1 += 1
        if tag == "img":
            self.images.append(a)
        if tag == "script" and a.get("type") == "application/ld+json":
            self.script, self.buf = True, ""

    def handle_data(self, data):
        if self.script:
            self.buf += data

    def handle_endtag(self, tag):
        if tag == "script" and self.script:
            self.ld.append(json.loads(self.buf))
            self.script = False

paths = ["/", "/about", "/contact", "/corrections", "/editorial-policy", "/privacy"]
paths += ["/" + str(p.relative_to(BUILD)).removesuffix(".html") for p in (BUILD / "articles").glob("*.html")]
paths += ["/" + str(p.relative_to(BUILD)).removesuffix(".html") for p in (BUILD / "category").glob("*.html")]
assert len(paths) >= 17, "Expected all current pages in the production build"
with (ROOT / "IMAGE-COPYRIGHT-REGISTER.csv").open(encoding="utf-8-sig") as stream:
    credits = {row["File"]: row for row in csv.DictReader(stream)}
seen_image_schema = set()
sources = {p: (BUILD / ("index.html" if p == "/" else p[1:] + ".html")).read_text() for p in paths}
pages = {p: Page(s) for p, s in sources.items()}
expected = {p: BASE + (p if p != "/" else "") for p in paths}
for path, page in pages.items():
    assert [u.rstrip("/") for u in page.canonical] == [expected[path]], (path, page.canonical)
    assert page.h1 == 1 and "main-content" in page.ids, path
    assert page.meta.get("description") and page.meta.get("og:image"), path
    assert page.meta.get("og:url", "").rstrip("/") == expected[path], path
    assert all("noindex" not in value for value in page.robots), path
    for img in page.images:
        assert img.get("alt") and img.get("width") and img.get("height"), (path, img)
        src = img["src"]
        assert src.startswith("/images/") and (ROOT / ("public" + src)).is_file(), (path, src)
    for href in page.links:
        u = urlsplit(href)
        if u.scheme or u.netloc:
            continue
        target = u.path or path
        assert target in pages, (path, href)
        assert not u.fragment or u.fragment in pages[target].ids, (path, href)
    if path.startswith("/articles/"):
        assert len(page.ld) == 2, path
        assert page.ld[0]["author"]["url"].endswith("/about#editorial-desk"), path
        article_schema = page.ld[0]
        images = article_schema["image"] + article_schema["associatedMedia"]
        for image in images:
            src = urlsplit(image["contentUrl"]).path
            row = credits[src]
            seen_image_schema.add(src)
            assert image["@type"] == "ImageObject" and image["url"] == image["contentUrl"], (path, src)
            assert image["name"] == row["Source title"], src
            assert image["creditText"] == row["Credit"], src
            assert image["license"] == row["Licence URL"] and image["acquireLicensePage"] == row["Source and licence record"], src
            assert (image["width"], image["height"]) == (int(row["Width"]), int(row["Height"])), src
            if "Public domain" in row["Licence"]:
                assert "copyrightNotice" not in image, src
            else:
                assert image["copyrightNotice"].startswith("© "), src
            if "credited rights holder" in row["Credit"] or "© Auckland Museum" in row["Credit"]:
                assert "creator" not in image, src
            else:
                assert image["creator"]["name"] == row["Credit"], src
                assert image["creator"]["@type"] in ("Person", "Organization"), src
            if src == "/images/kedartal-thalay-sagar-2008.webp":
                assert image["copyrightNotice"] == "© 2008 Kailas98", src
        assert set(urlsplit(image["contentUrl"]).path for image in images) <= {i["src"] for i in page.images}, path
        assert "related-heading" in page.ids, path
        assert len({u for u in page.links if u.startswith("/articles/") and u != path}) >= 2, path
        assert "In this article" not in sources[path], path
        assert "Photo details" in sources[path], path

home_articles = {u for u in pages["/"].links if u.startswith("/articles/")}
all_articles = {p for p in paths if p.startswith("/articles/")}
# Homepage is one featured article plus up to six from each category; CSS shows four on mobile/tablet.
featured = next(u for u in pages["/"].links if u in all_articles)
expected_home = {featured}
for path, page in pages.items():
    if path.startswith("/category/"):
        ordered = list(dict.fromkeys(u for u in page.links if u in all_articles and u != featured))
        expected_home.update(ordered[:6])
assert home_articles == expected_home, (home_articles, expected_home)
assert "home-image-credit" not in sources["/"]
xml = ET.parse(BUILD / "sitemap.xml.body")
locs = {el.text.rstrip("/") for el in xml.iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")}
assert locs == set(expected.values()), locs
assert BASE + "/sitemap.xml" in (BUILD / "robots.txt.body").read_text()
not_found = Page((BUILD / "_not-found.html").read_text())
assert any("noindex" in value for value in not_found.robots) and not any("index, follow" in value for value in not_found.robots)
assert not not_found.canonical
verified_images = 0
with (ROOT / "IMAGE-COPYRIGHT-REGISTER.csv").open(encoding="utf-8-sig") as stream:
    for row in csv.DictReader(stream):
        if not row["Local SHA-256"]:
            continue
        image = ROOT / ("public" + row["File"])
        assert hashlib.sha256(image.read_bytes()).hexdigest() == row["Local SHA-256"], image
        verified_images += 1

assert seen_image_schema == {src for src, row in credits.items() if row["Licence"].startswith(("CC ", "Public domain"))}, seen_image_schema
# The Changabang illustration is an original inline schematic, not an editorial photo.
changabang_path = "/articles/changabang-1974-first-ascent"
assert changabang_path in pages
assert "changabang-map-title" in pages[changabang_path].ids
assert "changabang-map-desc" in pages[changabang_path].ids
assert "Replay ascent" in sources[changabang_path]
assert "not a topographic or navigational map" in sources[changabang_path]
assert all("changabang-map-title" not in page.ids for path, page in pages.items() if path != changabang_path)
print(f"PASS: image schema checked for all {len(seen_image_schema)} registered licensed/public-domain editorial images.")
print(f"PASS: {len(paths)} pages; {len(all_articles)} articles; {len(home_articles)} homepage article links; {verified_images} image hashes.")
print("Canonical URLs, descriptions, social metadata, internal links and fragments, image dimensions, article structured data, sitemap, robots and 404 passed.")
print("Static verification only: not a browser or Google's indexing/AdSense approval test.")
