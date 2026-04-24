from app import add, multiply, subtract


def test_add() -> None:
    assert add(10, 5) == 15


def test_subtract() -> None:
    assert subtract(10, 5) == 5


def test_multiply() -> None:
    assert multiply(10, 5) == 50
