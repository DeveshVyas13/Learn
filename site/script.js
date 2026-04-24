function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function getNumbers() {
  const firstValue = Number(document.getElementById("first-number").value);
  const secondValue = Number(document.getElementById("second-number").value);
  return { firstValue, secondValue };
}

function showResult(text) {
  document.getElementById("result").textContent = text;
}

document.querySelectorAll("button[data-operation]").forEach((button) => {
  button.addEventListener("click", () => {
    const { firstValue, secondValue } = getNumbers();
    const operation = button.dataset.operation;

    if (operation === "add") {
      showResult(`${firstValue} + ${secondValue} = ${add(firstValue, secondValue)}`);
      return;
    }

    if (operation === "subtract") {
      showResult(
        `${firstValue} - ${secondValue} = ${subtract(firstValue, secondValue)}`
      );
      return;
    }

    showResult(
      `${firstValue} * ${secondValue} = ${multiply(firstValue, secondValue)}`
    );
  });
});
