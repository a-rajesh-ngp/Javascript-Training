const d1 = new Date();
console.log(d1);

const d2 = new Date(2018, 11, 24, 10, 33, 30, 0);
console.log("\n"+d2);


// Zero time in js is January 01, 1970 00:00:00 UTC.
const d3 = new Date(100000000000);  // only 1 param will taken as millisec and added to the zero time
console.log("\n"+d3);

const d5 = new Date("2015");
console.log("\n"+d5);

const d4 = new Date();
console.log("\nMore Readable format: "+d4.toDateString())


console.log("\n"+ d4.getFullYear())
console.log(""+ d4.getMonth())
console.log(""+ d4.getDate())
console.log(""+ d4.getDay())
console.log(""+ d4.getHours())