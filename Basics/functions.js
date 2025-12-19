
// functions
// 1. Named fn
// 2. Anonymous fn
// 3. Arrow fn

// 4. Immediately Invoked Function Expression (IIFE)

(function () {
    console.log("This runs immediately!");
})();

// 5. Callback Functions
function num(n, callback) {
    return callback(n);
}
const double = (n) => n * 2;
console.log(num(5, double));




function fn(p1,p2) {
    return p1*p2;
}
console.log(fn(1,2));


let myFunction = (a, b) => a * b;
console.log(myFunction(1,2))


let myFunction2 = (a, b) => {
    return a * b;
}
console.log(myFunction2(1,2))


// default parameter
function myFunction3(x, y) {
  
  return x + y;
}


// Function Rest Parameter
function sum(...args) {
  let sum = 0;
  for (let arg of args) sum += arg;
  return sum;
}
let x = sum(4, 9, 16, 25, 29, 100, 66, 77);
console.log("Function Rest Parameter: "+x);


// The Arguments Object
x = findMax(1, 123, 500, 115, 44, 88);

function findMax() {
  let max = -Infinity;
  for (let i = 0; i < arguments.length; i++) {
    if (arguments[i] > max) {
      max = arguments[i];
    }
  }
  return max;
}
console.log("max value: " + x)



const xfn = function (a, b) {return a * b}

let z = xfn(4, 3)
console.log(z);

/*
Arrow fns are usually used in
event listeners, timeouts, 
that need to be bound to a certain scope
*/



const add = function (a, b) {return a + b;};
let summ = add(2, 3); // Will generate error if fn is written below the usage.
// ReferenceError: Cannot access 'add' before initialization


// TypeError: add is not a function
// err comes if the below line written after the usage.
// var add = function (a, b) {return a + b;};

