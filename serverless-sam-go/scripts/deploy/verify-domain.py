"""Read-only smoke test of public KU Walk links, including duplicated query keys."""
import sys
from html.parser import HTMLParser
from urllib.parse import parse_qs, urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener, urlopen
from urllib.error import HTTPError

PRIMARY = "https://ku-walk.com"
LINK = "/?view=ku-sci-east-board&daejabo=2082355"
ALIASES = ("www.ku-walk.com", *sys.argv[1:])


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


class Metadata(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = {}

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if tag == "meta":
            self.links[data.get("property") or data.get("name")] = data.get("content")
        if tag == "link" and data.get("rel") == "canonical":
            self.links["canonical"] = data.get("href")


def check_target(location, path):
    url = urlsplit(location)
    expected = urlsplit(PRIMARY + path)
    # CloudFront can enumerate distinct query keys in a different order.
    assert (url.scheme, url.netloc, url.path) == (expected.scheme, expected.netloc, expected.path), location
    assert parse_qs(url.query, keep_blank_values=True) == parse_qs(expected.query, keep_blank_values=True), location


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
    direct = build_opener(NoRedirect)
    for alias in ALIASES:
        for path in ("/", LINK, "/data-sources.html?x=1&x=2&value=a%20b%26c", "/assets/test.js"):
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
