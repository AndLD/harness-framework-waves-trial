import re


def to_title_case(text: str) -> str:
    return re.sub(r"\S+", lambda m: m.group(0).capitalize(), text)


def to_snake_case(text: str) -> str:
    return "_".join(text.lower().split())
