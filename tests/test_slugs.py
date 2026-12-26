from slugs import slugify


def test_slugify_lowercases_and_hyphenates() -> None:
    assert slugify("Hello World") == "hello-world"


def test_slugify_collapses_runs_of_other_characters() -> None:
    assert slugify("  Hello,   World!!  ") == "hello-world"


def test_slugify_has_no_hyphen_at_the_ends() -> None:
    assert slugify("--Title--") == "title"
