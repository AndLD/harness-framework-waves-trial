import re


def slugify(title: str) -> str:
    """Return a lowercase, hyphenated slug of a title."""
    return re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")


def slug_with_date(title: str, date: str) -> str:
    """Return the date, a hyphen and the slug of a title."""
    return f"{date}-{slugify(title)}"
