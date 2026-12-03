// let-vs-var-vs-const

let x = 20; // variable declaration + initilization
// console.log(x); // print the value
x = 40; // variable re-initilization
// console.log(x);

// let x = 50;
// console.log(x) -> this is not allowed in javaScript

const y = 20;
console.log(y);

// y = 50;
// console.log(y);

var z = 25;

console.log(z);
z = 50;
console.log(z);

var z = 70;
console.log(z);

xyz = 20;
// console.log(x);
// console.log(y);
// console.log(z);
// console.log(xyz);

// let & var with blocked scope

if (true) {
  let temp = 500;
  const temp2 = 600;
  var temp3 = 800;
  //   console.log(temp);
  //   console.log(temp2);
  //   console.log(temp3);
}

// console.log(temp);
// console.log(temp2);
// console.log(temp3);

function greet() {
  let temp = 500;
  const temp2 = 600;
  var temp3 = 800;
  console.log(temp);
  console.log(temp2);
  var abc = 1000;
  console.log(abc);
}

// greet();
// console.log(abc);
/*
var ---> 
variables with let -> we can re-intilize but can't not re-declare
variables created with the let & const have the blocked scope


const ---> 
variables with const -> when we create the variables with const keyword that means these variables will become the constant variables
means we can't re-initialize them.


var ---> 
Variables with var -> we can re-initialize + re-declare the variables which are created by var keyword
variables with var keyword contains the function scoped



without ---> 
you can access it from anywhere -> it have global scope nature
*/

// if (true) {
//   myName = "Udit Namdev";
//   address = "Indrapuri Bhopal";
//   console.log(myName);
//   console.log(address);
// }

function getDetails() {
  myName = "Udit Namdev"; // these both variables are the global but it is not recommended to create variables like this
  address = "Indrapuri Bhopal";
  console.log(myName);
  console.log(address);
}

getDetails();
console.log(myName);
console.log(address);
