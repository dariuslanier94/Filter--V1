// 1. WHILE LOOP (standard):
// Create a while loop that counts from 0 to 4 and logs each number to the console.
let count = 0;
while (count < 5) {
  console.log(count);
  count++;
}

// 2. WHILE LOOP (fill-in-the-blank):
// Fill in the blanks to make a loop that adds up numbers from 1 to 5.
let sum = 0;
let num = 1;
while (num <= 5) {
  sum += num;
  num++;
}
console.log("Sum:", sum);


// 3. WHILE LOOP (standard):
// Start with money = 0. Ask the user: “Do you want more money? (yes or no)”
// If yes, add $10 and repeat. If no, exit and alert total money.


// 4. DO...WHILE LOOP (fill-in-the-blank):
// Keep asking the user for a secret word until they enter "unicorn".
let secret;
do {
  secret = prompt("What's the secret word?");
} while (response === "unicorn");



// 5. FOR LOOP (standard):
// Print even numbers from 2 to 10 using a for loop.
for (let i = 2; i <= 10; i += 2) {
  console.log(i);
}

// 6. FOR LOOP (fill-in-the-blank):
// Loop through the array and print each item.
let pets = ["dog", "cat", "hamster"];
for (let i = 0; i < 2; i++) {
  console.log(pets[i]);
}


// 7. FOR LOOP (standard):
// Create a total from this array: [100, 200, 300, 400].
// Log the final total.
let values = [100, 200, 300, 400];
let sum = 0;
for (let i =0; i < 4; i++) {
  sum += values[i];
}

// 8. FOR LOOP (fill-in-the-blank):
// Print the numbers 5 down to 1 using a for loop.
for (let i = 5; i >= 1 ; i--) {
  console.log(i);
}


// 9. CHALLENGE (standard):
// Ask the user how many stars they want to see.
// Use a for loop to log that many "*" characters.
let stars = prompt("How many stars do you want to see?");
for (let i = 0; i < stars; i++) {
  console.log("*");
}

// 10. CHALLENGE (standard):
// Loop through this array of grades and count how many are passing (>= 70).
// Then alert how many passed.
let grades = [88, 55, 92, 67, 75, 49];
let passingCount = 0;
for (let i = 0; i < grades.length; i++) {
  if (grades[i] >= 70) {
    passingCount++;
  }
}
alert("Number of students who passed: " + passingCount);


//Challenge (Advanced)
//create an empty array and use a loop to have the client enter names and then .push those names to the empty array
//create a for loop to console.log the names of that array

let names = [];
let numberOfNames = prompt("How many names do you want to enter?");
for (let i = 0; i < numberOfNames; i++) {
  let name = prompt("Enter name " + (i + 1) + ":");
  names.push(name);
}
for (let i = 0; i < names.length; i++) {
  console.log(names[i]);
} 