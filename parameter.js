// ✅ Example of using Default Parameters in JavaScript

// ---------------------------------------
// 1. Addition Function
// ---------------------------------------
function sum(num1 = 0, num2 = 0) {
    // default value = 0
    // reason: for addition/subtraction best default is 0
    const total = num1 + num2;
    console.log(num1, num2, total);
}

// Function Calls
sum(10);        // output: 10 0 10 (second parameter missing → taken as 0)
sum(10, 40);    // output: 10 40 50


// ---------------------------------------
// 2. Multiplication Function
// ---------------------------------------
function multiply(num1 = 1, num2 = 1) {
    // default value = 1
    // reason: multiply korle 1 * x = x (no change), so safe default
    const result = num1 * num2;
    console.log(result);
}

// Function Calls
multiply();       // output: 1  (1 * 1)
multiply(5);      // output: 5  (5 * 1)
multiply(5, 10);  // output: 50


// ---------------------------------------
// 3. Full Name Function
// ---------------------------------------
function fullName(first, last = '') {
    // default value = '' (empty string)
    // reason: string concatenation er jonne best default empty string
    const name = first + ' ' + last;
    console.log(name);
}

// Function Calls
fullName('Kamruzzaman');       // output: Kamruzzaman
fullName('Kamruzzaman', 'Mr'); // output: Kamruzzaman Mr


// ---------------------------------------
// 🔑 Thumb Rules for Default Values
// ---------------------------------------
// ➤ Add / Subtract  → 0
// ➤ Multiply        → 1
// ➤ String          → ''
// ➤ Array           → []
// ➤ Object          → {}



// ✅ Backtick ( ` ) use korle string er moddhe line break, variable, expression directly use kora jai
// ✅ Placeholder ${ } use kore variable ba expression string er moddhe embed kora jai

// ---------------------------------------
// 1. Multi-line String with Backtick
// ---------------------------------------
const poem = `Amm pata jora jora
marbo chabuk chorbe ghora
ore babu ghure dara
asche amar pagla ghora`;
// backtick use na korle \n dite hoto, but backtick e direct multiline string possible
// console.log(poem)


// ---------------------------------------
// 2. Template Literal with Placeholder
// ---------------------------------------
function sum(num1, num2) {
    const result = num1 + num2;

    // Normal string concatenation (old way):
    // const output = 'sum of ' + num1 + ' and ' + num2 + ' is equal to ' + result;

    // Template literal (modern way with backtick + placeholder):
    const output = `sum of ${num1} and ${num2} is equal to ${result}`;
    // here: ${num1} → replaced by first number
    //       ${num2} → replaced by second number
    //       ${result} → replaced by their sum
    console.log(output);
}
sum(5, 7); // output: sum of 5 and 7 is equal to 12


// ---------------------------------------
// 3. Expression Inside Placeholder
// ---------------------------------------
const price = 50;

// backtick string er moddhe calculation kora jacche directly
const discountedPrice = `Discounted Price of ${price} after 20% discount ${price * 0.8}`;
// here: ${price} → 50
//       ${price * 0.8} → 40 (20% discount applied)
console.log(discountedPrice); 


// Arrow function 

// ---------------------------------------
// 1. Function Declaration
// ---------------------------------------
// Oldest way to define a function
// Can be hoisted (use before declaration)
function add(num1, num2) {
    return num1 + num2;
}


// ---------------------------------------
// 2. Function Expression
// ---------------------------------------
// Function is stored in a variable
// Not hoisted (must be defined before use)
const addition = function (num1, num2) {
    return num1 + num2;
};


// ---------------------------------------
// 3. Arrow Function (Modern ES6)
// ---------------------------------------
// Short syntax using => (arrow)
// Also not hoisted
const add2 = (num1, num2) => num1 + num2;   // single line arrow fn
const multiply = (a, b) => a * b;           // another example
const sumAll = (a, b, c, d, e, f) => a + b + c + d + e + f; // multiple parameters
const isFirstBig = (x, y) => x > y;         // returns boolean


// ---------------------------------------
// 4. Multi-line Arrow Function
// ---------------------------------------
// Use curly braces { } if function body has multiple lines
// Must use 'return' explicitly
const doMath = (x, y) => {
    const makeDouble = x * 2;
    const againDouble = y * 2;
    const result = makeDouble + againDouble;
    return result;
};


// ---------------------------------------
// 5. Function Calls & Outputs
// ---------------------------------------
const result = add2(17, 13);   // 17 + 13 = 30
console.log(result);           // output: 30

const mult = multiply(5, 7);   // 5 * 7 = 35
console.log(mult);             // output: 35

const isBig = isFirstBig(5, 12); // 5 > 12? false
console.log(isBig);            // output: false


// 20% discount ===
// 20/100*100
// const getTax = (amount, taxRate) => amount * taxRate / 100;
const add = (p, q) => p + q;

// single parameter
const getSquare = (x) => x * x;
const getHalf = num => num / 2;
const firstElement = nums => nums[0];
const logIt = () => console.log(78)

console.log(getSquare(8))
console.log(getHalf(18))
console.log(firstElement([29, 65, 47]))
console.log(logIt())

// annymous function
// document.getElementById('').addEventListener('click', () =>{

// })
// document.getElementById('btn-click').addEventListener('click', event => {

// })

// () => {

// }