from casing import to_snake_case, to_title_case


def test_to_title_case_capitalises_each_word() -> None:
    assert to_title_case("the quick brown fox") == "The Quick Brown Fox"


def test_to_title_case_lowers_the_rest_of_each_word() -> None:
    assert to_title_case("hELLO wORLD") == "Hello World"


def test_to_title_case_keeps_the_spacing() -> None:
    assert to_title_case("  one \t two\n") == "  One \t Two\n"


def test_to_title_case_of_empty_text_is_empty() -> None:
    assert to_title_case("") == ""


def test_to_snake_case_lowers_and_joins_words_with_underscores() -> None:
    assert to_snake_case("The Quick Brown Fox") == "the_quick_brown_fox"


def test_to_snake_case_joins_with_one_underscore_per_gap() -> None:
    assert to_snake_case("  one \t two\n") == "one_two"


def test_to_snake_case_of_empty_text_is_empty() -> None:
    assert to_snake_case("") == ""
