// map
const arr = [10,20,30,40]
res_arr = arr.map(x => x*10)
console.log(res_arr)


const map1 = new Map()
map1.set("Name", "Rajesh")
map1.set(1, "One")
map1.set(arr, "Array with numbers")

console.log('\n')
console.log(map1)
console.log(map1.get(arr))
console.log(map1.has(arr))
map1.delete(arr)
console.log(map1)
map1.clear()
console.log(map1)
console.log('Size: '+ map1.size)


// reduce
res_reduce = arr.reduce(fn_reduce, [0]);

function fn_reduce(total, val) {
//    return [total+val]   // adds as string inside arr.
    total[0]+=val
    return total
}
console.log('\nReduce:')
console.log(res_reduce)


// diff btw . and [] in obj
console.log('\n')
const obj = {
  'first key': 'one',
  'second key': 'two',
  keyName : 'three'
};

console.log(obj["first key"]); // for spaces
console.log('\n');
['first key', 'second key', 'key'].forEach(keyName => {
  console.log(obj[keyName])  // here we call the key named with the keyName value
  console.log(obj.keyName)   // logs 'three' every time
})

console.log('\n');
const key1 = 'keyName'
console.log(obj.key1)// looks for key1 inside the obj
console.log(obj[key1])



// for..in is for iterating object
// for..of is for arrays, maps, strings
console.log('\nfor..in o/p:')
for (i in obj){ // when used (of) for obj, got TypeError: obj is not iterable
    console.log(i)
    // console.log(obj[i])
}

console.log('\nfor..of o/p:')
const map2 = new Map()
map2.set("Name", "Rajesh")
map2.set(1, "One")
map2.set(arr, "Array with numbers")
for ([key,value] of map2){    // got syntax err when removed []
    console.log(key, value)
    // console.log(obj[i])
}


// sort and sorted
let arr2 = [3,4,1,2,8,2];
arr2.toSorted();

console.log('\n')
console.log(arr2)

let arr3 = arr2.toSorted();
console.log(arr3)

arr2.sort()
console.log(arr2)


// new - creates new obj instance
let arr4 = Array(1,2) // calling the inbuilt function
console.log('\n')
console.log(arr4)
arr4 = new Array(1,2) // calling the constructor fn and binds `this` keyword.
console.log(arr4)


// this
const person = {
    name: "Rajesh",
    greet() {
        return `Hi, ${this.name}`;
    }
};
console.log('\n')
console.log(person.greet());

// console.log(this);

class Person {
    constructor(name) {
        this.name = name
    }

    getName() {
        return this.name
    }
}

const obj2 = new Person('Martin');
console.log(obj2.getName())
console.log(obj2.name)


console.log('\n')
console.log(arr[-1])
console.log(arr.at(-1))
console.log(arr.at(-2))



// flat and reduce
const arr5 = [[0, 1], [2, 3], [4, [5,6,7]]]
let res = arr5.reduce(
    function(arr,  val) {
        return arr.concat(val)
    },
    []
)
console.log('\n Using reduce: ')
console.log(res)
res = arr5.flat(2)
console.log('\n Using flat: ')
console.log(res)



// special operators
const age = 17;
const isTeenager = age >= 13 && age <= 19; // logical AND
const res1 = isTeenager ? 'Teen' : 'Not a teen'; 
console.log('\n')
console.log(res1)

x=9;
// x=null
y=10;
x&&=y
console.log('AND x: ',x)

x=9
y=10;
x||=y
console.log('OR x: ',x)

const user = {
    profile: {
        info: {
            id: 19
        }
    }
}
let res2 = user?.profile?.info?.id || 1; // chaining operator with logical OR
console.log(res2)
res2 = user?.profile?.info?.name || 1;
console.log(res2)

const uname = null;
const res3 = uname ?? 'Guest'; 
console.log('\n')
console.log(res3)

const arr6 = [1, 2, 3];
const arr7 = [...arr6, 4, 5];  // spread op
 console.log(arr7)


 // access key in obj without obj name.
 const object = {first: "John", last: "Smith", age:25, height:5};
 let keys = Object.keys(object);
 console.log('\n')
 console.log(keys);
({ first, last} = object);
console.log(first)
console.log(last)


// err and exception handling
console.log('\n')
async function fetchData() {
    try {
        let res = await fetch("https://hello");
        let d = await res.json();
        console.log(d);
    } catch (error) {
        console.error("Error fetching data:", error.message);
    }
}
fetchData();



// async, await and promises is used to avoid callback hell 
// we can use promises to run multiple tasks in parallel
// async,await will run on top of promise.


// what is promise?
//  - object represents a complete or failure state of a async operations


//without new keyword, err:- Promise constructor cannot be invoked without 'new'
//needs new to create new object and returns it
const p = new Promise((resolve, reject) => {   resolve("done");
});
