# Catalogue

The functions of the trial project, one line each, under the heading of their area.

## slugs

- `slugify(title)`: turns a title into a lowercase, hyphenated slug (`src/slugs.py`).
- `slug_with_date(title: str, date: str) -> str`: the date, a hyphen and the slug of a title (`src/slugs.py`).


## words

- `count_words(text: str) -> int`: the number of whitespace-separated words of a text, 0 for an empty text.

## casing

- `to_title_case(text: str) -> str`: each word of a text with its first letter upper case and the rest lower case, the spacing kept.
- `to_snake_case(text: str) -> str`: the words of a text in lower case, joined by one underscore.


## rates


## numbers

- `clamp(value: float, low: float, high: float) -> float`: the value kept between the two limits (a value below `low` gives `low`, one above `high` gives `high`).

## palindromes


## reversal

- `reverse_words(text: str) -> str`: the words of a text in the opposite order, joined by one space (`src/reversal.py`).


## identifiers


## taxes


## statistics


