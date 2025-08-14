// ===== 1. Variable Declaration =====

// Q1: Fill in the blank to declare a variable that can change.
let pet = "cat";

// Q2: Declare a variable called "pet" with the value "cat", then change it to "dog".
pet = "dog";

// ===== 2. Constants =====

// Q3: Fill in the blank to declare a constant.
const birthYear = 1990 ;

// Q4: Declare a constant called "birthYear" and try to change its value. What happens?
birthYear = 1995 ;

// ===== 3. var Keyword =====

// Q5: Fill in the blank to declare a variable using var.
var hobby = "hiking";

// Q6: Declare a var called "hobby" with any string value, then reassign a new value.
var hobby = "basketball";

// ===== 4. Primitive Data Types =====

// Q7: Fill in the blank with a primitive data type value.
let isReady = true; // true or false

// Q8: Declare a variable for each of the following: Boolean, Number, String, BigInt, Symbol, Undefined, and Null.
let boolean = false;
let age = 30;
let string = " Javascript"
let bigint = BigInt(12345);
let symbol =symbol("unique");
let undefined ;
let nullValue = null;

// ===== 5. typeof Operator =====

// Q9: Fill in the blank to log the type of the variable.
console.log(typeof age);

// Q10: Create variables for different primitive types, then log their types using typeof.
console.log(typeof booleant); // Boolean
console.log(typeof age); // Number
console.log(typeof string); // String
console.log(typeof bigint); // BigInt
console.log(typeof symbol); // Symbol
console.log(typeof undefined); // Undefined
console.log(typeof null); // Object (this is a known JavaScript quirk)

// ===== 6. Type Conversion =====

// Q11: Fill in the blank to convert "123" to a number.
let num = Number("123");

// Q12: Convert a string to a number, and convert 0 to a Boolean. Log both results.
let strToNum = Number("456");
let zeroToBoolean = Boolean(0);
console.log(strToNum); // 456
console.log(zeroToBoolean); // false


// ===== 7. Arrays =====

// Q13: Fill in the blank to create an array with any values.
let list = [1, 2 , 3];

// Q14: Create an array with different types of values including a nested array. Access the number inside the nested array.
let MyArray = [1, "jane", 3, [4,5,6]];
console.log(MyArray[3][1]);

// ===== 8. Adding to Arrays =====

// Q15: Fill in the blank to add an element to an array.
list.push("Jonny");
console.log(list);

// Q16: Use push() to add a new value to an existing array and log the updated array.
MyArray.push(8)
console.log(myArray);

// ===== 9. Objects =====

// Q17: Fill in the blank to create an empty object.
let obj = {
    firstName: "Darius",
    age: 30
    };

// Q18: Create an object with keys: firstName, age, isTeacher. Log one value and update age.
let obj1 = {
    firstName: "Franklin",
    age: 25,
    isteacher: true
};
console.log(obj1.firstName);
obj1.age = 26;

// ===== 10. Bracket Notation =====

// Q19: Fill in the blank to access a key with a dash.
console.log(obj["home-address"]);


// Q20: Create an object with a key like "home-address" and use bracket notation to log its value.
obj["home-address"] = "5212 Lions Gate"

// ===== 11. String Concatenation =====

// Q21: Fill in the blanks to concatenate strings.
let sentence = "Hello, my name is " + firstName + ".";

// Q22: Create a sentence that includes a name and age using concatenation.
let NewSentence = "hello " + firstName + " You are " + obj.age + " years old."
console.log(NewSentence);

// ===== 12. String Interpolation =====

// Q23: Fill in the blank using string interpolation.
let sentence2 = `My name is ${firstName}`;
console.log(sentence2);

// Q24: Recreate your sentence from Q22 using template literals.
let sentence3 = `Hello ${obj1.firstName}, you are ${obj1.age} years old.`;
console.log(sentence3);

// ===== 13. Bonus Knowledge Check =====

// Q25: What’s the difference between let, const, and var?
    // let allows you to declare variables that can be reassigned, //
    // const is used for variables that should not change,//
    // var is function-scoped and can be redeclared within the same scope. // 

// Q26: What’s the main difference between string interpolation and concatenation?
    // String interpolation uses template literals (backticks) and allows for easier variable insertion, //
    // while concatenation uses the + operator to combine strings. //