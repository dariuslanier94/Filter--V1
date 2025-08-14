// //Errors and exceptions
//  let multiply = (a b) => a + b;
//  let result = multiply(10,20);
//  console.log(result);

//  // error without excpetions
//  console.log(100 / 0);
//  console.log(100 * "abc");

// Basic types of errors
    //syntaxError:--> code is ill-formed, typos, or unmatching paarentheses or brackets
    //  let multiply = (a b) => a + b; // SyntaxError: Unexpected

//referenceError:--> function or variable is not defined / does not exist
    //  console.log(x); // ReferenceError: x is not defined

// typeError:--> variable is not of the expected type
    //  let x = 10;
    // console.log(x.toUpperCase()); // TypeError: x.toUpperCase is not a function

// RangeError:--> value is not in the expected range
    //  let arr = [1, 2, 3];
    //  console.log(arr[5]); // RangeError: Index out of range

//try...catch statement
     try { // code that might throw an error
         let result = multiply(10, 20);
         console.log(result);
     } catch (error) { // soemtimes its err or just e
        //code to run incase of an error, which throws an exception
        console.error("An error occurred:", error.message);
     } finally { // this block will always execute
         // code that will always run, regardless of an error
         console.log("This will always execute.");
     }

// throw statement and custom errors
// a way to generate your own exceptions
console.log("Start");
throw 100;
console.log("End"); // This line will not execute due to the throw statement

console.log("Start");
try {
    throw 100; // Throwing a custom error
} catch (error) {
    console.error("An error occurred:", error);
}; // console.log("End"); // This line will not execute due to the throw statement

// DOM Document object model
// The DOM is a representation of the HTML document as a tree structure

/* 
 domcument
    - documentElement
        - head
        - title
        - meta
        - link
        - body
        - header
        - main
            - section
            - article
                - h1
                - p
            - article
                - h1
                - p
            - aside
        - footer    

    each HTML tag is a node in the DOM tree
    javaScript interacts with these nodes
        select elements
        change text, styles, and attributes
        add or remove elements
        respond to user interactions (clincking, hoovering, input, key clicks)

        methods:
        - getElementById- selects an element by its ID
        - getElementsByClassName- selects elements by their class name--- document.getElementsByClassName("className");
        -querySelector- selects the first element that matches a CSS selector--- document.querySelector("#idName");
        -querySelectorAll- selects all elements that match a CSS selector--- document.querySelectorAll(".className");
        -addEventListener- adds an event listener to an element---- element.addEventListener("click", function() { ... });

        <button id="myButton">Click me</button>
        <p id="myParagraph">Hello, World!</p>

        <script>
        document.getElementById("ClickMe").addEventListener("click", function() {
            document.getElementById("message").innerText = "Button clicked!";
})
        </script>


        
*/
