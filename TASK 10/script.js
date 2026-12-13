
/* =========================
   GET HTML ELEMENTS
========================= */

const counterValue = document.getElementById("counterValue");

const statusText = document.getElementById("statusText");

const increaseButton = document.getElementById("increaseButton");

const decreaseButton = document.getElementById("decreaseButton");

const increaseFiveButton = document.getElementById("increaseFiveButton");

const resetButton = document.getElementById("resetButton");


/* =========================
   COUNTER VARIABLE
========================= */

let count = 0;


/* =========================
   UPDATE COUNTER FUNCTION
========================= */

function updateCounter() {

    // Update number on webpage
    counterValue.innerText = count;

    // Remove previous color classes
    counterValue.classList.remove(
        "positive",
        "negative",
        "zero"
    );

    // Change color based on count
    if (count > 0) {

        counterValue.classList.add("positive");
        statusText.innerText = "Great! You're making progress";

    } 
    else if (count < 0) {

        counterValue.classList.add("negative");
        statusText.innerText = "Counter is negative";

    } 
    else {

        counterValue.classList.add("zero");
        statusText.innerText = "Ready to start";

    }

    // Small animation
    counterValue.classList.remove("pop");

    void counterValue.offsetWidth;

    counterValue.classList.add("pop");

}


/* =========================
   INCREASE FUNCTION
========================= */

function increaseCount() {

    count++;

    updateCounter();

}


/* =========================
   DECREASE FUNCTION
========================= */

function decreaseCount() {

    // Prevent counter from going below zero
    if (count > 0) {

        count--;

        updateCounter();

    } 
    else {

        statusText.innerText = "Minimum count reached!";

    }

}


/* =========================
   INCREASE BY 5 FUNCTION
========================= */

function increaseByFive() {

    count += 5;

    updateCounter();

}


/* =========================
   RESET FUNCTION
========================= */

function resetCounter() {

    count = 0;

    updateCounter();

}


/* =========================
   EVENT LISTENERS
========================= */

// Increase button
increaseButton.addEventListener(
    "click",
    increaseCount
);


// Decrease button
decreaseButton.addEventListener(
    "click",
    decreaseCount
);


// Increase by 5 button
increaseFiveButton.addEventListener(
    "click",
    increaseByFive
);


// Reset button
resetButton.addEventListener(
    "click",
    resetCounter
);


// Initial display
updateCounter();
