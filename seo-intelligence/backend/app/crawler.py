import asyncio
import urllib.robotparser

from collections import deque
from urllib.parse import urljoin, urlparse, urlunparse

import httpx
from bs4 import BeautifulSoup


BASE_URL = "https://gogemai.com"
ALLOWED_HOSTS = {"gogemai.com", "www.gogemai.com"}
USER_AGENT = "GogemaiSEOIntelligence/0.1"


def normalize_url(url: str) -> str:
    parsed = urlparse(url)

    return urlunparse((
        parsed.scheme,
        parsed.netloc,
        parsed.path or "/",
        "",
        "",
        "",
    ))


def is_allowed_url(url: str) -> bool:
    parsed = urlparse(url)

    return (
        parsed.scheme in {"http", "https"}
        and parsed.hostname in ALLOWED_HOSTS
    )


async def load_robots(client: httpx.AsyncClient):
    robots_url = urljoin(BASE_URL, "/robots.txt")
    response = await client.get(robots_url)

    if response.status_code >= 500:
        raise RuntimeError(
            f"Could not safely verify robots.txt: HTTP {response.status_code}"
        )

    parser = urllib.robotparser.RobotFileParser()
    parser.set_url(robots_url)

    if response.status_code == 200:
        parser.parse(response.text.splitlines())
    else:
        parser.parse([])

    return parser


async def crawl_website(max_pages: int = 20):
    queue = deque([BASE_URL])
    visited = set()
    pages = []
    errors = []

    async with httpx.AsyncClient(
        headers={"User-Agent": USER_AGENT},
        timeout=15,
        follow_redirects=False,
    ) as client:

        robots = await load_robots(client)

        while queue and len(pages) < max_pages:
            url = queue.popleft()
            url = normalize_url(url)

            if url in visited:
                continue

            visited.add(url)

            if not robots.can_fetch(USER_AGENT, url):
                errors.append({
                    "url": url,
                    "reason": "Blocked by robots.txt",
                })
                continue

            try:
                response = await client.get(url)

                if response.status_code in {301, 302, 303, 307, 308}:
                    location = response.headers.get("location")

                    if location:
                        redirect_url = normalize_url(
                            urljoin(url, location)
                        )

                        if is_allowed_url(redirect_url):
                            queue.append(redirect_url)

                    pages.append({
                        "url": url,
                        "status_code": response.status_code,
                        "redirect_to": location,
                    })

                    await asyncio.sleep(0.5)
                    continue

                content_type = response.headers.get(
                    "content-type", ""
                ).lower()

                if "text/html" not in content_type:
                    pages.append({
                        "url": url,
                        "status_code": response.status_code,
                        "content_type": content_type,
                        "note": "Not an HTML page",
                    })

                    await asyncio.sleep(0.5)
                    continue

                soup = BeautifulSoup(response.text, "html.parser")

                title_tag = soup.find("title")
                title = (
                    title_tag.get_text(strip=True)
                    if title_tag else None
                )

                description_tag = soup.find(
                    "meta",
                    attrs={"name": "description"},
                )

                description = (
                    description_tag.get("content", "").strip()
                    if description_tag else None
                )

                canonical_tag = soup.find(
                    "link",
                    rel=lambda value: value and "canonical" in value,
                )

                canonical = (
                    urljoin(url, canonical_tag.get("href"))
                    if canonical_tag and canonical_tag.get("href")
                    else None
                )

                headings = [
                    heading.get_text(" ", strip=True)
                    for heading in soup.find_all("h1")
                ]

                robots_tag = soup.find(
                    "meta",
                    attrs={"name": "robots"},
                )

                robots_directives = (
                    robots_tag.get("content", "")
                    if robots_tag else None
                )

                internal_links = set()

                for anchor in soup.find_all("a", href=True):
                    link = normalize_url(
                        urljoin(url, anchor["href"])
                    )

                    if (
                        is_allowed_url(link)
                        and link not in visited
                    ):
                        internal_links.add(link)

                for link in sorted(internal_links):
                    if link not in queue:
                        queue.append(link)

                pages.append({
                    "url": url,
                    "status_code": response.status_code,
                    "title": title,
                    "title_length": len(title) if title else 0,
                    "meta_description": description,
                    "description_length": (
                        len(description) if description else 0
                    ),
                    "canonical": canonical,
                    "h1_headings": headings,
                    "h1_count": len(headings),
                    "robots_directives": robots_directives,
                    "internal_links_found": len(internal_links),
                })

            except httpx.HTTPError as exc:
                errors.append({
                    "url": url,
                    "reason": str(exc),
                })

            await asyncio.sleep(0.5)

    return {
        "website": BASE_URL,
        "pages_crawled": len(pages),
        "errors_count": len(errors),
        "pages": pages,
        "errors": errors,
    }
