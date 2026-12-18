"""Read-only smoke test of public KU Walk links, including duplicated query keys."""
import json
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from urllib.parse import parse_qs, urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener, urlopen
from urllib.error import HTTPError

PRIMARY = "https://ku-walk.com"
LINK = "/?view=ku-sci-east-board&daejabo=2082355"
NAKS = "/?region=nakseongdae"
ALIASES = ("www.ku-walk.com", *sys.argv[1:])


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


class Metadata(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = {}
        self.title = ""
        self.json_ld = []
        self.capture = None

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if tag == "title":
            assert "data-i18n" not in data, "The search title must stay in Korean"
            self.capture = "title"
        if tag == "script" and data.get("type") == "application/ld+json":
            self.capture = "json"
        if tag == "meta":
            if data.get("name") == "description":
                assert "data-i18n-content" not in data, "The search description must stay in Korean"
            self.links[data.get("property") or data.get("name")] = data.get("content")
        if tag == "link" and data.get("rel") == "canonical":
            self.links["canonical"] = data.get("href")

    def handle_data(self, text):
        if self.capture == "title":
            self.title += text
        elif self.capture == "json":
            self.json_ld.append(json.loads(text))

    def handle_endtag(self, tag):
        if tag in ("title", "script"):
            self.capture = None


def check_search(meta):
    assert "고려대 산책" in meta.title and "고려대학교" in meta.title
    assert "3D" in meta.links["description"]
    assert "noindex" not in meta.links.get("robots", "").lower()
    entities = {item["@type"]: item for doc in meta.json_ld for item in doc.get("@graph", [])}
    for kind in ("WebSite", "VideoGame"):
        assert entities[kind]["url"] == PRIMARY + "/"
        assert entities[kind]["name"] == "고려대 산책"
    sitemap = PRIMARY + "/sitemap.xml"
    with urlopen(PRIMARY + "/robots.txt", timeout=20) as response:
        assert "Sitemap: " + sitemap in response.read().decode().splitlines()
    with urlopen(sitemap, timeout=20) as response:
        urls = {node.text for node in ET.parse(response).iterfind(".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc")}
    sources = PRIMARY + "/data-sources.html"
    assert {PRIMARY + "/", sources} <= urls
    with urlopen(sources, timeout=20) as response:
        info = Metadata()
        info.feed(response.read().decode())
        assert info.links["canonical"] == sources and "고려대 산책" in info.title
    print("Korean search metadata, structured data, robots.txt and sitemap OK")


def check_target(location, path):
    url = urlsplit(location)
    expected = urlsplit(PRIMARY + path)
    # CloudFront can enumerate distinct query keys in a different order.
    assert (url.scheme, url.netloc, url.path) == (expected.scheme, expected.netloc, expected.path), location
    assert parse_qs(url.query, keep_blank_values=True) == parse_qs(expected.query, keep_blank_values=True), location


def check_regional_preview():
    # Check raw HTML without JavaScript, alternating regions to catch cache collisions.
    for path, regional in ((NAKS, True), ("/", False), ("/?view=naks-exit5", True), (LINK, False)):
        request = Request(PRIMARY + path, headers={"User-Agent": "Kakaotalk-scrap/1.0"})
        with urlopen(request, timeout=20) as response:
            assert response.url == PRIMARY + path
            html = response.read().decode()
        meta = Metadata()
        meta.feed(html)
        canonical = PRIMARY + (NAKS if regional else "/")
        title = "낙성대 산책" if regional else "고려대 산책"
        assert meta.links["canonical"] == meta.links["og:url"] == canonical
        assert meta.links["og:title"] == meta.links["twitter:title"] == title
        assert meta.links["og:image"] == meta.links["twitter:image"]
        assert title in meta.title and f'>{title}</h1>' in html
        assert ("naks-exit5-night" if regional else "ku-gate-night") in html
        if regional:
            assert "낙성대역" in meta.links["og:description"]
            assert meta.links["og:image"].startswith(PRIMARY + "/og-nakseongdae-")
            with urlopen(Request(meta.links["og:image"], method="HEAD"), timeout=20) as image:
                assert image.headers.get_content_type() == "image/jpeg"
    print("Regional social previews and startup artwork OK")


def main():
    with urlopen(PRIMARY + "/", timeout=20) as page:
        assert page.status == 200 and page.url == PRIMARY + "/", page.url
        meta = Metadata()
        meta.feed(page.read().decode())
    for key in ("canonical", "og:url"):
        assert meta.links[key] == PRIMARY + "/", (key, meta.links[key])
    for key in ("og:image", "twitter:image"):
        image = meta.links[key]
        assert image.startswith(PRIMARY + "/"), image
        with urlopen(Request(image, method="HEAD"), timeout=20) as response:
            assert response.headers.get_content_type().startswith("image/"), image
    print("Canonical and social preview metadata OK")
    check_regional_preview()
    check_search(meta)
    direct = build_opener(NoRedirect)
    for alias in ALIASES:
        for path in ("/", NAKS, LINK, "/data-sources.html?x=1&x=2&value=a%20b%26c", "/assets/test.js"):
            source = "https://" + alias + path
            try:
                with direct.open(source, timeout=20):
                    raise AssertionError("Missing redirect from " + source)
            except HTTPError as error:
                if error.code != 301:
                    raise
                check_target(error.headers["Location"], path)
                error.close()
        with urlopen("http://" + alias + LINK, timeout=20) as page:
            check_target(page.url, LINK)
        print(alias, "301 and HTTP deep links OK")


if __name__ == "__main__":
    main()
