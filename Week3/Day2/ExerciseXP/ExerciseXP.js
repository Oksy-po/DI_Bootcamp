// Exercise 1 : Find the numbers divisible by 23
// Instructions
// Create a function call displayNumbersDivisible() that takes no parameter.
// In the function, loop through numbers 0 to 500.
// Console.log all the numbers divisible by 23.
// At the end, console.log the sum of all numbers that are divisible by 23.

const { use } = require("react");



// function displayNumbersDivisible(){
//     let sum=0;
    
//     let numbers=[];

//     for (let i =0 ;i <= 500; i ++){
        
//         if (i % 23 === 0){
//             numbers.push(i)
//             sum += i;
//         }
    
//     };
//     let numbersString=numbers.join(" ");
//     console.log("Outcome: " + numbersString);
//     console.log("Sum: " + sum);
// };
// displayNumbersDivisible();


// Bonus: Add a parameter divisor to the function.

// displayNumbersDivisible(divisor)

// Example:
// displayNumbersDivisible(3) : Console.log all the numbers divisible by 3, 
// and their sum
// displayNumbersDivisible(45) : Console.log all the numbers divisible by 45, 
// and their sum


function displayNumbersDivisible(divisor){
    
    let sum=0;
    let numbers=[];

    for (let i =0 ;i <= 500; i ++){
        
        if (i % divisor === 0 && i !== 0){
            numbers.push(i)
            sum += i;
        }
    
    };
    let numbersString=numbers.join(",");
    console.log("Outcome: " + numbersString);
    console.log("Sum: " + sum);
}

displayNumbersDivisible(3)
displayNumbersDivisible(45)


// Exercise 2 : Shopping List

// Instructions

const stock = { 
    "banana": 6, 
    "apple": 0,
    "pear": 12,
    "orange": 32,
    "blueberry":1
}  ;

const prices = {    
    "banana": 4, 
    "apple": 2, 
    "pear": 1,
    "orange": 1.5,
    "blueberry":10
} ;
// Add the stock and prices objects to your js file.

// Create an array called shoppingList with the following items: “banana”, “orange”, and “apple”. It means that you have 1 banana, 1 orange and 1 apple in your cart.
// Bonus: If the item is in stock, decrease the item’s stock by 1

const shoppingList=["banana", "orange", "apple"];
// Create a function called myBill() that takes no parameters.
// The function should return the total price of your shoppingList. In order to do this you must follow these rules:
// The item must be in stock. (Hint : check out if .. in)
// If the item is in stock find out the price in the prices object.


function myBill(){
    let sumOfFruits=0;
    for(let fruit of shoppingList){
        
        if (fruit in stock && stock[fruit] > 0){
            sumOfFruits = sumOfFruits + prices[fruit];
            stock[fruit]-= 1;   
        }  
    }
    console.log(sumOfFruits);
    console.log(stock)
}

// Call the myBill() function.

myBill();


// Exercise 3 : What’s in my wallet ?

// Instructions

// Note: Read the illustration (point 4), while reading the instructions

// Create a function named changeEnough(itemPrice, amountOfChange) that receives two arguments :
// an item price
// and an array representing the amount of change in your pocket.
// In the function, determine whether or not you can afford the item.
// If the sum of the change is bigger or equal than the item’s price (ie. it means that you can afford the item), the function should return true
// If the sum of the change is smaller than the item’s price (ie. it means that you cannot afford the item) the function should return false

// Change will always be represented in the following order: quarters, dimes, nickels, pennies.
// A quarters is 0.25
// A dimes is 0.10
// A nickel is 0.05
// A penny is 0.01


// 4. To illustrate:

// After you created the function, invoke it like this:

// changeEnough(4.25, [25, 20, 5, 0])
// The value 4.25 represents the item’s price
// The array [25, 20, 5, 0] represents 25 quarters, 20 dimes, 5 nickels and 0 pennies.
// The function should return true, since having 25 quarters, 20 dimes, 5 nickels and 0 pennies gives you 6.25 + 2 + .25 + 0 = 8.50 which is bigger than 4.25 (the total amount due)

function changeEnough(itemPrice , amountOfChange){
    
    let coinValues = [0.25, 0.10, 0.05, 0.01];
    let updatedChange=[]
    let sumOfChange=0
    

    for (let i = 0; i < amountOfChange.length; i++) {
        let updatedValue=amountOfChange[i] * coinValues[i];
        updatedChange.push(updatedValue)
        sumOfChange +=updatedValue
        
    }
    console.log(sumOfChange)
    if(sumOfChange >= itemPrice){
        return true 
    }else{
        return false
    }
    
}

