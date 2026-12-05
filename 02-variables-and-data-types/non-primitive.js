// Non-primitive Data Types in JavaScript :

// 1) Array 2) Function 3) Object

// array syntax :

let arr = [10, 50, 70, 30, 20];
console.log(arr);
console.log(typeof arr); // it is an object in javaScript

// function -> block of code

function withdrawMoney() {
  console.log("heheh I am called");
}

function checkBalance() {
  console.log("hello bhaiya how are you!!!");
}

function depositeMoney() {
  console.log("Bye bhaiya kal bapas aaja");
}

withdrawMoney();
checkBalance();
depositeMoney();

console.log(typeof withdrawMoney);
console.log(typeof checkBalance);
console.log(typeof depositeMoney);

// Objects in JavaScript

let bankInfo = {};
console.log(bankInfo);
console.log(typeof bankInfo);
bankInfo = {
  userName: "Udit Namdev",
  id: 20,
  gender: "Male",
  city: "bhopal",
};

console.log(bankInfo);
console.log(bankInfo.userName);
console.log(bankInfo.id);
console.log(bankInfo.gender);
console.log(bankInfo.city);
