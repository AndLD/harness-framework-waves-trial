from palindromes import is_palindrome, is_palindrome_loose


def test_is_palindrome_true_for_text_that_reads_the_same_both_ways() -> None:
    assert is_palindrome("racecar") is True


def test_is_palindrome_false_for_text_that_reads_differently() -> None:
    assert is_palindrome("python") is False


def test_is_palindrome_of_empty_text_is_true() -> None:
    assert is_palindrome("") is True


def test_is_palindrome_is_case_and_space_sensitive() -> None:
    assert is_palindrome("Racecar") is False
    assert is_palindrome("race car") is False


def test_is_palindrome_loose_ignores_case_and_spaces() -> None:
    assert is_palindrome_loose("Race Car") is True
    assert is_palindrome_loose("A man a plan a canal Panama") is True


def test_is_palindrome_loose_false_for_text_that_reads_differently() -> None:
    assert is_palindrome_loose("Hello World") is False