console.log(changeEnough(4.25, [25, 20, 5, 0]))


// Exercise 4 : Vacations Costs

// Instructions

// Let’s create functions that calculate your vacation’s costs:

// Define a function called hotelCost().
// It should ask the user for the number of nights they would like to stay in the hotel.
// If the user doesn’t answer or if the answer is not a number, ask again.
// The hotel costs $140 per night. The function should return the total price of the hotel.

// Define a function called planeRideCost().
// It should ask the user for their destination.
// If the user doesn’t answer or if the answer is not a string, ask again.
// The function should return a different price depending on the location.
// “London”: 183$
// “Paris” : 220$
// All other destination : 300$

// Define a function called rentalCarCost().
// It should ask the user for the number of days they would like to rent the car.
// If the user doesn’t answer or if the answer is not a number, ask again.
// Calculate the cost to rent the car. The car costs $40 everyday.
// If the user rents a car for more than 10 days, they get a 5% discount.
// The function should return the total price of the car rental.

// Define a function called totalVacationCost() that returns the total cost of the user’s vacation by calling the 3 functions that you created above.
// Example : The car cost: $x, the hotel cost: $y, the plane tickets cost: $z.
// Hint: You have to call the functions hotelCost(), planeRideCost() and rentalCarCost() inside the function totalVacationCost().

// Call the function totalVacationCost()

// Bonus: Instead of using a prompt inside the 3 first functions, only use a prompt inside the totalVacationCost() function. You need to change the 3 first functions, accordingly.


function hotelCost(nights) {
    let pricePerNight = 140;
    return pricePerNight * nights;
}

function planeRideCost(destination) {
    let prices = {
        London: 183,
        Paris: 220,
        allOtherDestination: 300
    };

    if (destination === "London") {
        return prices["London"];
    } else if (destination === "Paris") {
        return prices["Paris"];
    } else {
        return prices["allOtherDestination"];
    }
}

function rentalCarCost(days) {
    let pricePerDay = 40;
    let price = pricePerDay * days;

    if (days > 10) {
        price = price * 0.95;
    }
    return price;
}

function totalVacationCost() {
    // 1. Ask for the nights, and ask again while the answer is bad
    let nights = Number(prompt("How many nights would you like to stay?"));
    while (isNaN(nights) || nights <= 0) {
        nights = Number(prompt("How many nights would you like to stay?"));
    }

    // 2. Ask for the destination, and ask again while the answer is bad
    let destination = prompt("What is your destination?");
    while (destination === "" || destination === null || !isNaN(destination)) {
        destination = prompt("What is your destination?");
    }

    // 3. Ask for the car days, and ask again while the answer is bad
    let days = Number(prompt("How many days would you like to rent the car?"));
    while (isNaN(days) || days <= 0) {
        days = Number(prompt("How many days would you like to rent the car?"));
    }

    // 4. Pass the good answers into the calculators, ONCE each
    let hotelPrice = hotelCost(nights);
    let planePrice = planeRideCost(destination);
    let carPrice = rentalCarCost(days);

    // 5. Show the details, then return the total
    let totalCost = carPrice + hotelPrice + planePrice;
    console.log("The car cost: $" + carPrice + ", the hotel cost: $" + hotelPrice + ", the plane tickets cost: $" + planePrice + ".");
    return totalCost;
}

console.log(totalVacationCost());


// Exercise 5 : Users

// Instructions

// Create a new structured HTML file and a new Javascript file

// <div id="container">Users:</div>
// <ul class="list">
//     <li>John</li>
//     <li>Pete</li>
// </ul>
// <ul class="list">
//     <li>David</li>
//     <li>Sarah</li>
//     <li>Dan</li>
// </ul>


// Add the code above, to your HTML file

// Using Javascript:
// Retrieve the div and console.log it
// Change the name “Pete” to “Richard”.
// Delete the second <li> of the second <ul>.
// Change the name of the first <li> of each <ul> to your name. (Hint : use a loop)

// Task 1: Retrieve the div and console.log it
let div = document.getElementById("container");
console.log(div);

// Task 2: Change "Pete" to "Richard"
let firstUl = document.getElementsByClassName("list")[0];
let pete = firstUl.getElementsByTagName("li")[1];
pete.textContent = "Richard";

// Task 3: Delete the second <li> of the second <ul>
let secondUl = document.getElementsByClassName("list")[1];
let sarah = secondUl.getElementsByTagName("li")[1];
sarah.remove();

