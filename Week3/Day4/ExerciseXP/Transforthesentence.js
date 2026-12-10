// Declare a global variable named allBoldItems.
let allBoldItems=[]

// Create a function called getBoldItems() that takes no parameter. This function should collect all the bold items inside the paragraph and assign them to the allBoldItems variable.
function getBoldItems(){
    let boldWord=document.getElementsByTagName("strong")
    for (let i of boldWord){
        allBoldItems.push(i)
    }
        
    console.log(allBoldItems)
}
getBoldItems()
// Create a function called highlight() that changes the color of all the bold text to blue.

function highlight(){
    let boldWord=document.getElementsByTagName("strong")
    for (let i of boldWord){
        i.style.color="blue" 
    }
}
highlight()
// Create a function called returnItemsToDefault() that changes the color of all the bold text back to black.
function returnItemsToDefault(){
    let boldWord=document.getElementsByTagName("strong")
    for (let i of boldWord){
        i.style.color="black" 
    }
}
returnItemsToDefault()
// Call the function highlight() on mouseover (ie. when the mouse pointer is moved onto the paragraph), and the function returnItemsToDefault() on mouseout (ie. when the mouse pointer is moved out of the paragraph)
let p=document.getElementsByTagName("p")[0]
p.addEventListener("mouseover",highlight)
p.addEventListener("mouseout", returnItemsToDefault)