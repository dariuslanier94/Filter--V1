// // // // function statements
// // // //w/o rec
// // // function factorial(n) {
// // //     let result = 1;
// // //     while (n > 1) {
// // //         result *= n;
// // //         n--;
// // //     };
// // //     return result;
// // // }
// // // console.log(function(6)); // 720

// // // //w/ recursion
// // // function factorial(n){
// // //     return n > 1 ? n * factorial(n - 1) : 1;
// // // }
// // // factorial(6); // 720

// // // // recursion ladder
// // // let totalSteps= 5;
// // // let currentStep = 1;
// // // let currentline = "";
// // // function ladder(n, step,Line) {
// // //     if (step > n) return
// // //     line += "#";
// // //         console.log(Line);
// // //         ladder(n, step + 1, Line);
// // //     }
// // // ladder(totalSteps, currentStep, currentline);

// // // // function expression
// // // let myAdd = function(a, b) {
// // //     return a + b;
// // // };
// // // console.log(myAdd(1,2));

// // //callback function

// // //synchronous callaback

// // let inner = function() {
// //     console.log("Inner 1");
// // }

// // let outer = function(fn) {  // this is a higher-order function
// //     console.log("Outer 1");// this will execute first
// //     fn();   // this will execute the inner function
// //     console.log("Outer 2"); // this will execute after the inner function
// // };

// // outer(inner); // Outer 1, Inner 1, Outer 2


// // // asynchronous callback
// //  function sayHello() {
// //     console.log("Hello...");
// // };
// // setTimeout(sayHello, 3000); // This will execute after 3 seconds

// // // or

// // setTimeout(function() {
// //     console.log("Hello...");
// // }, 3000); // This will also execute after 3 seconds

// //     //setInterval

// //     function showTime() {
// //         console.log( "Time now:" , new Date().toLocaleTimeString());
// //     };

// //    let stopInterval = setInterval(showTime, 3000); // This will execute every 3 second
   
// //     setTimeout(function() {
// //         clearInterval(stopInterval); // This will stop the interval after 15 seconds
// //         console.log("Function showTime has stopped");
// //     }, 15000); // Stop after 15 seconds


// //     function startRepeating() {
// //         console.log("Starting your interval...");
// //         let count = 0;
// //         const id1 = setInterval(function() {
// //             console.log("Repeat every 2 seconds");
// //             count++;
// //             if (count === 5) {
// //                 clearInterval(id1);
// //                 console.log("Stopped after 5 repetitions");
// //             }
// //         }, 2000)
// //     };

// //     setTimeout(function() {
// //         console.log( "wating 3 seconds to start...")
// //         startRepeating();
// //     }, 3000)   


// // // use recusive and setTimeout print 1 to 5 with a 1 second delay between each
// // function recursiveTimer(count) {
// //     if (count > 5) return;
// //         console.log(count);
// //         setTimeout(function(){
// //         recursiveTimer(count + 1);
// //     }, 1000);
// // };

// // recursiveTimer(1);

// // // Arrow functions
// // let add = (a, b) => {
// //     return a + b;
// // }
// //     // or 

// // let add = (a,b) => a + b;
// //     // or 
// // let print = (a) => console.log(a)

// // // Sort()- sort elements of an array (string)

// // const months = ["March", "Jan", "Feb", "Dec"];

// // months.sort();

// // console.log(months);

// // // Expected output: Array ["Dec", "Feb", "Jan", "March"]

// // // Sort()- sort elements of an array (numbers)
// //  let numbers = [4,1,10,3]
// // // ascending
// // numbers.sort(function(a,b){
// //     return a - b;
// // })

// // console.log(numbers)


// // // descending order
// // numbers.sort(function(a,b){
// //     return b - a
// // })
// // console.log(numbers)

// // // arrow functions w/sort method
// // numbers.sort((a,b) => a -b);
// // console.log(numbers)


// // let numbers = [50, 10, 40, 30, 20];

// // function compareNumbers(a, b) {

// //      let retVal = 0;

// //      if (a < b) {

// //          retVal = -1;

// //      } else if(a > b) {

// //          retVal = 1;

// //      }

// //      return retVal;

// // }

// // let sorted = numbers.sort(compareNumbers);

// // console.log(sorted); // [10, 20, 30, 40, 50]

// /* Task 1A. Try to modify the above piece of code to make it as short as possible. Suggestions:
// use an anonymous function;
// use an arrow function;
// consider skipping the if statement.
// */

// let numbers = [ 50,10,40,30,20]
// numbers.sort((a,b) => a-b);
// console.log(numbers)

// numbers.sort((a,b) => b - a)
// console.log(numbers)

// /* Write three functions with the names add, sub, and mult, which will take two numerical arguments. 
// The functions are to check if the given arguments are integers (use Number.isInteger). \
// If not, they return NaN, otherwise they return the result of addition, subtraction, or multiplication respectively. 
// The functions are to be declared using a function statement.
// */

// function add(a,b){
// if (!numbers.isInteger(a) || !number.isInteger(b)) return NaN;
// }
// return a + b

// function Sub(a,b) {
// if (!numbers.isInteger(a) || !number.isInteger(b)) return NaN;
// }
// return a - b

// function mult(a,b){
//     if (!numbers.isInteger(a) || !number.isInteger(b)) return NaN;
// }
// return a * b




let contacts = [{

    name: "Maxwell Wright",

    phone: "(0191) 719 6495",

    email: "Curabitur.egestas.nunc@nonummyac.co.uk"

}, {

    name: "Raja Villarreal",

    phone: "0866 398 2895",

    email: "posuere.vulputate@sed.com"

}, {

    name: "Helen Richards",

    phone: "0800 1111",

    email: "libero@convallis.edu"

}];
 
/* Give the user the option to select a sort action from the list. 
When this option is selected, the user should be able to specify whether
 they want to sort the contacts by name, phone, or email. 
use .toLowerCase()
*/
 
// let optionSelect = prompt(" How would you like to sor the contacts? Enter 'name', 'phone', or 'email' :").toLowerCase();

// if(optionSelect === "name" || optionSelect === "phone" || optionSelect === "email"){
//     contacts.sort(function(a,b){
//         return a[optionSelect].toLowerCase().localeCompare (b[optionSelect].toLowerCase());
//     });
//     let result = "";
//     for (let contact of contacts){
//         result += `Name: ${contact.name}, Phone: ${contact.phone}, Email: ${contact.email} \n`;
//     }
//     alert(result);
// } else {
//     alert("Invalid choice. Please try again");
// }






// let action = prompt("Type 'sort' to sort your contacts.")
 
// if(action === "sort"){
 
//     let field = prompt("Sort by: name, phone, or email?  Please type which one you want.");
 
 
//     if(field === "name" || field === "phone" || field === "email"){
 
//         //sort the fields
//         contacts.sort(function(a,b){
//             if(a[field] < b[field]){
//                 return -1;
//             }else if(a[field] > b[field]){
//                 return 1;
//             }else{
//                 return 0;
//             }
//         })
 
//         let message = "Sorted contacts: \n\n";
 
//         for(let i = 0; i < contacts.length; i++){
//             message += "Name: " + contacts[i].name + "\n\n";
//             message += "Phone: " + contacts[i].phone + "\n\n";
//             message += "Email: " + contacts[i].email + "\n\n";
 
//         };
 
//         alert(message);
 
//     } else {
//         alert("Invaild Field: Enter name, phone, or email.")
//     }
 
// }else {
//     alert("No action selected.")
// };


