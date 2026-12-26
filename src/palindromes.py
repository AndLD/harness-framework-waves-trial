def is_palindrome(text: str) -> bool:
    return text == text[::-1]


def is_palindrome_loose(text: str) -> bool:
    return is_palindrome("".join(text.lower().split()))
