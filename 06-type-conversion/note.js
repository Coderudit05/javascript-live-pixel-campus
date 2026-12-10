/*

What is type conversion?
Note : When you convert a type of data using some functions that means you are doing type convesion

Ways to do type conversion:

1. Explicit Type Conversion (Type Casting)
2. Implicit Type Conversion (Coercion)
*/

console.log(10 + 20);

// + -> it behaves as arithematic (additio) operator for numeric calculation
// + -> But when you add any string with any number or two strings then it will add them and will do string concatenation
console.log(10 + "20"); // 1020 -> String concatenation
console.log(typeof 10, typeof "20");

console.log("hehehe" + "uosauflsadlfjl");

// other test cases :

console.log(10 - "20"); // 10 - 20 => -10
console.log(10 * "20"); // 10 * 20 => 200
console.log(10 / "20"); // 10 / 20 => 0.5
console.log(100 % "20"); // 100 % 20 => 0

console.log(10 - "20x"); // NAN -> Special Value in JavaScript
console.log(10 * "20x"); // NAN -> Special Value in JavaScript
console.log(10 + "20x"); // 1020x -> String Concatination
