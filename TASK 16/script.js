
const currentDisplay = document.getElementById("currentDisplay");
const previousDisplay = document.getElementById("previousDisplay");
const errorMessage = document.getElementById("errorMessage");

const buttons = document.querySelectorAll(".btn");

// Calculator variables
let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldResetDisplay = false;


// Update calculator display
function updateDisplay() {

    currentDisplay.textContent = currentInput;

    if (operator !== null && previousInput !== "") {
        previousDisplay.textContent =
            `${previousInput} ${getOperatorSymbol(operator)}`;
    } else {
        previousDisplay.textContent = "";
    }
}


// Convert operator symbols for display
function getOperatorSymbol(op) {

    const symbols = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷",
        "%": "%"
    };

    return symbols[op];
}


// Add a number
function enterNumber(number) {

    errorMessage.textContent = "";

    if (currentInput === "Error") {
        clearCalculator();
    }

    if (shouldResetDisplay) {
        currentInput = number;
        shouldResetDisplay = false;
    } else if (currentInput === "0") {
        currentInput = number;
    } else if (currentInput.length < 15) {
        currentInput += number;
    }

    updateDisplay();
}


// Add decimal point
function enterDecimal() {

    if (currentInput === "Error") {
        clearCalculator();
    }

    if (shouldResetDisplay) {
        currentInput = "0.";
        shouldResetDisplay = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}


// Select an operator
function chooseOperator(selectedOperator) {

    if (currentInput === "Error") return;

    errorMessage.textContent = "";

    if (operator !== null && !shouldResetDisplay) {
        calculate();
    }

    previousInput = currentInput;
    operator = selectedOperator;

    shouldResetDisplay = true;

    updateDisplay();
}


// Perform calculation
function calculate() {

    if (operator === null || shouldResetDisplay) return;

    const firstNumber = parseFloat(previousInput);
    const secondNumber = parseFloat(currentInput);

    let result;

    switch (operator) {

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":

            if (secondNumber === 0) {
                errorMessage.textContent =
                    "Cannot divide by zero!";

                currentInput = "Error";
                previousInput = "";
                operator = null;
                shouldResetDisplay = true;

                updateDisplay();
                return;
            }

            result = firstNumber / secondNumber;
            break;

        case "%":
            result = firstNumber % secondNumber;
            break;

        default:
            return;
    }

    // Avoid long floating-point decimal results
    result = parseFloat(result.toPrecision(12));

    previousInput = "";
    operator = null;

    currentInput = String(result);
    shouldResetDisplay = true;

    updateDisplay();
}


// Clear calculator
function clearCalculator() {

    currentInput = "0";
    previousInput = "";
    operator = null;

    shouldResetDisplay = false;

    errorMessage.textContent = "";

    updateDisplay();
}


// Delete last digit
function backspace() {

    if (currentInput === "Error" || shouldResetDisplay) {
        clearCalculator();
        return;
    }

    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = "0";
    }

    updateDisplay();
}


// Change positive/negative sign
function toggleSign() {

    if (currentInput === "Error") return;

    if (currentInput !== "0") {

        currentInput = String(parseFloat(currentInput) * -1);

        updateDisplay();
    }
}


// Handle button clicks
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const number = button.dataset.number;
        const selectedOperator = button.dataset.operator;
        const action = button.dataset.action;

        if (number !== undefined) {
            enterNumber(number);
        }

        if (selectedOperator) {
            chooseOperator(selectedOperator);
        }

        switch (action) {

            case "clear":
                clearCalculator();
                break;

            case "backspace":
                backspace();
                break;

            case "decimal":
                enterDecimal();
                break;

            case "calculate":
                calculate();
                break;

            case "sign":
                toggleSign();
                break;
        }

    });

});


// Keyboard support
document.addEventListener("keydown", (event) => {

    if (event.key >= "0" && event.key <= "9") {
        enterNumber(event.key);
    }

    if (event.key === ".") {
        enterDecimal();
    }

    if (["+", "-", "*", "/"].includes(event.key)) {
        chooseOperator(event.key);
    }

    if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    }

    if (event.key === "Backspace") {
        backspace();
    }

    if (event.key === "Escape") {
        clearCalculator();
    }

});


// Initial display
updateDisplay();
