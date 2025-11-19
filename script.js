let display = document.getElementById("display");

// Insert values
function insert(value) {
  display.value += value;
}

// Clear display
function clearDisplay() {
  display.value = "";
}

// Delete last character
function backspace() {
  display.value = display.value.slice(0, -1);
}

// Factorial function
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

// Calculate result
function calculate() {
  try {
    let expression = display.value;

    // Replace π and e
    expression = expression.replace(/pi/g, "Math.PI");
    expression = expression.replace(/e/g, "Math.E");

    // Replace functions with Math equivalents
    expression = expression.replace(/sin/g, "Math.sin");
    expression = expression.replace(/cos/g, "Math.cos");
    expression = expression.replace(/tan/g, "Math.tan");
    expression = expression.replace(/log/g, "Math.log10");
    expression = expression.replace(/ln/g, "Math.log");
    expression = expression.replace(/sqrt/g, "Math.sqrt");

    // Evaluate expression
    display.value = eval(expression);

  } catch (error) {
    display.value = "Error";
  }
}

// Keyboard support
document.addEventListener("keydown", function (e) {
  if (/[0-9+\-*/().]/.test(e.key)) {
    insert(e.key);
  }
  if (e.key === "Enter") calculate();
  if (e.key === "Backspace") backspace();
});
