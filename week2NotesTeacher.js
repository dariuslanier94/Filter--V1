//Conditional Statements
/*
conditional execution or control flow statements

if statement (basic)
syntax:
    if(condition){  ---> EXPRESSION
    
    CODE BLOCK
    
    };


the condition will eval to true or false

// have a scope




*/


// let isUserReady = confirm("Are you Ready?");
// console.log(isUserReady);

// if(isUserReady){
//     alert("User is ready!")
//     //local or block scope
// };


// //scope
// let counter;//global scope
// console.log(counter);

// {
// //local or block scope
//     counter = 1;
//     console.log(counter);

// };

// counter += 1;//counter = counter + 1;
// console.log(counter);


// let height = 100;

// {

//     var weight = 70;
//        {//nested scope
        
//         console.log(height);
//         console.log(weight);
//        } 
       
// }

// console.log(height);
// console.log(weight);


// let unitPrice = 10;

// let pieces = prompt("How many pieces do you want?", 0);
// if(pieces > 0){
//     let total = unitPrice * pieces
//     console.log(total);
// };


// let points = 300;
// let cartValue = 45;
// let shippinCost = 9.99;
// let userAge = 27;
// if(userAge >= 21){
//     if(points >= 500 || cartValue >= 300){
//         shippinCost = 0;
//     };

// };
// console.log(shippinCost);


// if(isUserReady){
//     alert("User is ready!");
//     //local or block scope
// };

// if(isUserReady === false){
//     alert("User is not Ready!");
// };\

//if...else statement
/*
if(condition){
     run this code if codition === true
}else { default
    run this if condition === false
    
    }


*/


// let isUserReady = confirm("Are you ready?");

// if (isUserReady){
//     alert("User is Ready!")
// }else {
//     alert("User is not Ready...")
// };


//if...else if...statement --> we check multiple conditions
/*
if(condition1){

}else if (condition2){


}else if (condition3){


}else{
    
    
}


*/


// let number = prompt("Enter a number", 0);
// if(number < 10){
//     alert("<10");
// }else if (number < 30){
//     alert("<30");
// }else if (number < 60){
//     alert("<60")
// }else{
//     alert("Number is greater than 60")
// }



//switch statement --> evals one conditional expression
//it tries to match its value to one of the given cases

/*
syntax:
switch (expression){
    case first_match: ---> first_match === expression
        //code to be executed
        break;
    case second_match:
        //code to be executed
        break;
    default:
        //code to be ran if none of the cases match



}

*/

// let door = prompt("Choose a door: 1,2,or 3");
// let win = false;

// switch(door){
//     case "1":
//         alert("Door 1 is empty");
//         break;//without break statements we get fall throughs
//     case "2":
//         alert("Door 2 is the main prize");
//         win = true;
//         break;
//     case "3":
//         alert("Door three is empty");
//         break;
//     default:
//         alert("No door number " + String(door))
// };

// if(win){
//     alert("Winner Winner, chicken dinner")
// };


// let day = "Monday";


// switch(day){
//     case "Saturday":
//     case "Sunday":
//         console.log("Its the weekend!");
//         break;



// }
// let num1;
// let operator;
// let num2;
// let total;

// switch(operator){
//     case "+":
//         total = num1 + num2;
//         break;
//     case "-":
//         total = num1 - num2;


//     default:
//         alert("Please enter a vaild operator (+, -, /,*, **)")




// };



// let contacts = [{
//     name: "Maxwell Wright",
//     phone: "(0191) 719 6495",
//     email: "Curabitur.egestas.nunc@nonummyac.co.uk"
// }, 
// {
//     name: "Raja Villarreal",
//     phone: "0866 398 2895",
//     email: "posuere.vulputate@sed.com"
// }, 
// {
//     name: "Helen Richards",
//     phone: "0800 1111",
//     email: "libero@convallis.edu"
// }
// ];

//three options
//1st showing the first contact on this list
//2nd Showing the last contact on this list
//3rd and final option adding a new contact** .push()---> which adds and element to the back of an array MDN W3


//Loops
/*
second form of flow control statement
    -Loops are repeated a given number times
    -loops continue until some condition is met

while loop
    allows us to execute a selected piece of code multiple times
    syntax:
        while(condition){
        
            block of code
        };

*/

