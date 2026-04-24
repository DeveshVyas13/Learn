def add(a: int, b: int) -> int:
    return a + b


def subtract(a: int, b: int) -> int:
    return a - b


def multiply(a: int, b: int) -> int:
    return a * b


def main() -> None:
    first_number = 10
    second_number = 5

    print("Simple CI/CD Demo Project")
    print(f"Add: {first_number} + {second_number} = {add(first_number, second_number)}")
    print(
        f"Subtract: {first_number} - {second_number} = "
        f"{subtract(first_number, second_number)}"
    )
    print(
        f"Multiply: {first_number} * {second_number} = "
        f"{multiply(first_number, second_number)}"
    )


if __name__ == "__main__":
    main()