// Task 4: Change the first <li> of each <ul> to your name
let lists = document.getElementsByClassName("list");

for (let ul of lists) {
    let firstLi = ul.getElementsByTagName("li")[0];
    firstLi.textContent = "Oksana";
}

// Using Javascript:
// Add a class called student_list to both of the <ul>'s.

for (let ul of lists) {
    
    ul.classList.add("student_list")
}

// Add the classes university and attendance to the first <ul>.

firstUl.classList.add("university", "attendance")

// Using Javascript:
// Add a “light blue” background color and some padding to the <div>.

div.style.backgroundColor = "lightblue";
div.style.padding = "10px";

// Do not display the <li> that contains the text node “Dan”. (the last <li> of the first <ul>)

for (let ul of lists) {                          
    let lisInThisUl = ul.getElementsByTagName("li");     

    for (let li of lisInThisUl) {                

        if (li.textContent === "Dan") {          
            li.style.display = "none";        
        }
    }
}

// Add a border to the <li> that contains the text node “Richard”. (the second <li> of the <ul>)

for (let ul of lists) {                          
    let lisInThisUl = ul.getElementsByTagName("li");     

    for (let li of lisInThisUl) {                

        if (li.textContent === "Richard") {          
            li.style.border = "2px solid red";        
        }
    }
}

// Change the font size of the whole body.

let body = document.getElementsByTagName("body")[0]
body.style.fontSize = "20px"
// Bonus: If the background color of the div is “light blue”, alert “Hello x and y” (x and y are the users in the div).

if (div.style.backgroundColor === "lightblue"){
    let x =firstUl.getElementsByTagName("li")[0]
    let y =firstUl.getElementsByTagName("li")[1]
    alert("Hello " + x.textContent + " and " + y.textContent)
}


// Exercise 6 : Change the navbar
// Add the code above, to your HTML file

// Using Javascript, in the <div>, change the value of the id attribute from navBar to socialNetworkNavigation, using the setAttribute method.

let attribute = document.getElementById("navBar")
attribute.setAttribute("id", "socialNetworkNavigation")

// We are going to add a new <li> to the <ul>.
// First, create a new <li> tag (use the createElement method).
let ul = attribute.getElementsByTagName("ul")[0]
let li = document.createElement("li")
// Create a new text node with “Logout” as its specified text.
// Append the text node to the newly created list node (<li>).
// Finally, append this updated list node to the unordered list (<ul>), using the appendChild method.
let text = document.createTextNode("Logout");
li.appendChild(text)
ul.appendChild(li)
// Use the firstElementChild and the lastElementChild properties to retrieve the first and last <li> elements from their parent element (<ul>). Display the text of each link. (Hint: use the textContent property).
let firstLi = ul.firstElementChild
let secondLi = ul.lastElementChild

console.log(firstLi)
console.log(secondLi)


// Exercise 7 : My Book List

// Instructions

// The point of this challenge is to display a list of two books on your browser.

// In the body of the HTML page, create an empty section:
// <section class="listBooks"></section>

// In the js file, create an array called allBooks. This is an array of objects. Each object is a book that has 4 keys (ie. 4 properties) :
// title,
// author,
// image : a url,
// alreadyRead : which is a boolean (true or false).
// Initiate the array with 2 books of your choice (ie. Add manually 2 books objects in the array)
let allBooks=[
    {title:"Alice's Adventures in Wonderland", author: "Lewis Carroll",image:"https://picsum.photos/200/300", alreadyRead:true},
    {title:"The Little Prince", author: "Antoine de Saint-Exupéry",image:"https://picsum.photos/200/300", alreadyRead:false}
]

// Requirements : All the instructions below need to be coded in the js file:
// Using the DOM, render each book inside a div (the div must be added to the <section> created in part 1).
let section = document.getElementsByClassName("listBooks")[0]
let div =document.createElement("div")
section.appendChild(div)

for (let book of allBooks) {
    let div = document.createElement("div")
    div.textContent=book.title + " written by " + book.author
    section.appendChild(div)
    let img = document.createElement("img")
    img.setAttribute("src",book.image)
    div.appendChild(img)
    img.style.width="100px"
    if (book.alreadyRead){
        div.style.color = "red"
    }
}
// For each book :
// You have to display the book’s title and the book’s author.
// Example: HarryPotter written by JKRolling.
// The width of the image has to be set to 100px.
// If the book is already read. Set the color of the book’s details to red.