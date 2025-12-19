const cars = ["Saab", "Volvo", "BMW"];
console.log(cars);
console.log(cars.toString()); // to convert as string

console.log(cars.sort())  // Sorts the array

console.log('\n')
cars.forEach(x=> console.log(x))

cars.push("Hello"); // add elem

cars[6] ="Lemon";
console.log('\n')
console.log(cars);
cars.forEach(x=> console.log(x))


const person = [];
person["firstName"] = "John"; // Not works as array.
console.log('\n')
console.log(typeof person)
console.log(person.length)


// Create an array with one element ???
const points1 = new Array(40, 50);  
const points2 = new Array(40);
console.log('\n')
console.log(points1)
console.log(points2)

console.log('\n')
console.log(Array.isArray(points1)); // to check whether it is array.


const fruits = ["Banana", "Orange", "Apple", "Mango"];
fruits.length = 2;
console.log('\n')
console.log(fruits)

let fruit = fruits.shift();
console.log('\n')
console.log(fruit)
console.log(fruits)

fruits.unshift('banana');
console.log('\n')
console.log(fruits)


const arr1 = ["Cecilie", "Lone"];
const arr2 = ["Emil", "Tobias", "Linus"];
const arr3 = ["Robin", "Morgan"];
const myChildren = arr1.concat(arr2, arr3);
console.log('\n')
console.log(myChildren)

const myChildren2 = arr1.concat("Peter"); 
console.log('\n')
console.log(myChildren2)

const fruits2 = ["Banana", "Orange", "Apple", "Mango"];
fruits2.copyWithin(2, 0);
console.log('\n')
console.log(fruits2)

fruits2.copyWithin(3, 0, 1); // (index where to paste, from index to copy, to index to copy).
console.log('\n')
console.log(fruits2)


const myArr = [[1,2],[3,4],[5,6,[7,8]]];
const newArr = myArr.flat();
console.log('\n')
console.log(newArr)


const fruits3 = ["Banana", "Orange", "Apple", "Mango"];
fruits3.splice(2, 0, "Lemon", "Kiwi"); //(index to add, no. of ele to delete, ..)
console.log('\n')
console.log(fruits3)


const months = ["Jan", "Feb", "Mar", "Apr"];
const spliced = months.toSpliced(0, 1); // this method doesn't change original array.
console.log('\n')
console.log(spliced)
console.log(months)


sliced_data = fruits3.slice(0,2);
console.log('\n')
console.log(sliced_data)


// search
// 
const numbers = [4, 9, 16, 25, 29];
let first = numbers.find((value, index, array) => {
  console.log(index)
  if (value>18) {
    return index;
  }
  
});
console.log('\nFind: ')
console.log(first)


function myFunction(value, index, array) {
  return value > 18;
}

const fruits4 = ["Banana", "Orange", "Apple", "Mango"];
fruits4.sort()
fruits4.reverse(); // the sort and reverse method both used for getting result in desc order.
console.log('\n')
console.log(fruits4)


const months2 = ["Jan", "Feb", "Mar", "Apr"];
const sorted = months2.toSorted(); // do not change the original array.
console.log('\n')
console.log(sorted)
console.log(months2)


// to sort numbers
const points = [40, 100, 1, 5, 25, 10];
points.sort(function(a, b){return a - b});
console.log('\n')
console.log(points) 


console.log('\n')
console.log(Math.max(...points)) 

