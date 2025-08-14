//using methods to manipulare array homework

 let fruits = []; 

fruits.push("apple", "banana", "pear", "strawberry");
console.log(fruits);


let fruitsString = fruits.join(", ");
console.log(fruitsString);

let someFruits = fruits.slice(1, 4);
console.log(someFruits);

someFruits.splice(1, 1);
console.log(someFruits);

let moreFruits = ["papaya", "guava", "jackfruit"];

fruits = fruits.concat(moreFruits);
console.log(fruits);

let papayaIndex = fruits.indexOf("papaya");
console.log(papayaIndex);   


//loops basic

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

let j = 2;
while (j <= 10) {
    console.log(j);
    j += 2;
}

do {
    console.log(j);
    j++;
}while (j <= 5);

//loops: iterations and console log

for (let i = 1; i <= 10; i++) {
    if (i === 5) continue;
    console.log(i);
}

let k = 2;
while (k <= 10) {
    if (k === 8) break;
    if (k % 2 === 0) {
        console.log(k);
    }
    k++;
}

let fruits = ["apple", "", "banana", "cherry", "" , "orange"];
for (let fruit of fruits) {
    if (fruit === "") continue;
    console.log(fruit);
}