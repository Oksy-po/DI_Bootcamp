// Exercise 1: Random Number

// Instructions

// Get a random number between 1 and 100.
// Console.log all even numbers from 0 to the random number.

let randomNumber = Math.floor(Math.random() * 100) + 1;
let evenNumber=[]
for (let i= 0; i <=randomNumber; i++){
    if (i % 2 === 0){
        evenNumber.push(i)
    }
}
console.log(evenNumber)



// Exercise 2: Capitalized letters

// Instructions

// Create a function that takes a string as an argument.
// Have the function return:
// The string but all letters in even indexes should be capitalized.
// The string but all letters in odd indexes should be capitalized.
// Note:

// Index 0 will be considered even.
// The argument of the function should be a lowercase string with no spaces.
// For example,

// capitalize("abcdef") will return ['AbCdEf', 'aBcDeF']

function capitalizedLetters(string){
    string.toLowerCase()
    let evenString=""
    let oddString=""
    let finalArray=[]
    for (let i=0; i < string.length ; i++){
        if (i % 2 === 0){
            evenString +=string[i].toUpperCase()
            oddString +=string[i].toLowerCase()
        }else {
            evenString +=string[i].toLowerCase()
            oddString +=string[i].toUpperCase()
        }
        
    }

    finalArray.push(evenString)
    finalArray.push(oddString)
    return finalArray
}
console.log(capitalizedLetters("abcdef"))

// Exercise 3 : Is palindrome?

// Instructions

// Write a JavaScript function that checks whether a string is a palindrome or not.
// Note A palindrome is a word, phrase or sequence that is spelled the same both backwards and forward, e.g., madam, bob or kayak.


function palindrome(string){
    let backwards=""
    for (let i=string.length -1; i >=0; i --){
        backwards +=string[i]
        
    }
    return backwards.toLowerCase() === string.toLowerCase()

}
console.log(palindrome("madam"))
console.log(palindrome("cat"))


// Exercise 4 : Biggest Number

// Instructions

// Create a function called biggestNumberInArray(arrayNumber) that takes an array as a parameter and returns the biggest number.
// Note : This function should work with any array;
// Example:

// const array = [-1,0,3,100, 99, 2, 99] ;// should return 100 
// const array2 = ['a', 3, 4, 2]; // should return 4 
// const array3 = []; // should return 0
function biggestNumberInArray(arrayNumber){
    
    if (arrayNumber.length === 0){
        return 0
    }
    let biggestNumber= -Infinity
    for (let number of arrayNumber){
        if (number > biggestNumber){
            biggestNumber=number
        }
    }
    return biggestNumber
}
console.log(biggestNumberInArray([-1,0,3,100, 99, 2, 99]))
console.log(biggestNumberInArray(['a', 3, 4, 2]))
console.log(biggestNumberInArray([]))

// Exercise 5: Unique Elements

// Instructions

// Write a JS function that takes an array and returns a new array with only unique elements.

// Example list=[1,2,3,3,3,3,4,5] newList = [1,2,3,4,5]
// Example list=[1,2,3,3,3,3,4,5] newList = [1,2,3,4,5]

function uniqueElements(array){
    let uniqueArray=[]
    for (let item of array){
        if (! uniqueArray.includes(item)){
            uniqueArray.push(item)
        }

    }
    return uniqueArray
}

console.log(uniqueElements([1,2,3,3,3,3,4,5]))
console.log(uniqueElements([1,2,3,3,3,3,4,5]))

// Exercise 6 : Calendar

// Instructions

// Create a function called createCalendar(year, month)
// The function should create a calendar for the given year/month.
// The calendar should be a table, where a week is <tr>, and a day is <td>. The table top should be <th> with weekday names: the first day should be Monday, and so on until Sunday.
// For instance, createCalendar(2012, 9) should generate the following calendar:

// Hint: There shouldn’t be any code in the HTML file. The table should be created from the JS file using the DOM.

// MO	TU	WE	TH	FR	SA	SU
// .	.	.	.	.	1	2
// 3	4	5	6	7	8	9
// 10	11	12	13	14	15	16
// 17	18	19	20	21	22	23
// 24	25	26	27	28	29	30

function createCalendar(year, month){
    let d = new Date(year,month -1); 
    let week=document.createElement("tr")
    let day=document.createElement("td")
    let emptyBoxes=6
    
    let weekdays = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];
    for (let i=0; i<7; i++){
        let top=document.createElement("th")
        top.textContent=weekdays[i]
        week.appendChild(top)
    }
    
    let table=document.createElement("table")
    document.body.appendChild(table)
    table.appendChild(week)

    if (d.getDay() === 0) {
        emptyBoxes = 6
    } else {
        emptyBoxes = d.getDay() - 1
    }

}

createCalendar(2012, 9)