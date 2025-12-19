function myFunction() {
  let carName = "Volvo";
  // code here CAN use carName
}

//carName 
// ReferenceError: carName is not defined , if accessed outside



myFunction();

// code here can use carName
console.log(carName)

function myFunction() {
  carName = "Volvo";  // assign as global automatically, since it is not declared.  But not in strict mode.
} 



// Standalone Blocks - no attached to if, while ors fn.
{
  let x = 10;
  let y = 100;
  let areal = x * y;
}


// Declaration will only be hoisted, not initializations.
var x = 5; // Initialize x

summ = x + " " + y;           // Display x and y    // y as undefined.
console.log("Sum: " + summ);

var y = 7; // Initialize y.




// Strict mode.
/*
Usage: 
    mistyping a variable name creates a new global variable. 
    In strict mode, this will throw an error, 
        making it impossible to accidentally create a global variable.

    We cannot delete a variable or obj property.
*/

a = 3.14;       // This will not cause an error.
myFunction2();

function myFunction2() {
  "use strict";
  b = 3.14;   // This will cause an error, because declaration should be done.
  // ReferenceError: b is not defined
}


