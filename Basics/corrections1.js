let a=10;
a= 20;

const b=10;
// b=20;   // throw error.


// Optional param in a fn.
function check(a, b) {
    console.log("\nValue of a is: " + a +
        "\nValue of b is: " + b);
}
// check(5, 3);
check();


const cars = ["Saab", "Volvo", "BMW"];
console.log('\n')
cars1 = cars.forEach(x=> console.log(x)) // returns undefined
console.log('\nDtype of forEach:')
console.log(cars1)


// filter method
const ages = [32, 33, 16,14, 40];
const result = ages.filter(age => age>=18); // expects boolean only.

function checkAdult(age, index) {
    console.log(index)
    return age >= 18;
}
console.log(`\nFilter method o/p: ${result}`)


// syntax of reduce method:
// array.reduce(function(total, currentValue, currentIndex, arr), initialValue)

const numbers = [175, 50, 25];

let res = numbers.reduce(myFunc); // returns accummulated result.

function myFunc(total, num) {
  return total - num;
}

console.log(res)

