const display = document.getElementById("result");
const buttons = document.querySelectorAll(".calc-btn");

function clearDisplay() {
  display.value = "0";
}

function getCurrentValue() {
  return display.value === "Error" ? "0" : display.value;
}

function appendDigit(current, value) {
  display.value = current === "0" ? value : current + value;
}

function appendOperator(current, value) {
  display.value += value;
}

const isDigit = (value) => /^\d+$/.test(value);

const isOperator = (value) => ["+", "-", "x", "/", "%"].includes(value);

function appendInput(value) {
  let current = getCurrentValue();

  if (isDigit(value)) {
    appendDigit(current, value);
  }

  if (isOperator(value)) {
    appendOperator(current, value);
  }
}

function calculateResult() {
  const expression = display.value;
  const normalized = expression.replaceAll("x", "*");

  const result = new Function(`"use strict"; return (${normalized})`)();
  display.value = result;
}

function handleInput(value) {
  switch (value) {
    case "AC":
      clearDisplay();
      break;
    case "delete":
      break;
    case "=":
      calculateResult();
      break;
    case "+/-":
      break;
    default:
      appendInput(value);
      break;
  }
}

buttons.forEach((b) => {
  b.addEventListener("click", () => {
    handleInput(b.value);
  });
});
