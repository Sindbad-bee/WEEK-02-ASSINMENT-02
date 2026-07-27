// =============================================
// CHALLENGES — Assignment 4
// Covers: functions (declaration, expression, arrow),
//         loops, if/else if/else, comparison operators,
//         string methods, template literals
// =============================================

// ---------- 1. FizzBuzz (Function Declaration) ----------
// Uses: for loop, if/else if/else, modulo operator (%), logical AND (&&)
// Falsy values: 0 is falsy, but here we check divisibility (n % 3 === 0)

function fizzBuzz(n) {
    console.log(`--- FizzBuzz up to ${n} ---`);

    // For loop: initialization; condition; increment
    for (let i = 1; i <= n; i++) {
        // Modulo operator (%) gives remainder after division
        // Comparison: === (strict equality)
        if (i % 3 === 0 && i % 5 === 0) {
            // Both conditions true → multiple of 3 AND 5
            console.log("FizzBuzz");
        } else if (i % 3 === 0) {
            // Only multiple of 3
            console.log("Fizz");
        } else if (i % 5 === 0) {
            // Only multiple of 5
            console.log("Buzz");
        } else {
            // Not a multiple of 3 or 5
            console.log(i);
        }
    }
}

// ---------- 2. isPalindrome (Function Expression) ----------
// Uses: string methods (toLowerCase, split, join, replace),
//       comparison operators, regular expressions

const isPalindrome = function(str) {
    // Step 1: Convert to lowercase (case-insensitive)
    // Step 2: Remove all spaces using regex /\s/g
    // Step 3: Remove non-alphanumeric characters (punctuation etc.)
    const cleaned = str
        .toLowerCase()                          // "A man a plan a canal Panama" → "a man a plan a canal panama"
        .replace(/\s/g, "")                     // remove all spaces → "amanaplanacanalpanama"
        .replace(/[^a-z0-9]/g, "");             // remove anything that's not a-z or 0-9

    // Step 4: Reverse the cleaned string
    // .split("") → array of characters
    // .reverse() → reverse the array
    // .join("")  → join back into a string
    const reversed = cleaned.split("").reverse().join("");

    // Step 5: Compare original cleaned with reversed
    // Comparison: === (strict equality)
    return cleaned === reversed;
};

// ---------- 3. Arrow Function version of isPalindrome (bonus) ----------
const isPalindromeArrow = (str) => {
    const cleaned = str.toLowerCase().replace(/[\s\W_]/g, "");
    const reversed = cleaned.split("").reverse().join("");
    return cleaned === reversed;
};

// ---------- 4. Ternary operator example ----------
function describePalindrome(str) {
    // Ternary: condition ? valueIfTrue : valueIfFalse
    return isPalindrome(str)
        ? `"${str}" IS a palindrome ✓`
        : `"${str}" is NOT a palindrome ✗`;
}

// ---------- LOGGING ALL RESULTS ----------
console.log("================== CHALLENGES.JS ==================");
console.log("");

// Call fizzBuzz with test case
fizzBuzz(20);
console.log("");

// Test isPalindrome with various strings
console.log("--- isPalindrome Tests ---");

const testStrings = [
    "madam",
    "hello",
    "A man a plan a canal Panama",
    "racecar",
    "JavaScript",
    "Was it a car or a cat I saw",
    "No lemon, no melon"
];

// Using .forEach() to iterate over test cases
testStrings.forEach(str => {
    console.log(describePalindrome(str));
});

console.log("");

// Demonstrate falsy values in a condition
console.log("--- Falsy values in if conditions ---");
function checkValue(val) {
    // if/else with falsy check
    if (val) {
        console.log(`  "${val}" → truthy`);
    } else {
        console.log(`  "${val}" → falsy`);
    }
}

checkValue(0);
checkValue("");
checkValue(null);
checkValue(undefined);
checkValue(NaN);
checkValue(false);
checkValue("hello");
checkValue(42);
checkValue([]);      // empty array is truthy!
checkValue({});      // empty object is truthy!

console.log("");

// Demonstrate default parameters
console.log("--- Default Parameters ---");
function greet(name = "Guest") {
    console.log(`Hello, ${name}!`);
}
greet("Sara");
greet();  // uses default "Guest"