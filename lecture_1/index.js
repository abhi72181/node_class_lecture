

const obj=require("./calculator.js")
console.log(obj)
const { add, subtract, multiply, divide } = obj;

console.log(add(5, 3));        // Output: 8
console.log(subtract(5, 3));   // Output: 2
console.log(multiply(5, 3));   // Output: 15
console.log(divide(5, 3));     // Output: 1.6666666666666667