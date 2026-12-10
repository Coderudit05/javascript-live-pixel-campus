// Memory Mangement in JavaScript
let x = 10;

function sum() {
  let a = 10;
  let b = 20;
  mul();
}

function mul() {
  let i = 10;
  let j = 20;

  console.log(x);
}

f1();
f2();

// Examples of Memory -> Banks -> banking info , gaming,

const interval = setInterval(() => {
  console.log("hehhehehehehh");
}, 1000);

setTimeout(() => {
  clearInterval(interval);
  console.log("cleared");
}, 5000);
