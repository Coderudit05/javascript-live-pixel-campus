// when you create any variable with const keyword so you can't re-initialize it.

const x = 50;
console.log(x);

// x = 70; // this is not valid

const arr = [10, 20];
console.log(arr);

// arr = [10, 20, 30];
console.log(arr);

arr.push(70);
arr.push(90);
arr.push(100);
console.log(arr);

arr.pop();
arr.pop();
arr.pop();
arr.pop();
arr.pop();

console.log(arr);
