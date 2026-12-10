// Exercise 1 : is_Blank

// Instructions

// Write a program to check whether a string is blank or not.

// console.log(isBlank('')); --> true
// console.log(isBlank('abc')); --> false
 

function isBlank(string){
    if (string.length === 0){
        return true

    }
    return false
    
}
console.log(isBlank("Study"))
// Exercise 2 : Abbrev_name

// Instructions

// Write a JavaScript function to convert a string into an abbreviated form.

// console.log(abbrevName("Robin Singh")); --> "Robin S."

function abbrevName (string){
    let parts=string.split(" ")
    return parts[0] + " " + parts[1][0] + "."

}
console.log(abbrevName("Robin Singh"))

// Exercise 3 : SwapCase

// Instructions

// Write a JavaScript function which takes a string as an argument and swaps the case of each character.
// For example :

// if you input 'The Quick Brown Fox' 
// the output should be 'tHE qUICK bROWN fOX'.

function swapCase (string){
    let newString=""
    for (let letter of string){
        if (letter === letter.toLowerCase()){
            newString += letter.toUpperCase()
        } else {
            newString += letter.toLowerCase()
        }
    
    }
    return newString

}
console.log(swapCase("The Quick Brown Fox"));

// Exercise 4 : Omnipresent value

// Instructions

// Create a function that determines whether an argument is omnipresent for a given array.
// A value is omnipresent if it exists in every subarray inside the main array.
// To illustrate:

// [[3, 4], [8, 3, 2], [3], [9, 3], [5, 3], [4, 3]]
// // 3 exists in every element inside this array, so is omnipresent.
// Examples

// isOmnipresent([[1, 1], [1, 3], [5, 1], [6, 1]], 1) ➞ true
// isOmnipresent([[1, 1], [1, 3], [5, 1], [6, 1]], 6) ➞ false

function isOmnipresent(nestedArray,value){
    for (let subarray of nestedArray){
        for (let number of subarray){
            if (subarray.includes(value)){
                return true
            } else{
                return false
            }
        }
    }

}
console.log(isOmnipresent([[1, 1], [1, 3], [5, 1], [6, 1]], 1))
console.log(isOmnipresent([[1, 1], [1, 3], [5, 1], [6, 1]], 6))

// Exercise 5 : Red table

// Instructions

// <!DOCTYPE HTML>
// <html>
// <head>
//   <style>
//     table {
//       border-collapse: collapse;
//     }
//     td {
//       border: 1px solid black;
//       padding: 3px 5px;
//     }
//   </style>
// </head>

// <body>
//   <table>
//     <tr>
//       <td>1:1</td>
//       <td>2:1</td>
//       <td>3:1</td>
//       <td>4:1</td>
//       <td>5:1</td>
//     </tr>
//     <tr>
//       <td>1:2</td>
//       <td>2:2</td>
//       <td>3:2</td>
//       <td>4:2</td>
//       <td>5:2</td>
//     </tr>
//     <tr>
//       <td>1:3</td>
//       <td>2:3</td>
//       <td>3:3</td>
//       <td>4:3</td>
//       <td>5:3</td>
//     </tr>
//     <tr>
//       <td>1:4</td>
//       <td>2:4</td>
//       <td>3:4</td>
//       <td>4:4</td>
//       <td>5:4</td>
//     </tr>
//     <tr>
//       <td>1:5</td>
//       <td>2:5</td>
//       <td>3:5</td>
//       <td>4:5</td>
//       <td>5:5</td>
//     </tr>
//   </table>
//   <script>
    let table = document.body.firstElementChild;
    for (let i = 0; i < 5; i++) {
        table.rows[i].cells[i].style.backgroundColor = "red"
    }
// prints: 0, 1, 2
    
//   </script>
// </body>
// </html>


// Copy the code above and write some Javascript code to color all diagonal table cells in red.