// let n = 0;
// let userAccess = true;
// while(userAccess){//the condition in a while is always checked first
//     console.log(n);
    
//     userAccess = false;
//     if(health === 0){
//         break;
//     }
// };

// let response = "yes"
// let userMoney = 0;
// // while(isOver != true){
// //     let continueLoop = confirm(`[${counter}] Continue the loop?`);
// //     isOver = continueLoop === true ? false : true;
// //     counter += 1;
// // };[][]
// //while they want more money
// while(response === "yes"){
// //give them more money
//     userMoney += 10;
//     //show them how much they have earned
//     console.log(`You recieved $10!!! Now you have ${userMoney}`)
//     //ask them if they want more money
//     response = prompt("Do you want even more money? (yes or no)", "yes or no")
// };

// //show them their total
// alert(`You ended up with ${userMoney}`)



// let number = 1;

// while(number < 10){
//     console.log(number);
//     number++;
// };


//do...while loop
// a do..while loop is executed at least once
// and the condition is checked after the code is ran
//syntax
// do{
//     //block of code
// }while(/*condition*/);



// let isOver;
// let counter = 1;

// do{
//     isOver = !confirm(`[${counter++}] Continue the loop?`);
// }while(!isOver);


//for loop
/*
in order 3 parts to a for loop(optional)
-initialization statement ---> this is executed only once ---> where we put our tracker variable
-condition statement ---> is an expression to be evauluated as  boolean--> it is evaluated before each loop iteration
-increment statement ---> is always executed after the code block has been ran
    syntax:
        for([1*]initialization;[2]condition;[4]increment){
        
           [3] block of code to run
        };


*/
// for(let i = 0; i < 10;i+=2){

//     //code block
//     console.log(i);
// };

//being pointers on an array
// let values = [10,30,50,100];

// let sum = 0;

// for(let i = 0; i < 4; i++){
    
//     sum += values[i];
//     //values[0] ---> 10
//     //values[1] ---> 30
//     //values[2] ---> 50
//     //values[3] ---> 100
// };
// console.log(sum);

//.length ---> tells us the number of elements in an array and in a string

// console.log(values.length);

// for(let i = 0; i < values.length; i++){
//     sum += values[1]
// };

// for(let i = values.length - 1; i >= 0; i-- ){
//     console.log(values[i])
    //values[3] ---> 100
    //values[2] ---> 50
    //values[1] ---> 30
    //values[0] ---> 10
// };


//for...of ---> loops through arrays once, from left to right
/*
syntax:
    for( let pointer of array){
        block of code 
    };


*/

// let values = [10,30,50,100];


// let sum = 0;

// for(let value of values){

//     sum += value

// };
// console.log(sum);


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



//for....in loop --> enables us to walk through object fields ---> loops through the keys!!!

// let user = {
//     name: "Calvin",
//     surname: "Hart",
//     age: 50,
//     email: "calvinHart@gmail.com"
// };
// console.log(user.name)

// for(let key in user){

//     // console.log(key);
//     // console.log(user.name)
//     // console.log(user[name])//you do not use "" in the bracket notation
//     // console.log(`${key} -> ${user[key]}`);

//     //key === name---> key === surname
//     console.log(user[key])// user[name] ---> user[surname]
// };



//break / continue;

// let i = 0;

// while (true){
    
//     if(i === 3){
//         i++
//         continue;
//         i++
//     }
//     if(i >= 5){
//         break;
//     };
//     console.log(i);
//     i++
    
// };

// for(let i =0; i < 10; i++){
    
//     if(i === 3){
//         continue;
        
//     }
//     console.log(i);
// };


/*
Object.keys() ---> loops through keys --> return an array
Object.values() ---> loops through the values --> returns an array
Object.entries() ---> loops through the key-value pairs --> array of arrays
Object.freeze() ---> makes an object immutable ---> allows nested information
Object.assign() ---> copy properties from one or more source objects to a target object (cloning/merging)
Object.seal() ---> prevents adding or deleting properties, but you can still modify existing values
*/

// let person = Object.seal({

