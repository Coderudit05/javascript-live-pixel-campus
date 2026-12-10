let age = "797234w17979x";
// let newAge = Number(age);
// console.log(newAge);

let newAge = parseInt(age);
console.log(newAge);

console.log(parseInt("3.1477234"));
console.log(parseInt("    7037240"));

console.log(parseInt("42")); // 42 (Decimal)
console.log(parseInt("0xFF", 16)); // 255 (Hexadecimal)
console.log(parseInt("1010", 2)); // 10 (Binary)
parseInt("3.14"); // 3 (Truncates decimal)
parseInt("abc"); // NaN
