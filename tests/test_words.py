from words import count_words


def test_count_words_counts_whitespace_separated_words() -> None:
    assert count_words("the quick brown fox") == 4


def test_count_words_of_empty_text_is_zero() -> None:
    assert count_words("") == 0


def test_count_words_ignores_repeated_whitespace() -> None:
    assert count_words("  one \t two\n\nthree  ") == 3
