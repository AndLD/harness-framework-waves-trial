import re


def slugify(title: str) -> str:
    """Return a lowercase, hyphenated slug of a title."""
    return re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
