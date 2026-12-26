import pytest

from statistics_helpers import mean


def test_mean_averages_the_values() -> None:
    assert mean([1.0, 2.0, 3.0, 4.0]) == 2.5


def test_mean_of_one_value_is_that_value() -> None:
    assert mean([7.0]) == 7.0


def test_mean_of_an_empty_list_raises_value_error() -> None:
    with pytest.raises(ValueError):
        mean([])
