// shortCircuit Operators in JavaScript

// true && false && true && false && true

// false || false || false || false || true || false

console.log(true && false && true && false && true);
console.log(false || false || false || false || true || false);

// Real life use of short circuit operator

// let useName = "" || "Default Name";
// let useName = false || "Default Name";
// let useName = undefined || "Default Name";
let useName = null || "Default Name";

// console.log(Boolean(useName));
console.log(useName);

// Logical AND as a Guard pattern

function withdraw() {
  console.log("you have successfully withdrawed your money");
}

let isATMValid = false;
let pinCorrect = true;
let isSuffBalance = true;

console.log("");

isATMValid && pinCorrect && isSuffBalance && withdraw();
