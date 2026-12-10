// Unary Operator -> Single Operand

/*

1) Pre-Increment -> ++variable_name -> Pehle Increment karo then uske baad use kro
2) Pre-Decrement -> --variable_name -> Pehle Decrement karo then uske baad use kro
3) Post-Increment -> variable_name++ -> Pehle use kro variable then increment karo
4) Post-Decrement -> variable_name-- -> Pehle use kro variable then decrement karo

*/

let x = 10;

console.log(x);
console.log(++x); // x -> 11
console.log(x++); // print -> 11 -> x -> 12
console.log(x);

let a = 5;

let ans = ++a + a++ + --a - a-- + a;

console.log(ans);
