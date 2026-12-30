
 // Function 1: Check whether the input is empty
function checkEmpty() {
    let name = document.getElementById("username").value;

    if (name.trim() === "") {
        document.getElementById("result").textContent =
            "Please enter your name!";
    } else {
        document.getElementById("result").textContent =
            "Hello " + name;
    }
}

// Function 2: Check even or odd number
function checkEvenOdd() {
    let number = document.getElementById("evenNumber").value;

    if (number === "") {
        document.getElementById("evenResult").textContent =
            "Please enter a number!";
    } else if (Number(number) % 2 === 0) {
        document.getElementById("evenResult").textContent =
            "Even Number";
    } else {
        document.getElementById("evenResult").textContent =
            "Odd Number";
    }
}

// Function 3: Check positive or negative
function checkNumber() {
    let number = document.getElementById("number").value;

    if (number === "") {
        document.getElementById("numberResult").textContent =
            "Please enter a number!";
    } else if (Number(number) > 0) {
        document.getElementById("numberResult").textContent =
            "Positive Number";
    } else if (Number(number) < 0) {
        document.getElementById("numberResult").textContent =
            "Negative Number";
    } else {
        document.getElementById("numberResult").textContent =
            "Zero";
    }
}

// Function 4: Calculate square
function square() {
    let number = document.getElementById("squareNumber").value;

    if (number === "") {
        document.getElementById("squareResult").textContent =
            "Please enter a number!";
    } else {
        document.getElementById("squareResult").textContent =
            "Square = " + Number(number) * Number(number);
    }
}

// Function 5: Display greeting
function greet() {
    let name = document.getElementById("greetName").value;

    if (name.trim() === "") {
        document.getElementById("greetResult").textContent =
            "Please enter your name!";
    } else {
        document.getElementById("greetResult").textContent =
            "Welcome " + name;
    }
}
