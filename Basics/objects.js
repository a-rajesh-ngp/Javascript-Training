// Create an Object
const person = {};

// Add Properties
person.firstName = "John";
person.lastName = "Doe";
person.age = 50;
person.eyeColor = "blue";

// two ways to access properties
console.log(person.firstName);
console.log(person['firstName']);


// fn can be written in a property of obj.
// `this` refers to person obj.
const personn = {
  firstName: "John",
  lastName : "Doe",
  id       : 5566,
  fullName : function() {
    return this.firstName + " " + this.lastName;
  }
};


// Object Constructor Functions:
function Person(first, last, age, eye) {
  this.firstName = first;
  this.lastName = last;
  this.age = age;
  this.eyeColor = eye;
}

const myFather = new Person("John", "Doe", 50, "blue");
console.log(myFather.lastName)

delete personn.id;
console.log("After delete: "+person.id);



const person2 = {
  firstName: "John",
  lastName: "Doe",
  id: 5566,
  fullName: function() {
    return this.firstName + " " + this.lastName;
  }
};
console.log(person2.fullName());
console.log(person2.fullName); // return fn defn


// Build a Text
let text = "";
for (let x in person2) {
  text += person2[x] + " "; // person2.x will not work since it is loop variable.
};
console.log("Iterating object: \n"+ text);


// Create an Array
const myArray = Object.values(person2);
console.log("\n\nArray: \n"+ myArray);
console.log("Type: "+typeof myArray);

// Stringify the Array
let text2 = myArray.toString();
console.log("\n\nString: \n"+ text2);
console.log("Type: "+typeof text2);


// entries
const fruits = {Bananas:300, Oranges:200, Apples:500};

let text3 = "";
for (let [fruit, value] of Object.entries(fruits)) {
  text3 += fruit + ": " + value + "\n";
}
console.log("\n\n"+ text3)

// Stringify Object
let text4 = JSON.stringify(person2);
console.log("\nType: " + typeof text4);

