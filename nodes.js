document.addEventListener("DOMContentLoaded", function() {
    // Store all components on HTML in JS
    let clear = document.querySelector(".clear");
    let equal = document.querySelector(".equal");
    let decimal = document.querySelector(".decimal");
    let numbers = document.querySelectorAll(".number");
    let operators = document.querySelectorAll(".operator");
    let previousScreen = document.querySelector(".previous");
    let currentScreen = document.querySelector(".current");

    // Store calculator state
    let currentNum = "";
    let previousNum = "";
    let operator = "";

    // Add event listeners to all buttons
    numbers.forEach(button => {
        button.addEventListener("click", function() {
            // Add the number to currentNum
            currentNum += button.textContent;
            currentScreen.textContent = currentNum;
        });
    });

    operators.forEach(button => {
        button.addEventListener("click", function() {
            // Store the current number
            if (currentNum === "") return; // Don't do anything if no number
            
            if (previousNum !== "") {
                // Calculate if there's already a previous calculation
                currentNum = operate(operator, parseFloat(previousNum), parseFloat(currentNum)).toString();
            }

            // Store which operator was clicked
            operator = button.textContent;
            
            previousNum = currentNum; // Move current to previous
            previousScreen.textContent = previousNum + " " + operator; // Show on screen
            
            // Prepare for when next number is clicked
            currentNum = "";
        });
    });

    equal.addEventListener("click", function() {
        // Calculate the result
        if (currentNum === "" || previousNum === "") return; // Need two numbers

        let result = operate(operator, parseFloat(previousNum), parseFloat(currentNum));
        currentScreen.textContent = result;
        previousScreen.textContent = "";
        currentNum = result.tostring();
        previousNum = "";
        operator = "";

    });

    clear.addEventListener("click", function() {
        // Reset everything (How to clear)
        currentNum = "";
        previousNum = "";
        operator = "";
        currentScreen.textContent = "";
        previousScreenScreen.textContent = "";
    });

    // Calculator functions
    function add(a, b) {
        return a + b;
    }

    function subtract(a, b) {
        return a - b;
    }

    function multiply(a, b) {
        return a * b;
    }

    function divide(a, b) {
        if (b === 0) return "Error"; // 0 Can't be divided by!
        return a / b;
    }

    // Perform Calulation function
    function operate(operator, a, b) {
        if (operator === "+") return add(a, b);
        if (operator === "-") return subtract(a, b);
        if (operator === "x") return multiply(a, b);
        if (operator === "÷") return divide(a, b);
    }
})