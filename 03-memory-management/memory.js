// What is Memory ?
// Memory -> Computer's RAM -> Random Access Memory (temp memory)
// 30 -> collection of items -> 15 to 20 days end

// C++ -> You will have to manage the memory itself
// Memory Leak -> when you are not able to manage the memory properly

// In javaScript -> we have Automatic Memory Mangement

// As a use you have to be very aware how and where to use sufficient memory
// Set interval -> in every 2sec print "hello"
// You did't applied the clear interval

// we have two parts inside our memory -> 1) Stack Memory / Call Stack 2) Heap Memory

let x = "I am a global variable";

function sum() {
  let a = 10;
  let b = 20;
  console.log(a + b);
}

sum();
