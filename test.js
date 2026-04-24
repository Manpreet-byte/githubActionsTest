const greet = require('./index');

function testGreet() {
  if (greet("Aman") !== "Hello, Aman!") {
    throw new Error("Test failed!");
  }
  console.log("Test passed!");
}

testGreet();