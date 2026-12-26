from reversal import reverse_words


def test_reverse_words_reverses_the_order_of_the_words() -> None:
    assert reverse_words("the quick brown fox") == "fox brown quick the"


def test_reverse_words_of_one_word_is_that_word() -> None:
    assert reverse_words("alone") == "alone"


def test_reverse_words_of_empty_text_is_empty() -> None:
    assert reverse_words("") == ""


def test_reverse_words_joins_with_one_space() -> None:
    assert reverse_words("  one \t two\n\nthree  ") == "three two one"
