from slugs import slug_with_date, slugify


def test_slugify_lowercases_and_hyphenates() -> None:
    assert slugify("Hello World") == "hello-world"


def test_slugify_collapses_runs_of_other_characters() -> None:
    assert slugify("  Hello,   World!!  ") == "hello-world"


def test_slugify_has_no_hyphen_at_the_ends() -> None:
    assert slugify("--Title--") == "title"


def test_slug_with_date_puts_the_date_before_the_slug() -> None:
    assert slug_with_date("Hello World", "2026-12-26") == "2026-12-26-hello-world"
