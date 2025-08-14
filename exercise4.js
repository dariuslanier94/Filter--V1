/*
WEEKLY REVIEW EXERCISES — 

1. Declare a variable and assign your full name to it as a string.
 let name = "Darius Lanier"
2. Create a variable called `age` and assign your age to it as a number.
let age = 30;
3. Create a variable called `isStudent` and assign it a boolean value (true or false).
isStudent = true;
4. Create an array called `colors` that contains three of your favorite colors.
let colors =["red", "black", "green"];
5. Create an object called `profile` that includes your name, age, and isStudent status as key-value pairs.
let profile = {
    name: "Darius Lanier",
    age: 30,
    isStudent: true
};
console.log(profile);
6. Use console.log() and typeof to print the data type of the `colors` variable.
console.log(typeof colors);
7. Use prompt() to ask the user what their favorite food is and save it to a variable.
let favFood= prompt("What is your favorite food?", "Enter food here");
8. Use alert() to display a message like:
   "Yum! I also like [user’s favorite food]"
let alertMessage =alert("Yum! I also like " + favFood);
9. Use confirm() to ask the user if they want dessert.
   Store the result in a variable.
let dessert = confirm("Do you want dessert?");
10. Use a ternary operator to show an alert:
    If they want dessert, show: "Let's get some!"
    If they don't, show: "Maybe next time!"
let dessertMessage = dessert ? alert("Let's get some!") : alert("Maybe next time!");
11. Prompt the user for their age.
    If they are 18 or older, alert "Welcome!"
    Otherwise, alert "Too young!"
    (Use a ternary operator)

    let age = prompt("Enter Age Here")
let AgeMessage = age >= 18 ? "alert("Welcome!") : alert("Too young!")

12. Ask the user if they are excited for the weekend using confirm().
    Show an alert based on their answer:
    - If true: "Enjoy your weekend!"
    - If false: "Hope it goes by fast!"
    
    let weekend = confrim( "Are you excited for the weekend")
    let WeekendConfirm = Weekend ? ("Enjoy your weekend!") : ("Hope it goes by fast!")

13. Use logical AND (&&) to check if both `fullName` and `age` are truthy.
    Show an alert:
    - If both are truthy: "User is valid"
    - Otherwise: "Missing info"

fullName = "Darius Lanier";
age = 30;   
let ValidUser = (fullName && age) ? alert("User is valid") : alert("Missing info");    

14. Prompt the user to enter a number.
    Use the modulus operator (%) and a ternary to check if it’s even or odd.
    Show an alert with the result.

let number = prompt("Enter a number:");
let EvenOddMessage = (number % 2 === 0) ? alert("The number is even") : alert("The number is odd");

15. Declare a constant called PI and assign it the value 3.14.
    Try to change its value.
    Leave a comment in your code explaining what happens.

    const PI = 3.14;
    // you cannot change the value of a constant, so it will result in an error if you try to reassign it.
*/
