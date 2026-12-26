// =====================================================
// Exercise 1 : Scope — predictions and explanations
// =====================================================
//
// Important note before we start:
// If you paste ALL of this code into one file and run it at once, it will NOT work.
// You get: SyntaxError: Identifier 'a' has already been declared
// Why? Parts #2, #4 and #5 all do `let a = ...` at the top level (the same scope).
// You can only declare a variable with `let` or `const` ONCE in the same scope.
// So run each part separately: refresh the browser page between parts,
// or open a fresh console for each one.


// -----------------------------------------------------
// #1
// -----------------------------------------------------
// function funcOne() {
//     let a = 5;
//     if (a > 1) {
//         a = 3;
//     }
//     alert(`inside the funcOne function ${a}`);
// }

// #1.1 - funcOne()
// Prediction: alert shows "inside the funcOne function 3"
// Why:
//   - `a` starts as 5.
//   - 5 > 1 is true, so we go inside the if.
//   - Inside the if, `a = 3` has no `let`, so it does NOT create a new variable.
//     It changes the SAME `a` from the line above. Now a is 3.
//   - The alert runs after the if, and a is 3.

// #1.2 - What if we use `const a = 5;` instead of `let`?
// Prediction: ERROR -> TypeError: Assignment to constant variable.
// Why:
//   - `const` means "this value can never be changed".
//   - The line `a = 3` tries to change it, so JavaScript stops with an error.
//   - The alert never runs.


// -----------------------------------------------------
// #2
// -----------------------------------------------------
// let a = 0;
// function funcTwo() {
//     a = 5;
// }

// function funcThree() {
//     alert(`inside the funcThree function ${a}`);
// }

// #2.1 - funcThree(); funcTwo(); funcThree();
// Prediction:
//   1st funcThree() -> "inside the funcThree function 0"
//   funcTwo()       -> nothing shown, but a becomes 5
//   2nd funcThree() -> "inside the funcThree function 5"
// Why:
//   - `a` is declared OUTSIDE all functions, so it is a "global" variable:
//     every function can see it and use it.
//   - funcTwo has no `let` before `a = 5`, so it changes the global `a`.
//   - funcThree has no `a` of its own, so it looks outside and finds the global `a`.

// #2.2 - What if we use `const a = 0;` instead of `let`?
// Prediction:
//   1st funcThree() -> "inside the funcThree function 0" (reading a const is fine)
//   funcTwo()       -> ERROR: TypeError: Assignment to constant variable.
//   If you typed all 3 lines together, the error stops everything, so
//   the 2nd funcThree() never runs.
//   If you run the 3rd line on its own afterwards, it shows 0 again, because a never changed.


// -----------------------------------------------------
// #3  (run this one in a FRESH page, see the note at the end)
// -----------------------------------------------------
// function funcFour() {
//     window.a = "hello";
// }

// function funcFive() {
//     alert(`inside the funcFive function ${a}`);
// }

// #3.1 - funcFour(); funcFive();
// Prediction: "inside the funcFive function hello"
// Why:
//   - In the browser, `window` is a big built-in object that holds global things.
//   - `window.a = "hello"` creates a global variable called `a` with the value "hello".
//   - funcFive has no `a` of its own, so it looks outside, finds the global `a`,
//     and shows "hello".
//
// Note: if the same page already has `let a = 0` from part #2, the result is
// "inside the funcFive function 0" instead!
// A global `let a` is NOT stored on `window`. When JavaScript looks for `a`,
// it finds the `let a` first, so window.a is ignored.
// (alert and window only exist in the browser, not in Node.js.)


// -----------------------------------------------------
// #4
// -----------------------------------------------------
// let a = 1;
// function funcSix() {
//     let a = "test";
//     alert(`inside the funcSix function ${a}`);
// }

// #4.1 - funcSix()
// Prediction: "inside the funcSix function test"
// Why:
//   - `let a = "test"` inside the function creates a NEW, separate `a`
//     that only exists inside funcSix.
//   - When JavaScript looks for `a`, it checks the closest place first
//     (inside the function), finds "test", and stops looking.
//   - The global a (1) is untouched. It is "shadowed" (hidden) inside the function.

// #4.2 - What if we use `const` instead of `let` (for one or both)?
// Prediction: exactly the same -> "inside the funcSix function test"
// Why: nobody tries to CHANGE a value. Each `a` is created once and only read.
//      The two `a`s live in different scopes, so declaring both is allowed.


// -----------------------------------------------------
// #5
// -----------------------------------------------------
// let a = 2;
// if (true) {
//     let a = 5;
//     alert(`in the if block ${a}`);
// }
// alert(`outside of the if block ${a}`);

// #5.1 - run the code
// Prediction:
//   1st alert -> "in the if block 5"
//   2nd alert -> "outside of the if block 2"
// Why:
//   - `let` is "block scoped": a variable made with `let` inside { } only lives
//     inside those { }.
//   - Inside the if, `let a = 5` is a NEW `a`, so the first alert shows 5.
//   - When the block ends at }, that inner `a` disappears.
//   - Outside, only the first `a` (2) exists, so the second alert shows 2.

