// ===============================================
// PART 1 — SETUP: build the board
// ===============================================

const grid = document.getElementById("grid");
const NUMBER_OF_SQUARES = 2000;

for (let i = 0; i < NUMBER_OF_SQUARES; i++) {
  const square = document.createElement("div"); // make a new empty <div>
  square.classList.add("square");               // give it the "square" style
  grid.appendChild(square);                     // put it inside the board
}


// ===============================================
// PART 2 — THE FUNCTIONAL PART
// ===============================================

// Two "memory boxes" that the whole program can use:
let currentColor = "black"; // which color is picked right now
let isDrawing = false;      // is the mouse button held down right now?


// ---------- TODO 1: Pick a color ----------
const colors = document.querySelectorAll(".color");

colors.forEach(function (colorBox) {
  colorBox.addEventListener("click", function () {
    currentColor = colorBox.dataset.color; // read data-color="..."

    // Move the black frame to the clicked color
    colors.forEach(function (box) {
      box.classList.remove("selected");
    });
    colorBox.classList.add("selected");
  });
});


// ---------- TODO 2: Draw ----------
const squares = document.querySelectorAll(".square");

// Button pressed on the board → start drawing
grid.addEventListener("mousedown", function () {
  isDrawing = true;
});

// Button released ANYWHERE on the page → stop drawing
document.addEventListener("mouseup", function () {
  isDrawing = false;
});

squares.forEach(function (square) {
  // Color the square you press on (so a single click also paints)
  square.addEventListener("mousedown", function () {
    square.style.backgroundColor = currentColor;
  });

  // Color every square the mouse moves over — but only while drawing
  square.addEventListener("mouseover", function () {
    if (isDrawing) {
      square.style.backgroundColor = currentColor;
    }
  });
});


// ---------- TODO 3: Clear ----------
const clearBtn = document.getElementById("clear-btn");

clearBtn.addEventListener("click", function () {
  squares.forEach(function (square) {
    square.style.backgroundColor = "white";
  });
});