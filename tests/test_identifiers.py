from identifiers import to_camel_case


def test_to_camel_case_lowers_the_first_word() -> None:
    assert to_camel_case("The Quick Brown Fox") == "theQuickBrownFox"


def test_to_camel_case_capitalises_each_next_word() -> None:
    assert to_camel_case("make it work") == "makeItWork"


def test_to_camel_case_of_one_word_is_lower_case() -> None:
    assert to_camel_case("Hello") == "hello"


def test_to_camel_case_of_an_empty_text_is_empty() -> None:
    assert to_camel_case("   ") == ""
