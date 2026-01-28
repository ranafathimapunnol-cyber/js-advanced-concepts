// const numbers = [12, 5, 8, 130, 44, 2];

// const maxValue = Math.max(...numbers);
// const minValue = Math.min(...numbers);

// const randomNumber = Math.random();
// const random1to100 = Math.floor(Math.random() * 100) + 1;

// const value = 7.6;
// const rounded = Math.round(value);
// const ceilValue = Math.ceil(value);
// const floorValue = Math.floor(value);

// const power = Math.pow(2, 5);
// const squareRoot = Math.sqrt(144);
// const absolute = Math.abs(-50);

// console.log("Numbers:", numbers);
// console.log("Max:", maxValue);
// console.log("Min:", minValue);
// console.log("Random (0-1):", randomNumber);
// console.log("Random (1-100):", random1to100);
// console.log("Round:", rounded);
// console.log("Ceil:", ceilValue);
// console.log("Floor:", floorValue);
// console.log("Power 2^5:", power);
// console.log("Square Root of 144:", squareRoot);
// console.log("Absolute of -50:", absolute);
// console.log("A");

// setTimeout(() => {
//   console.log("B");
// }, 2000);

// console.log("C");

// var a = 10;
// function test() {
//   console.log("Hello");
// }
// test();

function first() {
  second();
}

function second() {
  third();
}

function third() {
  debugger;
  console.log("Inside third");
}

first();

console.log("Start");

// setTimeout(() => {
//   debugger;
//   console.log("Async");
// }, 1000);

// console.log("End");
// function greet(name, callback) {
//   callback(name);
// }

// function sayHello(name) {
//   console.log("Hello " + name);
// }

// greet("Rana", sayHello);
      

