/*
1. FOR...OF (write-from-scratch)
Create an array of five numbers. Use a for...of loop to calculate the total sum and log the result.
*/
//  let values= [5, 10, 15, 20, 25];
//  let sum = 0;
//  for (let value of values){
//    sum += value;
//  };
// console.log(sum);

/*
2. FOR...OF (fill-in-the-blank)
Loop through this array and print each city name.
*/

 let cities = ["Tokyo", "Tijuana", "Toronto"];
 for (let city of cities) {
  console.log(city);
 }


/*
3. FOR...OF (challenge)
Given an array of people objects, print only the names of people who are 18 or older.
*/

let people = [
  { name: "Alex", age: 17 },
  { name: "Jordan", age: 21 },
  { name: "Casey", age: 19 }
];
console.log()
for (let person of people) {
  if(person.age >= 18) {
    console.log(`${person.name} (${person.age})`);
  };
};

/*
4. FOR...IN (write-from-scratch)
Loop through the object below and print each key and value using bracket notation.
*/


let car = {
  make: "Toyota",
  model: "Corolla",
  year: 2022
};

for( let key in car) {
  console.log(`${key}: ${car[key]}`);
}


/*
5. FOR...IN (fill-in-the-blank)
Fill in the missing parts to loop through an object.
*/
let book = {
  title: "1984",
  author: "George Orwell"
};

for (let key in book) {
  console.log(` ${key} + ": " + {book[key]}`);
}



/*
6. Object.keys() (write-from-scratch)
Use Object.keys() to log all the keys of this object.
*/

let pet = {
  name: "Whiskers",
  type: "cat",
  age: 2
};

console.log(Object.keys(pet));


/*
7. Object.values() (fill-in-the-blank)
Use Object.values() to loop through the values and log them.
*/
let movie = {
  title: "Inception",
  year: 2010,
  genre: "Sci-Fi"
};

let values = Object.values(movie);
for (let value of values) {
  console.log(value);
}



/*
8. Object.entries() (challenge)
Print each key-value pair from the object in the format: "key --> value"
*/

let user = {
  username: "coolCoder",
  points: 1500,
  level: "pro"
};
let key = Object.entries(user);
for (let [key, value] of Object.entries(user)) {
  console.log(`${key} : ${value}`);
}



/*
9. BONUS - Continue statement:
Loop through numbers 0 to 5. Skip the number 3 using `continue`. Print the rest.
*/
let numbers = [0, 1, 2, 3, 4, 5];
for (let number of numbers) {
  if (number === 3) {
    continue;
  }
  console.log(number);
}


/*
10. BONUS - Break statement:
Loop through an array of tasks and stop the loop when you find the task "done".
*/

let tasks = ["start", "load", "done", "cleanup", "exit"];
for (let task of tasks) {
  if (task === "done") {
    console.log("Current task: Done, Task completed, exiting loop.");
    break;
  }
  console.log(`Current task: ${task}`);
}
