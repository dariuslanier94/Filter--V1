/*
📝 MINI PROJECT INSTRUCTIONS — BUILD YOUR OWN USER PROFILE

You're going to collect information from a user and build a small profile object 
based on their input. Then, you'll show personalized messages using alert and confirm.

1. Ask the user for the following using prompt():
   - Their first name
   - Their last name
   - Their age
   - Their favorite color
   - Their favorite hobby
 
   Let FirstName = prompt("What is your first name?", "Enter your first name here");
   let lastName = prompt("What is your last name?", "Enter your last name here");
   let age = prompt("How old are you?", "Enter your age here");
   let favColor = prompt("What is your favorite color?", "Enter your favorite color here");
   let favHobby = prompt("What is your favorite hobby?", "Enter your favorite hobby here");
let firstName = prompt("What is your first name?"); 

   alert("Hello " + firstName + "!");

let lastName = prompt("What is your last name?");  
   alert("Nice to meet you, " + firstname + lastName + "!");
   
let age = prompt("How old are you?"); 
   confirm("You are " + age + " years old.");

let favoriteColor = prompt("What is your favorite color?"); 
   let FavColorMessage = red ? alert("That is mine too!") : alert("I guess we have different tastes!");

let favoriteHobby = prompt("What is your favorite hobby?");
   alert("That's great! I love " + favoriteHobby + " too!");

2. Combine their first and last name into a fullName string using string interpolation or concatenation.
   let fullName = firstName + " " + lastName;
   let sentence = "Your name is [fullName].";

3. Create an object called `userProfile` with the following properties:
   - fullName (from step 2)
   - age (as a number)
   - favoriteColor
   - favoriteHobby
   - isAdult (a boolean — true if age is 18 or older)

let userProfile = {
    fullName: fullName,
    age: parseInt(age),
    favoriteColor: favoriteColor,
    favoriteHobby: favoriteHobby,
    isAdult: age >= 18
};

4. Ask the user with confirm():
   - "Would you like to view your profile summary?"

   let Profile= confirm("Would you like to view your profile summary?");

5. If the user clicks OK, show an alert with a formatted message like:
   "Hello [fullName]! You're [age] years old. Your favorite color is [color] and you love [hobby]."

  let ProfileMessage = profile ? alert("Hello " + [fullName"] + "! You're " + [age] + " years old. Your favorite color is " + [favoriteColor] + " and you love " + [favoriteHobby] + ".");

6. Ask one more confirm question:
   - "Are you excited to learn JavaScript?"

let excited = confirm("Are you excited to learn JavaScript?");

7. Based on their answer, show an alert with:
   - "Awesome! Let's keep going!" OR
   - "No worries, it'll grow on you!"

let excitedMessage = excited ? alert("Awesome! Let's keep going!") : alert("No worries, it'll grow on you!");

8. Use console.log() to print the userProfile object at the end.
console.log(userProfile);
*/



let firstName = prompt("What is your first name?", "Enter your first name here");
let lastName = prompt("What is your last name?", "Enter your last name here");
let age = prompt("How old are you?", "Enter your age here");
let favColor = prompt("What is your favorite color?", "Enter your favorite color here");
let favHobby = prompt("What is your favorite hobby?", "Enter your favorite hobby here");

// Greetings
alert("Hello " + firstName + "!");
alert("Nice to meet you, " + firstName + " " + lastName + "!");
confirm("You are " + age + " years old.");

// Favorite color response
if (favColor.toLowerCase() === "red") {
  alert("That is mine too!");
} else {
  alert("I guess we have different tastes!");
}

alert("That's great! I love " + favHobby + " too!");

// Create profile object
let fullName = firstName + " " + lastName;
let userProfile = {
  fullName: fullName,
  age: parseInt(age),
  favoriteColor: favColor,
  favoriteHobby: favHobby,
  isAdult: age >= 18
};

// Optional profile summary
let showProfile = confirm("Would you like to view your profile summary?");
if (showProfile) {
  alert("Hello " + fullName + "! You are " + age + " years old. Your favorite color is " + favColor + " and you love " + favHobby + ".");
}

// JavaScript excitement check
let excited = confirm("Are you excited to learn JavaScript?");
if (excited) {
  alert("Awesome! Let's keep going!");
} else {
  alert("No worries, it'll grow on you!");
}

// Log user data to console
console.log(userProfile);