//     name: "Martin",
//     age: 33,
//     city: "Tijuana"
// });

// person.gender = "male";
// person.age = 34;

// delete person.city
// console.log(person)
// Object.freeze(person);

// person.name = "Bob"

// console.log(person);


// const obj1 = {a:1};
// const obj2 = {b: 2, c: 3};
// const combined = Object.assign({}, obj1,obj2);
// Object.assign(obj1,obj2)
// console.log(obj1);



//functions ---> a separated piece of code, that has closed logic, and intended to perform a certain task and needs to be called on
/*
function statement ---> starts with the function keyword
    syntax: function functionName(){
        code to be executed
    
    };
** function statements are hoisted

*/

// add();

// function add(){

//     console.log(1 + 1)


// };

//call the function

// let temperatures;
// let sum;
// let meanTemp;
// temperatures = [12, 12, 11, 11, 10, 9, 9, 10, 12, 13, 15, 18, 21, 24, 24, 23, 25, 25, 23, 21, 20, 19, 17, 16];
// sum = 0;
// for (let i = 0; i < temperatures.length; i++) {
//      sum += temperatures[i];
// }
// meanTemp = sum / temperatures.length;
// temperatures = [17, 16, 14, 12, 10, 10, 10, 11, 13, 14, 15, 17, 22, 27, 29, 29, 27, 26, 24, 21, 19, 18, 17, 16];

// sum = 0;
// for(let i = 0; i < temperatures.length; i++){

//     sum += temperatures[i];
// };

// meanTemp = sum / temperatures.length;

// console.log(meanTemp)
[]
// let temperatures;
// let sum;
// let meanTemp;

// function getMeanTemp(){
//     sum = 0;
//     for(let i = 0; i < temperatures.length; i++){
//         sum += temperatures[i];

//     }
//     meanTemp = sum / temperatures.length;

// };

// temperatures = [12, 12, 11, 11, 10, 9, 9, 10, 12, 13, 15, 18, 21, 24, 24, 23, 25, 25, 23, 21, 20, 19, 17, 16];
// getMeanTemp()
// console.log(meanTemp)




// getMeanTemp()
// console.log(meanTemp)






function getMeanTemp(temperatures){
    let sum = 0;
    for(let i = 0; i < temperatures.length; i++){
        sum += temperatures[i];

    }
    return sum / temperatures.length;

};




let temperatures1 = [17, 16, 14, 12, 10, 10, 10, 11, 13, 14, 15, 17, 22, 27, 29, 29, 27, 26, 24, 21, 19, 18, 17, 16];
let avgTemp1 = getMeanTemp(temperatures1);
console.log(avgTemp1);

let temperatures2 = [12, 12, 11, 11, 10, 9, 9, 10, 12, 13, 15, 18, 21, 24, 24, 23, 25, 25, 23, 21, 20, 19, 17, 16];
let avgTemp2 = getMeanTemp(temperatures2);
console.log(avgTemp2);

// let yearlyTemp = [];
// yearlyTemp.push(avgTemp1,avgTemp2);

// console.log(yearlyTemp);

// let yearlyMean = getMeanTemp()


//return statement
//stops the function at the its called
// function showMsg(){
//     console.log("message1");
//     return;
//     console.log("Message2")
// };
// showMsg();
// stops the function at the line its called and returns what on that line
// function getTrue(){

//     return true;
// };

// let test = getTrue();//whatever getTrue returns is saved in the test variable
// console.log(test);


//parameters ---> they are optional
//local variables that only belong to that function
//appear in the functions declaration (parameter)
//placeholders

function add(bibibumbum,second){

    return bibibumbum + second//5 + 7

};

//give our function arguments
let result = add(5,7);
console.log(result);

temperatures = [17, 16, 14, 12, 10, 10, 10, 11, 13, 14, 15, 17, 22, 27, 29, 29, 27, 26, 24, 21, 19, 18, 17, 16];
console.log(temperatures[0]);



let temp = getElement(temperatures, 4)



let names = ["Alice", "Bob", "Eve", "John"];

function getElement(array,indexNumber){

    return array[indexNumber]
};


let firstName = getElement(names,0);
console.log(firstName);


