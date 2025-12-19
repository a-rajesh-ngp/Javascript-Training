// Create an empty Map
const fruits = new Map();

// Set Map Values
fruits.set("apples", 500);
fruits.set("bananas", 300);
fruits.set("oranges", 200);

console.log(fruits)

// Create a Map
const fruits2 = new Map([
  ["apples", 500],
  ["bananas", 300],
  ["oranges", 200]
]);
console.log('\n')
console.log(fruits2)


// Group By fn.
// Create an Array
const fruits3 = [
  {name:"apples", quantity:300},
  {name:"bananas", quantity:500},
  {name:"oranges", quantity:200},
  {name:"kiwi", quantity:150}
];

// Callback function to Group Elements
function myCallback({quantity} ) {
  return quantity > 200 ? "ok" : "low";
}

// Group by Quantity
const result = Map.groupBy(fruits3, myCallback);
console.log('\n')
console.log(result)



// Weak Map Secret Data
// Create WeakMap
const myMap = new WeakMap();

// Private Fields Simulation
class User {
  constructor(name) {
  myMap.set(this, {secret:"hidden data"});
  this.name = name;
 }
  getSecret() {
  return myMap.get(this).secret;
  }
}

const user1 = new User("John");
secret = user1.getSecret();
console.log('\n')
console.log(secret)


// for ...in used for iterating objects.
const person = {fname:"John", lname:"Doe", age:25};

let text = "";
for (let x in person) {
  text += person[x];
}

// for...of loop is used for arrays, strings, Maps.
const name1 = "W3Schools";
console.log('\n')
for (const x of name1) {
  // code block to be executed
  console.log(x)
}

const fruits4 = new Map([
  ["apples", 500],
  ["bananas", 300],
  ["oranges", 200]
]);
console.log('\n')
for (const x of fruits4) {
  // code block to be executed
  console.log(x)
}


// Obj becomes Iterable when using next method
function myNumbers() {
  let n = 0;
  return {
    next: function() {
      n += 10;
      return {value:n, done:false};
    }
  };
}

// Run the Iterable
const n = myNumbers();
console.log('\n')
console.log(n.next()); // Returns 10
console.log(n.next()); // Returns 20