// Create a Promise Object
let myPromise1 = new Promise((resolve, reject) => {
  let result = false;

  if (result) {
    resolve("Promise1 OK");
  } else {
    reject("Promise1 Error");
  }
});


// myPromise1.then(x => console.log(x))
//     .catch(x=> console.log(x))


let myPromise2 = new Promise((resolve, reject) => {
  let result = true;

  if (result == true) {
    resolve("Promise2 OK");
  } else {
    reject("Promise2 Error");
  }
});


console.log('\nPromise.all :')
Promise.all([myPromise1, myPromise2])
    .then(x=> console.log(x))
    .catch(x=> console.log(x))


console.log('\nPromise.allSettled :')
Promise.allSettled([myPromise1, myPromise2])
    .then(x=> console.log(x))
    .catch(x=> console.log(x))


console.log('\nPromise.any :')
Promise.any([myPromise1, myPromise2])
    .then(x=> console.log(x))
    .catch(x=> console.log(x))


console.log('\nPromise.race :')
Promise.race([myPromise1, myPromise2])
    .then(x=> console.log(x))
    .catch(x=> console.log(x))