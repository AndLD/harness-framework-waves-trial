def to_camel_case(text: str) -> str:
    words = text.split()
    if not words:
        return ""
    return words[0].lower() + "".join(word.capitalize() for word in words[1:])


def to_kebab_case(text: str) -> str:
    return "-".join(text.lower().split())
