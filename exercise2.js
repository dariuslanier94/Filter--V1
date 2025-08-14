// ===== 1. Arithmetic and Grouping =====

// Q1: What will this expression return? Predict before running.
console.log(3 * 3 + 2);
11
// Q2: Now change the expression so that 3 is added to 2 first.
console.log(3 * (3 + 2));


// ===== 2. Unary Operators =====

// Q3: Convert the string "10" to a number using unary +.
let converted = +"10";
console.log(converted);

let converted = 10
console.log(converted);
console.log(typeof converted);

// Q4: Use unary - to turn 9 into -9, then log it.
let number= 9;
let n1= -number;
console.log(n1);

// ===== 3. Compound Assignment Practice =====

// Q5: Start with a variable num = 5.
// Add 15 to it using += and log the result.
let num = 5;
num += 15;
console.log(num);

// Q6: Multiply a variable value = 4 by 5 using *=, then divide by 2 using /=.
let x = 4;
x *= 5;
console.log(x);
x /= 2;
console.log(x);

// ===== 4. Logical NOT (!) and Double Bang (!!) =====

// Q7: What does !0 return? Try it below:
console.log(!0);
true 
// Q8: What does !!"hello" return? Try it and explain in a comment.
console.log(!!"hello");
// true, because !! returns to original value, and "hello" is a truthy value.

// ===== 5. OR (||) and AND (&&) with Non-Booleans =====

// Q9: Use || to pick the first truthy value between "" and "fallback".
let name = "" || "fallback";
console.log(name);
fallback
// Q10: What does this return: "text" && 123 ? Why?
console.log("text" && 123);
123 because both operands are truthy, and && returns the last truthy value.

// ===== 6. String Practice =====

// Q11: Use string concatenation to create this sentence: "My name is Alex."
let myName = "Alex";
let sentence1 = "My name is " + myName + ".";
console.log(sentence1);

// Q12: Now do the same with string interpolation using backticks.
let sentence = 'My name is ${myname}';
console.log(sentence);

// ===== 7. Truthy / Falsy Coercion =====

// Q13: Below are JavaScript's 7 falsy values.
// Log each one using !! to check its Boolean conversion.
console.log(!!false); 
console.log(!!0);
console.log(!!"");
console.log(!!null);
console.log(!!undefined);
console.log(!!NaN);
console.log(!!0n);


// ===== 8. Mini Project – Display Name (no if!) =====

// Step 1: Declare a variable called `username` and assign it an empty string.
let username = "";

// Step 2: Use || to assign a fallback name.
let fallback = username || "darius";

// Step 3: Use string interpolation to greet the user by name.
let sentence3 = `Hello, ${fallback}! Welcome to the site.`;
console.log(sentence3);

// Step 4: Use !! to log whether the original username was truthy or falsy.
username = !!username;
console.log(username); // false, because username is an empty string