from number_limits import clamp


def test_clamp_keeps_a_value_inside_the_limits() -> None:
    assert clamp(5.0, 0.0, 10.0) == 5.0


def test_clamp_raises_a_value_below_the_low_limit() -> None:
    assert clamp(-3.0, 0.0, 10.0) == 0.0


def test_clamp_lowers_a_value_above_the_high_limit() -> None:
    assert clamp(12.5, 0.0, 10.0) == 10.0


def test_clamp_keeps_a_value_on_a_limit() -> None:
    assert clamp(0.0, 0.0, 10.0) == 0.0
    assert clamp(10.0, 0.0, 10.0) == 10.0
