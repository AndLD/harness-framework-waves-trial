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


## identifiers

- `to_camel_case(text: str) -> str`: the words of a text joined in camel case, the first word lower case and each next word capitalised, no separators (`src/identifiers.py`).
- `to_kebab_case(text: str) -> str`: the words of a text lower case and joined with one hyphen (`src/identifiers.py`).

## numbers

- `clamp(value: float, low: float, high: float) -> float`: the value kept between the two limits (a value below `low` gives `low`, one above `high` gives `high`).

## palindromes

- `is_palindrome(text: str) -> bool`: true when the text equals its reverse (`src/palindromes.py`).
- `is_palindrome_loose(text: str) -> bool`: `is_palindrome` of the text in lower case without spaces (`src/palindromes.py`).

## reversal

- `reverse_words(text: str) -> str`: the words of a text in the opposite order, joined by one space (`src/reversal.py`).


## identifiers


## taxes


## statistics



## statistics

- `mean(values: list[float]) -> float`: the average of a list of numbers; an empty list raises `ValueError` (`src/statistics_helpers.py`).
