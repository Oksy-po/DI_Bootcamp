// 🌟 Exercise 1 : Change the article
//     Using a DOM property, retrieve the h1 and console.log it.
    let h1=document.getElementsByTagName("h1")[0]
    console.log(h1)

// Using DOM methods, remove the last paragraph in the <article> tag.
    document.querySelector("article").lastElementChild.remove()
 
// Add a event listener which will change the background color of the h2 to red, when it’s clicked on.

    let h2=document.getElementsByTagName("h2")[0]
    h2.addEventListener("click",function(){
        h2.style.backgroundColor="red"
    })

// Add an event listener which will hide the h3 when it’s clicked on (use the display:none property).
    let h3=document.getElementsByTagName("h3")[0]
    h3.addEventListener("click",function(){
        h3.style.display="none"
    })

// Add a <button> to the HTML file, that when clicked on, should make the text of all the paragraphs, bold.
    let button=document.createElement("button")
    let article = document.querySelector("article")
    button.textContent="button"
    article.appendChild(button)
    let p=article.getElementsByTagName("p")
    button.addEventListener("click",function(){
        for (let i=0; i<p.length;i++){
            p[i].style.fontWeight = "bold";
        }
        
    })

// BONUS : When you hover on the h1, set the font size to a random pixel size between 0 to 100.(Check out this documentation)
    h1.addEventListener("mouseover",function(){
        h1.style.fontSize=Math.floor(Math.random() * 101)+"px"

    })
// BONUS : When you hover on the 2nd paragraph, it should fade out (Check out “fade css animation” on Google)
    let secondP=article.getElementsByTagName("p")[1]
    secondP.style.transition= "opacity 2s"
    secondP.addEventListener("mouseover",function(){
        secondP.style.opacity="0"
    })

//  🌟 Exercise 2 : Work with forms
    //     Retrieve the form and console.log it.
    let form=document.querySelector("form")
    console.log(form)

// Retrieve the inputs by their id and console.log them.

    let id=document.getElementById("fname")
    let id2=document.getElementById("lname")
    let id3=document.getElementById("submit")

    console.log(id)
    console.log(id2)
    console.log(id3)
    

// Retrieve the inputs by their name attribute and console.log them.
 let attribute1=document.getElementsByName("firstname")[0]
 let attribute2=document.getElementsByName("lastname")[0]
 console.log(attribute1)
 console.log(attribute2)


// When the user submits the form (ie. submit event listener)
// use event.preventDefault(), why ?
// get the values of the input tags,
// make sure that they are not empty,
form.addEventListener("submit", function (event) {
      // Stop the page from refreshing, so our code controls what happens
      event.preventDefault();

      // Get the values NOW, at the moment of submitting
      let firstname = document.getElementsByTagName("input")[0].value;
      let lastname  = document.getElementsByTagName("input")[1].value;

      // Make sure they are not empty
      if (firstname === "" || lastname === "") {
        console.log("Please fill in both names!");
      } else {
        console.log("First name: " + firstname);
        console.log("Last name: " + lastname);
      }
      let item=document.createElement("li")
      item.textContent=firstname
      let item2=document.createElement("li")
      item2.textContent=lastname
      let ul=document.getElementsByClassName("usersAnswer")[0]
      ul.appendChild(item)
      ul.appendChild(item2)
    })
// create an li per input value,
// then append them to a the <ul class="usersAnswer"></ul>, below the form.

// 🌟 Exercise 3 : Transform the sentence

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

// 🌟 Exercice 4 : Volume of a sphere

let form=document.getElementById("MyForm")
            
form.addEventListener("submit",function(){
    let radius=document.getElementsByName("radius")[0].value
    let volume=document.getElementsByName("volume")[0]
    let calculatedVolume = 4/3 * Math.PI * Math.pow(radius, 3)
    volume.value=calculatedVolume
    event.preventDefault()
            
})