// //Exercise 1

// let number = prompt("Enter a number");
// number = Number(number); // Convert to a number instead of a string

// if (number > 90 && number < 110) {
//     console.log("Bingo!");
// } else {
//     console.log("Miss!");
// }


// // Exercise 2

// let number = prompt("Enter a number");
// number = Number(number); // convert to a number instead of a string
// console.log( number > 90 && number < 110 ? "Bingo!" : "Miss!" );


// //Exercise 3

// let num1 = prompt("Enter the first number");
// num1 = Number(num1);

// let num2 = prompt("Enter the second number");
// num2 = Number(num2);

// let operation = prompt("Enter an operation (+, -, *, /)");

// if (isNaN(num1) || isNaN(num2) || !['+', '-', '*', '/'].includes(operation)) {
//     console.log("Please enter valid numbers and a valid operation.");
// } else {
//     let result;

//     switch (operation) {
//         case '+':
//             result = num1 + num2;
//             break;
//         case '-':
//             result = num1 - num2;
//             break;
//         case '*':
//             result = num1 * num2;
//             break;
//         case '/':
//             if (num2 === 0) {
//                 console.log("Cannot divide by zero.");
//                 break;
//             }
//             result = num1 / num2;
//             break;
//     }

//     // Only display result if it's defined
//     if (result !== undefined) {
//         console.log(`The result of ${num1} ${operation} ${num2} is: ${result}`);
//     }
// }

// //Exercise 4
// let contacts = [{
//     name: "Maxwell Wright",
//     phone: "(0191) 719 6495",
//     email: "Curabitur.egestas.nunc@nonummyac.co.uk"
// }, {
//     name: "Raja Villarreal",
//     phone: "0866 398 2895",
//     email: "posuere.vulputate@sed.com"
// }, {
//     name: "Helen Richards",
//     phone: "0800 1111",
//     email: "libero@convallis.edu"
// }];
// //1st showing the first contact on this list
// //2nd showing the last contact on this list
// //3rd and final option adding a new contact to the list

// let choice = prompt("Choose an option: \n1. Show first contact\n2. Show last contact\n3. Add a new contact");

// if (choice === "1") {
//   let first = contacts[0];
//   alert(`First Contact:\nName: ${first.name}\nPhone: ${first.phone}\nEmail: ${first.email}`);
// } else if (choice === "2") {
//   let last = contacts[contacts.length - 1]; /* 
//   contacts.length shows how many items are in array, -1 is alwaays the last element in an array */

//   alert(`Last Contact:\nName: ${last.name}\nPhone: ${last.phone}\nEmail: ${last.email}`);
// } else if (choice === "3") {
//   let name = prompt("Enter the contact's name:");
//   let phone = prompt("Enter the contact's phone:");
//   let email = prompt("Enter the contact's email:");

//   let newContact = {
//     name: name,
//     phone: phone,
//     email: email
//   };

//   contacts.push(newContact);

//   alert(`New contact added:\nName: ${newContact.name}\nPhone: ${newContact.phone}\nEmail: ${newContact.email}`);
// } else {
//   alert("Invalid option. Please refresh and try again.");
// }


// for ... of loops

    // let cities = [
//     { name: "New York", population: 18.65e6 },
//     { name: "Cairo", population: 18.82e6 },
//     { name: "Mumbai", population: 19.32e6 },
//     { name: "São Paulo", population: 20.88e6 },
//     { name: "Mexico City", population: 21.34e6 },
//     { name: "Shanghai", population: 23.48e6 },
//     { name: "Delhi", population: 25.87e6 },
//     { name: "Tokyo", population: 37.26e6 }
// ];
 
// //I want to get the cities with a pop > 20e6
 
// //for each city of the array cities
// for(let city of cities){
 
// //if that city has > 20e6
//     if(city.population > 20e6){
// //console.log that city and population
//         console.log(`${city.name} (${city.population})`);
//     };
 
// };
 

