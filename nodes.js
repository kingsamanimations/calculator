document.addEventListener("DOMContentLoaded", function() {
    // Store all components on HTML in JS
    let clear = document.querySelector(".clear");
    let equal = document.querySelector(".equal");
    let decimal = document.querySelector(".decimal");
    let numbers = document.querySelectorAll(".number");
    let operators = document.querySelectorAll(".operators");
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
        });
    });

    operaters.forEach(button => {
        button.addEventListener("click", function() {
            // Store the current number
            // Store which operator was clicked
            // Prepare for when next number is clicked
        });
    });

    equal.addEventListener("click", function() {
        // Calculate the result
    });

    clear.addEventListener("click", function() {
        // Reset everything - WIP
        function resetBoard() {
        let board = document.querySelector(".board");
        let squares = board.querySelectorAll("div");
        squares.forEach((div) => (div.style.backgroundColor = "white"));
}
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

    // Perform Calulation function
    function operate(operater, a, b) {
        if (operator === "+") return add(a, b);
        if (operator === "-") return subtract(a, b);
        if (operator === "x") return multiply(a, b);
        if (operator === "÷") return divide(a, b);
    }
})