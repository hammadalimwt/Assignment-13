// String
let name = "Hammad";

// Number
let age = 24;

// Boolean
let isStudent = true;

// Undefined
let result;

// Null
let userData = null;


// Check Data Types using typeof

console.log("Type of name:", typeof name);
console.log("Type of age:", typeof age);
console.log("Type of isStudent:", typeof isStudent);
console.log("Type of result:", typeof result);
console.log("Type of userData:", typeof userData);

// Type Conversion

// Convert string to number
let stringNumber = "25";
let convertedNumber = Number(stringNumber);

// Convert number to string
let numberValue = 100;
let convertedString = String(numberValue);

// Convert string to boolean
let stringBoolean = "true";
let convertedBoolean = Boolean(stringBoolean);


// Print Converted Values

console.log("Converted Number:", convertedNumber);
console.log("Type:", typeof convertedNumber);

console.log("Converted String:", convertedString);
console.log("Type:", typeof convertedString);

console.log("Converted Boolean:", convertedBoolean);
console.log("Type:", typeof convertedBoolean);


// Step 6: Practice Task (Important)

// Non-numeric string to number
let nonNumericString = "abc";
let convertNonNumeric = Number(nonNumericString);

console.log("Non-numeric to number:", convertNonNumeric);
console.log("Type:", typeof convertNonNumeric);
// Observation: Result is NaN (Not a Number)

// Convert 0 and 1 into boolean
let booleanFromZero = Boolean(0);
let booleanFromOne = Boolean(1);

console.log("Boolean from 0:", booleanFromZero);
console.log("Boolean from 1:", booleanFromOne);

// Observations:
// Boolean(0) returns false
// Boolean(1) returns true
