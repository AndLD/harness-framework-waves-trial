from casing import to_title_case


def test_to_title_case_capitalises_each_word() -> None:
    assert to_title_case("the quick brown fox") == "The Quick Brown Fox"


def test_to_title_case_lowers_the_rest_of_each_word() -> None:
    assert to_title_case("hELLO wORLD") == "Hello World"


def test_to_title_case_keeps_the_spacing() -> None:
    assert to_title_case("  one \t two\n") == "  One \t Two\n"


def test_to_title_case_of_empty_text_is_empty() -> None:
    assert to_title_case("") == ""
