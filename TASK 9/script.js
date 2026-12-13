
/* =========================
   GET HTML ELEMENTS
========================= */

const redButton = document.getElementById("redButton");
const greenButton = document.getElementById("greenButton");
const blueButton = document.getElementById("blueButton");
const yellowButton = document.getElementById("yellowButton");

const randomButton = document.getElementById("randomButton");
const resetButton = document.getElementById("resetButton");

const colorName = document.getElementById("colorName");


/* =========================
   ORIGINAL BACKGROUND
========================= */

const originalBackground = 
    "linear-gradient(135deg, #667eea, #764ba2, #f093fb)";


/* =========================
   CHANGE BACKGROUND FUNCTION
========================= */

function changeBackground(color, name) {

    document.body.style.background = color;

    colorName.innerText = name;

}


/* =========================
   COLOR BUTTON EVENTS
========================= */

// Red Button
redButton.addEventListener("click", function() {

    changeBackground("#ef4444", "Red");

});


// Green Button
greenButton.addEventListener("click", function() {

    changeBackground("#16a34a", "Green");

});


// Blue Button
blueButton.addEventListener("click", function() {

    changeBackground("#2563eb", "Blue");

});


// Yellow Button
yellowButton.addEventListener("click", function() {

    changeBackground("#eab308", "Yellow");

});


/* =========================
   RANDOM COLOR FUNCTION
========================= */

function generateRandomColor() {

    const randomColor = "#" + Math.floor(
        Math.random() * 16777215
    ).toString(16).padStart(6, "0");

    changeBackground(randomColor, randomColor.toUpperCase());

}


// Random Button Event
randomButton.addEventListener("click", generateRandomColor);


/* =========================
   RESET BACKGROUND FUNCTION
========================= */

function resetBackground() {

    document.body.style.background = originalBackground;

    colorName.innerText = "Original";

}


// Reset Button Event
resetButton.addEventListener("click", resetBackground);
