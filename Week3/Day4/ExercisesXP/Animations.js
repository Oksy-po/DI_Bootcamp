// Exercise 1: Timer
// Part I

// In your Javascript file, using setTimeout, call a function after 2 seconds.
// The function will alert “Hello World”.

setTimeout(function(){
    alert("Hello World")
}, 2000)

// Part II

// In your Javascript file, using setTimeout, call a function after 2 seconds.
// The function will add a new paragraph <p>Hello World</p> to the <div id="container">.



setTimeout(function(){
    let p=document.createElement("p")
    let container=document.getElementById("container")
    p.textContent="Hello World"
    container.appendChild(p)

},2000)

// Part III

// In your Javascript file, using setInterval, call a function every 2 seconds.
// The function will add a new paragraph <p>Hello World</p> to the <div id="container">.
// The interval will be cleared (ie. clearInterval), when the user will click on the button.
// Instead of clicking on the button, the interval will be cleared (ie. clearInterval) as soon as there will be 5 paragraphs inside the <div id="container">.

let interval= setInterval(function(){
    let p=document.createElement("p")
    let container=document.getElementById("container")
    p.textContent="Hello World"
    container.appendChild(p)
    },2000)

let button=document.getElementById("clear")

button.addEventListener("click",function(){
    clearInterval(interval)
} )


let timer = setInterval(function(){
    let container = document.getElementById("container")

    let p = document.createElement("p")
    p.textContent = "Hello World"
    container.appendChild(p)

    if (container.getElementsByTagName("p").length === 5) {
        clearInterval(timer)
        console.log("Stopped!")
    }
}, 2000)

// Exercise 2 : Move the box

// <!DOCTYPE html>
//     <html>
//     <head>
//         <style>
//         #container {
//           width: 400px;
//           height: 400px;
//           position: relative;
//           background: yellow;
//         }
//         #animate {
//           width: 50px;
//           height: 50px;
//           position: absolute;
//           background-color: red;
//         }
//         </style>
//     </head>
//     <body>
//         <p><button onclick="myMove()">Click Me</button></p>
//         <div id="container">
//           <div id="animate"></div>
//         </div>
//     </body>
//     </html>


// Copy the code above, to a structured HTML file.
// In your Javascript file, use setInterval to move the <div id="animate"> to the right side of the <div id="container">, when the button is clicked on.
// The <div id="animate"> should move 1px to the right every milisecond, until it reaches the end of the <div id="container">.
// Hint : use clearInterval as soon as the box reaches the right end side of the container
// Hint : check out the demonstration in the Course Noted named JS Functions

function myMove(){
    
    let animate=document.getElementById("animate")
    
    let position=0
    
    let timer=setInterval(function(){
        position +=1
        animate.style.left=position+"px"
        if (animate.style.left === "350px") {
            clearInterval(timer)
        }
    },1)
      
}