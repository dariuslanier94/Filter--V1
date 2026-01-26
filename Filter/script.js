const data = [
  {
    id: 1,
    name: "Invicta Men's Pro Diver",
    img: "https://m.media-amazon.com/images/I/71e04Q53xlL._AC_UY879_.jpg",
    price: 74,
    cat: "Dress",
  },
  {
    id: 11,
    name: "Invicta Men's Pro Diver 2",
    img: "https://m.media-amazon.com/images/I/71e04Q53xlL._AC_UY879_.jpg",
    price: 74,
    cat: "Dress",
  },
  {
    id: 2,
    name: "Timex Men's Expedition Scout ",
    img: "https://m.media-amazon.com/images/I/91WvnZ1g40L._AC_UY879_.jpg",
    price: 40,
    cat: "Sport",
  },
  {
    id: 3,
    name: "Breitling Superocean Heritage",
    img: "https://m.media-amazon.com/images/I/61hGDiWBU8L._AC_UY879_.jpg",
    price: 200,
    cat: "Luxury",
  },
  {
    id: 4,
    name: "Casio Classic Resin Strap ",
    img: "https://m.media-amazon.com/images/I/51Nk5SEBARL._AC_UY879_.jpg",
    price: 16,
    cat: "Sport",
  },
  {
    id: 5,
    name: "Garmin Venu Smartwatch ",
    img: "https://m.media-amazon.com/images/I/51kyjYuOZhL._AC_SL1000_.jpg",
    price: 74,
    cat: "Casual",
  },
];
 

// Select key DOM nodes from filter.html

// we want to select a place where the product cards will be inserted
// lay out some css that we created with each card CSS tie-in

const productsContainer = document.querySelector(".products");

//select: <input type="text" class="search" -seacrh box
//css tie in

const searchInput = document.querySelector(".search"); // Select the search input field from the DOM

// Select: <div class="cats">
const categoriesContainer = document.querySelector(".cats"); // Select the categories container from the DOM

//select: <input type="range" class="priceRange" - price range slider control
const priceRange = document.querySelector(".priceRange"); // Select the price range input field from the DOM

//select: <div class ="span priceValue"></div> - price value display
const priceValue = document.querySelector(".priceValue"); // Select the price value display element from the DOM




// Render or create product cards into .products
// Purpose: turn an array of product objects into HTML card and inject into <div class="products">

// Replace the inner content of <div class="products"> with .products cards

const displayProducts = (filteredproducts) => {    // Function to display products in the products container
    productsContainer.innerHTML = filteredproducts.map((product) => // Template literal to create HTML structure for each product card
        `<div class="product">
            <img src="${product.img}" alt="${product.name}"> 
            <span class="name">${product.name}</span> // 
           <span class="price">$${product.price}</span> //
        </div>`



    ).join(""); // Join the array of product cards into a single string and set it as the innerHTML of productsContainer
};

displayProducts(data); // Initial call to display all products


//Filter as the user types in .search
//source: <input class ="search"> trigger on every keyup.
//effect: re-render .products with only items or cards whose name includes the typed text

searchInput.addEventListener("keyup", (e) => {
    const value = e.target.value.toLowerCase(); // Get the value from the search input and convert it to lowercase
    if (value) { // If there is a value in the search input
        displayProducts(data.filter((item) => item.name.toLowerCase().indexOf(value))) // Filter the data array to include only products whose name includes the search value 
    } else {
        displayProducts(data); // If the search box is empty, display all products
    }

});


// Purpose: Dynamically list unique categories from the data array and also add "All" option

const setCategories = () => {
    const allCats = data.map((item) => item.cat); // Extract categories from the data array
    // build a unique set with "All" at the front for reset behavior
    const categories = [
        "All", 
        ...allCats.filter((item, i) => allCats.indexOf(item) === i)
    ]; // Create a unique set of categories and add "All" at the beginning

// Render the category spans into the container
// affect: populate the <div class="cats"> with clickable spans

    categoriesContainer.innerHTML = categories.map((cat) => 
        `<span class="cat">${cat}</span>`)
    .join(""); // Create spans for each category and set it as the innerHTML of categoriesContainer

    // Delegated click handler on the container
    // effect: clicking a .cat span filters the product list: "ALL" will reset it
    categoriesContainer.addEventListener("click", (e) => {
        if(!e.target.classList.contains("cat")) return; // If the clicked element is not a category span, do nothing

        const selectedCat = e.target.textContent; // Get the text content of the clicked category span
    
        if(selectedCat === "All") {
            displayProducts(data); // If "All" is clicked, display all products
        } else {
            displayProducts(data.filter((item) => item.cat === selectedCat)); // Filter products by the selected category and display them
        }
    })

}


// PriceSlider: limit by max price in .priceRange
//Purpose: initialize slider min/max from data, show current value in .priceValue, and re-render when the slide moves

const setPrices = () => {
   //collect prices to compute min/max for the slider limts
   const priceList = data.map((item) => item.price); // Extract prices from the data array
   const minPrice = Math.min(...priceList); // Find the minimum price
    const maxPrice = Math.max(...priceList); // Find the maximum price

// configure slider elements
// input min/max <input type="range" class="priceRange>
priceRange.min = minPrice; // Set the minimum value of the price range input
    priceRange.max = maxPrice; // Set the maximum value of the price range input
    priceRange.value = maxPrice; // Set the initial value of the price range input to the maximum price
   
// show the defualt max value right away, so the user knows how expensive they can go
    priceValue.textContent = "$" + maxPrice; // Set the initial text content of the price value display to the maximum price

//When the slider moves: effect: updating the label and show only the products with price <= the slider value
    priceRange.addEventListener("input", (e) => {
       const current = Number(e.target.value); // Get the current value of the price range input
        priceValue.textContent = "$" + current; // Update the price value display with the current value while using the slider

        //re-render the product cards as they change the value
        displayProducts(data.filter((item) => item.price <= current)); // Filter the data array to include only products with a price less than or equal to the current value
    });

};

setPrices(); // Call the function to set up the price range slider and display the initial products

setCategories(); // Call the function to set categories and populate the categories container