"""Run after npm run build. Checks generated pages without network access."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
import csv
import sys
import hashlib
import json
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
STATIC_EXPORT = "--export" in sys.argv
BUILD = ROOT / ("out" if STATIC_EXPORT else ".next/server/app")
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

paths = ["/", "/about", "/contact", "/corrections", "/editorial-policy", "/privacy", "/terms"]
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
    assert "/terms" in page.links, (path, "Missing footer Terms link")
    assert [u.rstrip("/") for u in page.canonical] == [expected[path]], (path, page.canonical)
    assert page.h1 == 1 and "main-content" in page.ids, path
    assert page.meta.get("description") and page.meta.get("og:image"), path
    assert page.meta.get("og:url", "").rstrip("/") == expected[path], path
    assert all("noindex" not in value for value in page.robots), path
    for img in page.images:
        assert img.get("alt") and img.get("width") and img.get("height"), (path, img)
        src = img["src"]
        assert src.startswith("/images/") and ((BUILD / src.lstrip("/")) if STATIC_EXPORT else (ROOT / ("public" + src))).is_file(), (path, src)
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
            assert image.get("license", "") == row["Licence URL"] and image.get("acquireLicensePage", "") == row["Source and licence record"], src
            assert (image["width"], image["height"]) == (int(row["Width"]), int(row["Height"])), src
            if "Public domain" in row["Licence"] or not row["Licence URL"] or row["Licence"] == "PIB copyright policy":
                assert "copyrightNotice" not in image, src
            else:
                assert image["copyrightNotice"].startswith("© "), src
            if not row["Licence URL"] or row["Licence"] == "PIB copyright policy" or "credited rights holder" in row["Credit"] or "© Auckland Museum" in row["Credit"]:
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
# Listing cards expose all attribution in a native disclosure, collapsed initially.
class CardCreditAudit(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.cards = []
        self.card = None
        self.in_credit = False
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        classes = a.get("class", "").split()
        if tag == "figure" and "card-figure" in classes:
            assert self.card is None
            self.card = {"image": None, "links": [], "text": "", "details": 0, "summary": 0, "content": 0}
        if self.card is None:
            return
        if tag == "img":
            self.card["image"] = a["src"]
        if tag == "details" and "card-credit-disclosure" in classes:
            assert "open" not in a
            self.in_credit = True
            self.card["details"] += 1
        if self.in_credit:
            if tag == "summary":
                self.card["summary"] += 1
            if tag == "div" and "card-credit-content" in classes:
                self.card["content"] += 1
            if tag == "a" and a.get("href"):
                self.card["links"].append(a["href"])

    def handle_data(self, data):
        if self.in_credit and self.card is not None:
            self.card["text"] += data

    def handle_endtag(self, tag):
        if tag == "details":
            self.in_credit = False
        if tag == "figure" and self.card is not None:
            self.cards.append(self.card)
            self.card = None

for path in ["/"] + [p for p in paths if p.startswith("/category/")]:
    cards = CardCreditAudit(sources[path]).cards
    assert len(cards) == len({u for u in pages[path].links if u in all_articles}), path
    for card in cards:
        assert card["details"] == card["summary"] == card["content"] == 1, (path, card)
        row = credits[card["image"]]
        if row["Source and licence record"]:
            assert row["Source and licence record"] in card["links"], (path, card)
        if row["Licence URL"]:
            assert row["Licence URL"] in card["links"], (path, card)
        assert row["Credit"] in card["text"] and row["Source title"] in card["text"], (path, card)
        assert row["Licence"] in card["text"], (path, card)
        assert "Photo credit" in card["text"] or "Map credit" in card["text"], (path, card)
assert all('class="card-credit-disclosure"' not in sources[p] for p in all_articles)
xml = ET.parse(BUILD / ("sitemap.xml" if STATIC_EXPORT else "sitemap.xml.body"))
locs = {el.text.rstrip("/") for el in xml.iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")}
assert locs == set(expected.values()), locs
assert BASE + "/sitemap.xml" in (BUILD / ("robots.txt" if STATIC_EXPORT else "robots.txt.body")).read_text()
not_found = Page((BUILD / ("404.html" if STATIC_EXPORT else "_not-found.html")).read_text())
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

assert seen_image_schema == {src for src, row in credits.items() if row["Licence"].startswith(("CC ", "Public domain")) or row["Licence"] == "PIB copyright policy"}, seen_image_schema
# The Changabang illustration is an original inline schematic, not an editorial photo.
changabang_path = "/articles/changabang-1974-first-ascent"
assert changabang_path in pages
assert "changabang-map-title" in pages[changabang_path].ids
assert "changabang-map-desc" in pages[changabang_path].ids
assert "Replay ascent" in sources[changabang_path]
assert "not a topographic or navigational map" in sources[changabang_path]
assert all("changabang-map-title" not in page.ids for path, page in pages.items() if path != changabang_path)
everest_path = "/articles/everest-1953-first-ascent"
assert "everest-1953-map-title" in pages[everest_path].ids
assert "everest-1953-map-desc" in pages[everest_path].ids
assert "Replay ascent" in sources[everest_path]
assert "1953 ascent route" in sources[everest_path]
assert "numbered-route-stages" in sources[everest_path]
assert "not a topographic or navigational map" in sources[everest_path]
assert all("everest-1953-map-title" not in page.ids for path, page in pages.items() if path != everest_path)
annapurna_path = "/articles/annapurna-1950-first-8000er"
assert "annapurna-1950-map-title" in pages[annapurna_path].ids
assert "annapurna-1950-map-desc" in pages[annapurna_path].ids
assert "Replay ascent" in sources[annapurna_path]
assert "1950 ascent route" in sources[annapurna_path]
assert "numbered-route-stages" in sources[annapurna_path]
assert "not a topographic or navigational map" in sources[annapurna_path]
assert all("annapurna-1950-map-title" not in page.ids for path, page in pages.items() if path != annapurna_path)
nanda_path = "/articles/nanda-devi-1936-first-ascent"
assert "nanda-devi-1936-map-title" in pages[nanda_path].ids
assert "nanda-devi-1936-map-desc" in pages[nanda_path].ids
assert "Replay ascent" in sources[nanda_path]
assert "1936 ascent route" in sources[nanda_path]
assert "numbered-route-stages" in sources[nanda_path]
assert "not a topographic or navigational map" in sources[nanda_path]
assert all("nanda-devi-1936-map-title" not in page.ids for path, page in pages.items() if path != nanda_path)
unsoeld_path = "/articles/nanda-devi-unsoeld-1976"
assert "nanda-devi-1976-map-title" in pages[unsoeld_path].ids
assert "nanda-devi-1976-map-desc" in pages[unsoeld_path].ids
assert "1976 route completed by the summit team" in sources[unsoeld_path]
assert "numbered-route-stages" in sources[unsoeld_path]
assert "not a topographic or navigational map" in sources[unsoeld_path]
assert all("nanda-devi-1976-map-title" not in page.ids for path, page in pages.items() if path != unsoeld_path)
# Inspect HTML markup only, since the client bundle can contain source-code strings.
assert '<button type="button" class="changabang-map-replay"' not in sources[unsoeld_path]
moran_path = "/articles/martin-moran-nanda-devi-east-2019"
assert "moran-2019-map-title" in pages[moran_path].ids
assert "moran-2019-map-desc" in pages[moran_path].ids
assert "expedition-geography-details" in sources[moran_path]
assert "No exact climbing route or avalanche location is plotted" in sources[moran_path]
assert all("moran-2019-map-title" not in page.ids for path, page in pages.items() if path != moran_path)
assert '<button type="button" class="changabang-map-replay"' not in sources[moran_path]
dkd_path = "/articles/draupadi-ka-danda-ii-avalanche-2022"
assert "dkd-2022-map-title" in pages[dkd_path].ids
assert "dkd-2022-map-desc" in pages[dkd_path].ids
assert "expedition-geography-details" in sources[dkd_path]
assert "No exact climbing route or avalanche location is plotted" in sources[dkd_path]
assert "10.3389/frwa.2022.874240" in sources[dkd_path]
assert all("dkd-2022-map-title" not in page.ids for path, page in pages.items() if path != dkd_path)
assert '<button type="button" class="changabang-map-replay"' not in sources[dkd_path]
kobusch_path = "/articles/jost-kobusch-everest-west-ridge-backpack"
assert "kobusch-west-map-title" in pages[kobusch_path].ids
assert "kobusch-west-map-desc" in pages[kobusch_path].ids
assert "Intended route · not completed" in sources[kobusch_path]
assert "not a topographic or navigational map" in sources[kobusch_path]
assert "numbered-route-stages" in sources[kobusch_path]
assert '<button type="button" class="changabang-map-replay"' not in sources[kobusch_path]
assert all("kobusch-west-map-title" not in page.ids for path, page in pages.items() if path != kobusch_path)
snapshot_path = "/articles/jost-kobusch-everest-winter-second-push-december-29"
assert "kobusch-elevation-chart" in sources[snapshot_path]
assert "not live tracking" in sources[snapshot_path]
assert "approximate camp elevation reported by the ground team, not a satellite fix" in sources[snapshot_path]
assert "6,400 m" in sources[snapshot_path] and "6,087 m" in sources[snapshot_path]
assert "kobusch-pitches-tent-at-6400m-on-third-day-of-everest-push" in sources[snapshot_path]
assert pages[snapshot_path].ld[0]["datePublished"] == "2026-12-29"
assert pages[snapshot_path].ld[0]["dateModified"] == "2027-01-02"
assert pages[snapshot_path].meta.get("og:image", "").endswith("/images/lho-la-2007.webp")
assert pages["/articles/jost-kobusch-everest-winter-descent-january-2027"].meta.get("og:image", "").endswith("/images/jost-kobusch-2017.webp")
assert "kobusch-west-map-title" not in pages[snapshot_path].ids
broad_path = "/articles/broad-peak-winter-2026-27"
assert "broad-peak-winter-map-title" in pages[broad_path].ids
assert "broad-peak-winter-map-desc" in pages[broad_path].ids
assert "Established route · not expedition progress" in sources[broad_path]
assert "not a topographic or navigational map" in sources[broad_path]
assert "No winter camp locations or GPS tracks are plotted" in sources[broad_path]
assert "cknp-guidebook.pdf" in sources[broad_path]
assert '<button type="button" class="changabang-map-replay"' not in sources[broad_path]
assert all("broad-peak-winter-map-title" not in page.ids for path, page in pages.items() if path != broad_path)
kedar_path = "/articles/kedartal-trek-avalanche-uttarkashi"
assert "kedartal-map-title" in pages[kedar_path].ids
assert "kedartal-map-desc" in pages[kedar_path].ids
assert "Gangotri to the glacial lake" in sources[kedar_path]
assert "not a topographic or navigational map" in sources[kedar_path]
assert "no accident location or movements of the October party are plotted" in sources[kedar_path]
assert "kedar-ganga-valley" in sources[kedar_path]
assert '<button type="button" class="changabang-map-replay"' not in sources[kedar_path]
assert all("kedartal-map-title" not in page.ids for path, page in pages.items() if path != kedar_path)
gangapurna_path = "/articles/gangapurna-west-japanese-climbers-die"
assert "gangapurna-2026-map-title" in pages[gangapurna_path].ids
assert "gangapurna-2026-map-desc" in pages[gangapurna_path].ids
assert "expedition-geography-details" in sources[gangapurna_path]
assert "No exact climbing route or accident location is plotted" in sources[gangapurna_path]
assert "10.1029/2020JG005751" in sources[gangapurna_path]
assert '<button type="button" class="changabang-map-replay"' not in sources[gangapurna_path]
assert all("gangapurna-2026-map-title" not in page.ids for path, page in pages.items() if path != gangapurna_path)
manaslu_path = "/articles/manaslu-season-cancelled-autumn-2026"
assert "manaslu-2026-map-title" in pages[manaslu_path].ids
assert "manaslu-2026-map-desc" in pages[manaslu_path].ids
assert "Standard route · historical reference" in sources[manaslu_path]
assert "No accident location or team track is plotted" in sources[manaslu_path]
assert "MANA22318/2022" in sources[manaslu_path]
assert "MANA21309/2021" in sources[manaslu_path]
assert "numbered-route-stages" in sources[manaslu_path]
assert '<button type="button" class="changabang-map-replay"' not in sources[manaslu_path]
assert all("manaslu-2026-map-title" not in page.ids for path, page in pages.items() if path != manaslu_path)
everest26_path = "/articles/everest-2026-record-season"
assert "everest-2026-map-title" in pages[everest26_path].ids
assert "everest-2026-map-desc" in pages[everest26_path].ids
assert "everest-2026-summit-chart" in pages[everest26_path].ids
assert "not actual ski descent tracks" in sources[everest26_path]
assert "omitted dates are not zero counts" in sources[everest26_path]
assert "the-70th-anniversary-of-the-first-ascent-of-lhotse" in sources[everest26_path]
assert all("everest-2026-map-title" not in page.ids for path, page in pages.items() if path != everest26_path)
karakoram_path = "/articles/karakoram-climbing-season-2026-k2-gasherbrum-new-routes"
assert "karakoram-2026-map-title" in pages[karakoram_path].ids
assert "karakoram-2026-detail-title" in pages[karakoram_path].ids
assert "kk26-results" in sources[karakoram_path]
assert "No political borders or climbing lines are plotted" in sources[karakoram_path]
assert "1938%20Karakoram%20Nomenclature" in sources[karakoram_path]
assert "Gasherbrum I reports differ" in sources[karakoram_path]
assert all("karakoram-2026-map-title" not in page.ids for path, page in pages.items() if path != karakoram_path)
india26_path = "/articles/indian-mountaineering-2026-first-ascents-expeditions"
assert "india-2026-map-title" in pages[india26_path].ids
assert "india-2026-map-desc" in pages[india26_path].ids
assert "ind26-regions" in sources[india26_path]
assert "not an individual first ascent" in sources[india26_path]
assert "13201214232" in sources[india26_path]
assert "No political boundaries or climbing routes are shown" in sources[india26_path]
assert all("india-2026-map-title" not in page.ids for path, page in pages.items() if path != india26_path)
purja_path = "/articles/nirmal-purja-killed-broad-peak-avalanche"
assert "purja-2019-west-title" in pages[purja_path].ids
assert "purja-2019-east-title" in pages[purja_path].ids
assert "np19-phase-list" in sources[purja_path]
assert "Dhaulagiri and Manaslu were revisited in 2021" in sources[purja_path]
assert "not GPS traces, climbing lines, accident locations" in sources[purja_path]
assert "8000ers-mainmenu-205.html" in sources[purja_path]
assert all("purja-2019-west-title" not in page.ids for path, page in pages.items() if path != purja_path)
avalanche_path = "/articles/himalayan-avalanche-crisis-december-2026"
assert "avalanche-2026-map-title" in pages[avalanche_path].ids
assert "avalanche-2026-map-desc" in pages[avalanche_path].ids
assert "av26-warning-panel" in sources[avalanche_path]
assert "Not a live hazard map or forecast" in sources[avalanche_path]
assert "above 2,900 m" in sources[avalanche_path]
assert "district headquarters" in sources[avalanche_path]
assert all("avalanche-2026-map-title" not in page.ids for path, page in pages.items() if path != avalanche_path)
if STATIC_EXPORT:
    assert all(p.stat().st_size <= 25 * 1024**2 for p in BUILD.rglob("*") if p.is_file())
    assert sum(p.is_file() for p in BUILD.rglob("*")) <= 20000
    assert "/category/summit-classics /category/mountain-chronicles 301" in (BUILD / "_redirects").read_text()
    print("PASS: Cloudflare export asset limits, legacy redirect and public output verified.")
print(f"PASS: image schema checked for all {len(seen_image_schema)} registered editorial images (including the official PIB relief photograph).")
print(f"PASS: {len(paths)} pages; {len(all_articles)} articles; {len(home_articles)} homepage article links; {verified_images} image hashes.")
print("Canonical URLs, descriptions, social metadata, internal links and fragments, image dimensions, article structured data, sitemap, robots and 404 passed.")
print("Static verification only: not a browser or Google's indexing/AdSense approval test.")
