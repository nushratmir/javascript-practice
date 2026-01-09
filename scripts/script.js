//TODO: create one function for addition
//TODO: create another function for subtraction
//TODO: lastly take another function which will cal any of the previous finction to do the subtraction and addition

//adding two values
// function addFunction(a, b) {
//     return a + b;
// }
// //let x = addFunction(4, 3);
// //console.log(x);
// //subtracting two values
// function subFunction(c, d) {
//     return c - d;
// }
//let y = subFunction(8, 4);
//console.log(y);
//main function
// function calculationFunction(p, q, r) {
//     if (typeof p === "number" && typeof q === "number") {
//         console.log("number has found!");
//     } else {
//         return "number hasn't found!";
//     }
//     if (r === "+") {
//         let x = addFunction(p, q);
//         return x;
//     } else if (r === "-") {
//         subFunction(p, q);
//     } else {
//         return "undefined";
//     }
// }
// const result = calculationFunction(10, 5, "+");

// console.log(result);

//Assignment-1
// let userInput = 15;
// let res;
// res = 18 + userInput;
// res = userInput - 2;
// res = userInput * 3;
// alert(userInput);
// alert(res);

// task 1:
//

// Assignment2: Create a function that takes three parameter, three strings, that returns one combined strings
// function string1(p, q, r) {
//     return `${p}${q}${r}`;
// }
// let a = string1("M", "i", "r");
// console.log(a);
const defaultResult = 0;
let currentResult = defaultResult;

function getUserNumberInput() {
    return parseInt(usrInput.value);
}

function createAndWriteOutput(operator, resultBeforeCalc, calcNumber) {
    const calcDescription = `${resultBeforeCalc} ${operator} ${calcNumber}`;
    outputResult(currentResult, calcDescription);
}

function add() {
    const enteredNumber = getUserNumberInput();
    const initialResult = currentResult;
    currentResult = currentResult + enteredNumber;
    createAndWriteOutput("+", initialResult, enteredNumber);
}

function subtract() {
    const enteredNumber = getUserNumberInput();
    const initialResult = currentResult;
    currentResult = currentResult - enteredNumber;
    createAndWriteOutput("-", initialResult, enteredNumber);
}

function multiply() {
    const enteredNumber = getUserNumberInput();
    const initialResult = currentResult;
    currentResult = currentResult * enteredNumber;
    createAndWriteOutput("*", initialResult, enteredNumber);
}

function divide() {
    const enteredNumber = getUserNumberInput();
    const initialResult = currentResult;
    currentResult = currentResult / enteredNumber;
    createAndWriteOutput("/", initialResult, enteredNumber);
}

addBtn.addEventListener("click", add);
subtractBtn.addEventListener("click", subtract);
multiplyBtn.addEventListener("click", multiply);
divideBtn.addEventListener("click", divide);
