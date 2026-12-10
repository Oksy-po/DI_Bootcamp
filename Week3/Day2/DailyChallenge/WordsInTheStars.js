// Instructions

// Prompt the user for several words (separated by commas).
// Put the words into an array.
// Console.log the words one per line, in a rectangular frame as seen below.
// Check out the Hints and Requirements below.
// For example, if the user gives you:
// Hello, World, in, a, frame
// you will transform it to : ["Hello", "World", "in", "a", "frame"]
// Hint
// The number of stars that wraps the sentence, must depend on the length of the longest word.
// Requirements
// To do this challenge you only need Javascript(No HTML and no CSS

let userAnswer=prompt ("Give me several words, separated by commas")
let parts=userAnswer.split(",")
let words=[]
for (let word of parts){
    words.push(word.trim())
}
let biggestLength = -Infinity
for (let item of words){
    if (item.length > biggestLength){
        biggestLength = item.length
    }
}
let starline ="*"
let space=" "
console.log(starline.repeat(biggestLength+4))
for (let item of words){
    console.log(starline + space + item + space.repeat(biggestLength - item.length) + space + starline)
}
console.log(starline.repeat(biggestLength+4))