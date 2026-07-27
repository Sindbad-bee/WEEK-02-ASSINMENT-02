// =============================================
// SHOPPING CART — Assignment 4
// Covers: variables, objects, arrays, template literals,
//         arithmetic operators, arrow functions, array methods
// =============================================

// ---------- 1. Variables: let vs const vs var ----------
// const: value never reassigned
// let: value may be reassigned
// var: older style, function-scoped (avoid when possible)

const storeName = "Tech Shop";            // const — won't change
let discountCode = "SAVE10";              // let — might change later
var legacyVersion = "v1.0";              // var — shown for completeness (avoid in modern code)

// ---------- Data types: string, number, boolean, undefined, null ----------
const shopOwner = "Ali";                  // string
const taxRate = 0.08;                     // number
const isOpen = true;                      // boolean
let temporaryData;                        // undefined (declared but not assigned)
const emptyValue = null;                  // null (intentionally empty)

// ---------- 2. Array of product objects ----------
const cart = [
    { name: "Keyboard",  price: 25,  quantity: 2 },
    { name: "Mouse",     price: 15,  quantity: 1 },
    { name: "Monitor",   price: 200, quantity: 1 },
    { name: "USB Cable", price: 10,  quantity: 3 }
];

// ---------- 3. Function Declaration: calculateTotal with default parameter ----------
function calculateTotal(cart = []) {
    // Arithmetic operators: * and +
    let total = 0;

    // For loop (traditional)
    for (let i = 0; i < cart.length; i++) {
        const subtotal = cart[i].price * cart[i].quantity;   // arithmetic: multiplication
        total = total + subtotal;                            // arithmetic: addition
    }

    return total;
}

// ---------- 4. Function Expression: getExpensiveItems using .filter() ----------
const getExpensiveItems = function(cart, minPrice = 50) {    // default parameter
    // Comparison operators: > (greater than)
    // .filter() returns a new array with items that pass the test
    return cart.filter(item => item.price > minPrice);
};

// ---------- 5. Arrow Function: listItems using .map() with template literals ----------
// Template literal: `${expression}` embeds variables/expressions into strings
const listItems = (cart) => {
    return cart.map(item => {
        const lineTotal = item.price * item.quantity;          // arithmetic: multiplication
        // Template literal with variable interpolation
        return `${item.name} — $${item.price} x ${item.quantity} = $${lineTotal}`;
    });
};

// ---------- 6. Arrow Function: findItem using .find() ----------
// .find() returns the first object that matches the condition
const findItem = (cart, searchName) => {
    // Comparison: === (strict equality), toLowerCase() for case-insensitive
    return cart.find(item => item.name.toLowerCase() === searchName.toLowerCase());
};

// ---------- 7. Logical operators example ----------
// Logical AND (&&) — both must be true
const hasItems = cart.length > 0 && calculateTotal(cart) > 0;   // true && true => true

// Logical OR (||) — at least one is true
const canCheckout = isOpen || false;                            // true || false => true

// Logical NOT (!) — inverts boolean
const isClosed = !isOpen;                                       // false

// ---------- 8. Falsy values demonstration ----------
/*
  Falsy values in JavaScript:  0, "", null, undefined, NaN, false
  Everything else is truthy.
*/
const falsyExamples = [
    false,
    0,
    "",
    null,
    undefined,
    NaN
];

function checkTruthiness(value) {
    if (value) {
        return `${value} is TRUTHY`;
    } else {
        return `${value} is FALSY`;
    }
}

// ---------- LOGGING ALL RESULTS ----------
console.log("================== CART.JS ==================");
console.log("Store:", storeName);
console.log("Discount:", discountCode);
console.log("Tax rate:", taxRate);
console.log("Shop open:", isOpen);
console.log("Temporary data:", temporaryData);
console.log("Empty value:", emptyValue);
console.log("Has items (logical AND):", hasItems);
console.log("Can checkout (logical OR):", canCheckout);
console.log("Is closed (logical NOT):", isClosed);
console.log("");

console.log("--- Falsy value check ---");
falsyExamples.forEach(item => {
    console.log(checkTruthiness(item));
});
console.log("");

console.log("--- Cart Items ---");
console.log(JSON.stringify(cart, null, 2));
console.log("");

console.log("--- calculateTotal (Function Declaration) ---");
const total = calculateTotal(cart);
console.log(`Total cart value: $${total} (template literal inside log)`);
console.log("");

console.log("--- getExpensiveItems (Function Expression) ---");
// Comparison: <
const expensiveItems = getExpensiveItems(cart, 20);
console.log("Items priced above $20:", expensiveItems);
console.log("");

console.log("--- listItems (Arrow Function with .map()) ---");
const itemStrings = listItems(cart);
itemStrings.forEach(line => console.log(line));
console.log("");

console.log("--- findItem (Arrow Function with .find()) ---");
const found = findItem(cart, "monitor");
console.log("Searching for 'monitor':", found);
console.log("");

// Using ternary operator to check if cart is empty
// Ternary syntax: condition ? valueIfTrue : valueIfFalse
const itemCount = cart.length;
const cartStatus = itemCount === 0 ? "Cart is empty" : `Cart has ${itemCount} items`;
console.log("Cart status (ternary):", cartStatus);

// For...of loop (modern loop for arrays)
console.log("--- For...of loop ---");
for (const item of cart) {
    console.log(`${item.name}: $${item.price} x ${item.quantity}`);
}