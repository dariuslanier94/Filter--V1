// let n4 = +"abcd"
// console.log(typeof n4);
// console.log(n4) // NaN

// let nn1 = 10;
// let nn2= 10;
// console.log(nn1);
// console.log(nn1++)
// console.log(nn1);

// UNARY INCREMENT & DECREMENT OPERATORS
// let x = 0;
// x = x + 100;
// x += 100;
// // all these are equivalent

// LOGIC OPERATORS
// // conjuntion
// console.log(true && true); // true
// console.log(true && false); // false 
// console.log(false && true); // false
// console.log(false && false); // false
// // only one false is enough for the result to be false

// alternative
// console.log(true || true); // true
// console.log(true || false); // true 
// console.log(false || true); // true
// console.log(false || false); // false
// only one true is enough for the result to be true

// Negation
// console.log(!true); // false
// console.log(!false); // true
// only one ! is enough to negate the value, but !! will return the original value

// const a = false;
// const b = true;
// const c = false
// const d = true;
// consosle.log(a && b && c || d); // true
// console.log(a && b && (c || d)); // false


// let nr=0;
// let year = 1970;
// let name = "Darius";
// let empty = "";
// console.log(!nr); // Number
// console.log(!year); // Number 
// console.log(!name); // String
// console.log(!empty); // String

// console.log(true && 1992);
// console.log(2 || 5);
// console.log(0 && 5); // 0
// console.log(0 || 5); // 5

//  non-boolean values and locical operators returns the first or second operand instead of true or false
// AND will return the first operand if it evaluates to false, otherwise it returns the second operand
// OR will return the first operand if it evaluates to true, otherwise it returns the second operand
// NOT will return the negation of the operand


console.log(2 * 3 + 1);      // expected 7  
console.log(2 * 4);          // expected 16  
console.log(5 ** 1);          // expected 5  
console.log(8 ** 2 -5 **2);   // expected 39
//fill in the missing operators to get the expected result

console.log(true || false);  
console.log(!false && !false);  
console.log(!false && !false && true);  
console.log(true || false && false && true);
//fill in the missing operators so that you get the result of true
