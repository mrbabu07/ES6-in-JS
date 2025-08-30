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