// #5.2 - What if we use `const` instead of `let`?
// Prediction: the same -> "in the if block 5", then "outside of the if block 2"
// Why: `const` is block scoped too, just like `let`. And no value is ever changed.
//
// (Bonus: with `var` instead of `let`, the result would be 5 and 5,
//  because `var` ignores if-blocks. That's one reason modern code avoids `var`.)

// Exercise 2 : Ternary operator

// Instructions

// Using the code below:

function winBattle(){
    return true;
}
// Transform the winBattle() function to an arrow function.
// Create a variable called experiencePoints.
// Assign to this variable, a ternary operator. If winBattle() is true, the experiencePoints variable should be equal to 10, else the variable should be equal to 1.
// Console.log the experiencePoints variable.

const winBattle1 = () => true;

let experiencePoints = winBattle1() ? 10 : 1;
console.log(experiencePoints);

// Exercise 3 : Is it a string ?

// Instructions

// Write a JavaScript arrow function that checks whether the value of the argument passed, is a string or not. The function should return true or false
// Check out the example below to see the expected output
// Example:
// console.log(isString('hello')); 
// //true
// console.log(isString([1, 2, 4, 0]));
// //false

const isString = (value) => typeof value === "string";

console.log(isString('hello'));
console.log(isString([1, 2, 4, 0]));


// Exercise 4 : Find the sum

// Instructions

// Create a one line function (ie. an arrow function) that receives two numbers as parameters and returns the sum.

const sum = (a, b) => a + b;

console.log(sum(3, 5));

// Exercise 5 : Kg and grams

// Instructions

// Create a function that receives a weight in kilograms and returns it in grams. (Hint: 1 kg is 1000gr)

// First, use function declaration and invoke it.
// Then, use function expression and invoke it.
// Write in a one line comment, the difference between function declaration and function expression.
// Finally, use a one line arrow function and invoke it.

function converter(value){
    return value *1000
};

console.log(converter(5) + "grams");

const converterFromKg = function(value){
    return value*1000
};

console.log(converterFromKg(6)+ "grams");

// A function declaration can be called before the line where it is written, but a function expression can only be called after it.

const shortConverter = (num) => num * 1000;

console.log(shortConverter(7)+ "grams");

// Exercise 6 : Fortune teller

// Instructions

// Create a self invoking function that takes 4 arguments: number of children, partner’s name, geographic location, job title.
// The function should display in the DOM a sentence like "You will be a <job title> in <geographic location>, and married to <partner's name> with <number of children> kids."

(function fortuneTeller(children,partner,location,job){
    let body=document.body;
    let sentence=document.createElement("p");
    body.appendChild(sentence)
    sentence.textContent=`You will be a ${job} in ${location}, and married to ${partner} with ${children} kids.`
})(2,"Tim","Madrid","engineer");

//Exercise 7 : Welcome

// Instructions

// John has just signed in to your website and you want to welcome him.

// Create a Navbar in your HTML file.
// In your js file, create a self invoking funtion that takes 1 argument: the name of the user that just signed in.
// The function should add a div in the nabvar, displaying the name of the user and his profile picture.

(function welcome(name) {
  let navbar = document.getElementById("navbar");
  let div = document.createElement("div");
  let p = document.createElement("p");
  let img = document.createElement("img");

  p.textContent = `Hi ${name}`;
  img.src = "profile.jpg";
  img.alt = `Profile picture of ${name}`;
  img.width = 50;

  div.appendChild(p);
  div.appendChild(img);
  navbar.appendChild(div);
})("Oksana");


// Exercise 8 : Juice Bar

// Instructions

// You will use nested functions, to open a new juice bar.

// Part I:

// The outer function named makeJuice receives 1 argument: the size of the beverage the client wants - small, medium or large.

// The inner function named addIngredients receives 3 ingredients, and displays on the DOM a sentence like The client wants a <size drink> juice, containing <first ingredient>, <second ingredient>, <third ingredient>".

// Invoke the inner function ONCE inside the outer function. Then invoke the outer function in the global scope.

// Part II:

// In the makeJuice function, create an empty array named ingredients.

// The addIngredients function should now receive 3 ingredients, and push them into the ingredients array.

// Create a new inner function named displayJuice that displays on the DOM a sentence like The client wants a <size drink> juice, containing <first ingredient>, <second ingredient>, <third ingredient>".

// The client wants 6 ingredients in his juice, therefore, invoke the addIngredients function TWICE. Then invoke once the displayJuice function. Finally, invoke the makeJuice function in the global scope.
function makeJuice(size) {
  let ingredients = [];   // empty list

  function addIngredients(ingredient1, ingredient2, ingredient3) {
    ingredients.push(ingredient1, ingredient2, ingredient3);
  }

  function displayJuice() {
    let sentence = document.createElement("p");
    sentence.textContent = `The client wants a ${size} juice, containing ${ingredients.join(", ")}`;
    document.body.appendChild(sentence);
  }

  addIngredients("apple", "peach", "banana");
  addIngredients("mango", "kiwi", "orange");
  displayJuice();
}

makeJuice("small");




