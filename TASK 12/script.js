/* =========================
   GET HTML ELEMENTS
========================= */

const userGuess = document.getElementById("userGuess");

const checkButton = document.getElementById("checkButton");

const restartButton = document.getElementById("restartButton");

const message = document.getElementById("message");

const attemptsLeft = document.getElementById("attemptsLeft");

const scoreDisplay = document.getElementById("score");

const progressBar = document.getElementById("progressBar");

const gameCard = document.querySelector(".game-card");


/* =========================
   GAME VARIABLES
========================= */

let secretNumber;

let attempts = 5;

let score = 0;

let gameOver = false;


/* =========================
   START NEW GAME
========================= */

function startGame() {

    // Generate random number between 1 and 20
    secretNumber = Math.floor(Math.random() * 20) + 1;

    // Reset game variables
    attempts = 5;

    score = 0;

    gameOver = false;

    // Reset HTML elements
    userGuess.value = "";

    userGuess.disabled = false;

    checkButton.disabled = false;

    attemptsLeft.innerText = attempts;

    scoreDisplay.innerText = score;

    message.innerText = "Good luck! Make your first guess.";

    message.className = "message";

    // Reset progress bar
    progressBar.style.width = "100%";

    // Hide restart button
    restartButton.hidden = true;

    // Remove celebration animation class
    gameCard.classList.remove("win");

    userGuess.focus();

}


/* =========================
   CHECK GUESS FUNCTION
========================= */

function checkGuess() {

    // Stop if game is already finished
    if (gameOver) {
        return;
    }

    // Get user's input
    const guess = Number(userGuess.value);

    // Validate input
    if (
        userGuess.value.trim() === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > 20
    ) {

        showMessage(
            "Please enter a valid whole number between 1 and 20.",
            "error"
        );

        return;
    }

    // Reduce attempts
    attempts--;

    // Update attempts display
    attemptsLeft.innerText = attempts;

    // Update progress bar
    progressBar.style.width = (attempts / 5) * 100 + "%";


    /* =========================
       CHECK ANSWER
    ========================= */

    if (guess > secretNumber) {

        showMessage("Too High! Try a smaller number.", "warning");

    }

    else if (guess < secretNumber) {

        showMessage("Too Low! Try a bigger number.", "warning");

    }

    else {

        // Correct answer
        score = attempts * 20;

        scoreDisplay.innerText = score;

        showMessage(
            `🎉 Correct! You Won! The secret number was ${secretNumber}.`,
            "success"
        );

        // Finish the game
        endGame(true);

        return;
    }


    /* =========================
       CHECK REMAINING ATTEMPTS
    ========================= */

    if (attempts === 0) {

        showMessage(
            `Game Over! The correct number was ${secretNumber}.`,
            "error"
        );

        endGame(false);

    }

    // Clear input for next guess
    userGuess.value = "";

    userGuess.focus();

}


/* =========================
   DISPLAY MESSAGE
========================= */

function showMessage(text, type) {

    message.innerText = text;

    message.className = "message";

    message.classList.add(type);

}


/* =========================
   END GAME FUNCTION
========================= */

function endGame(won) {

    gameOver = true;

    // Disable further guesses
    userGuess.disabled = true;

    checkButton.disabled = true;

    // Show restart button
    restartButton.hidden = false;

    if (won) {

        // Winning celebration
        gameCard.classList.add("win");

    } else {

        score = 0;

        scoreDisplay.innerText = score;

    }

}


/* =========================
   BUTTON EVENTS
========================= */

// Check Guess button
checkButton.addEventListener("click", checkGuess);

// Play Again button
restartButton.addEventListener("click", startGame);

// Allow Enter key to submit a guess
userGuess.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        checkGuess();

    }

});


/* =========================
   INITIALIZE GAME
========================= */

startGame();