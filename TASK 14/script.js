
const choiceButtons = document.querySelectorAll(".choice-btn");

const userScoreElement = document.getElementById("userScore");
const computerScoreElement = document.getElementById("computerScore");

const userChoiceElement = document.getElementById("userChoice");
const computerChoiceElement = document.getElementById("computerChoice");

const userChoiceText = document.getElementById("userChoiceText");
const computerChoiceText = document.getElementById("computerChoiceText");

const resultMessage = document.getElementById("resultMessage");
const roundCountElement = document.getElementById("roundCount");
const restartButton = document.getElementById("restartButton");

// Game variables
let userScore = 0;
let computerScore = 0;
let roundCount = 0;

// Available choices
const choices = ["rock", "paper", "scissors"];

// Emoji for each choice
const emojis = {
    rock: "🪨",
    paper: "📄",
    scissors: "✂️"
};

// Generate computer's random choice
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// Play one round
function playGame(userChoice) {

    const computerChoice = getComputerChoice();

    roundCount++;

    // Display both choices
    userChoiceElement.textContent = emojis[userChoice];
    computerChoiceElement.textContent = emojis[computerChoice];

    userChoiceText.textContent = capitalize(userChoice);
    computerChoiceText.textContent = capitalize(computerChoice);

    // Decide the winner
    if (userChoice === computerChoice) {

        resultMessage.textContent = "🤝 It's a Draw!";
        resultMessage.className = "result-message draw";

    } else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {

        userScore++;

        resultMessage.textContent = "🎉 You Won This Round!";
        resultMessage.className = "result-message win";

    } else {

        computerScore++;

        resultMessage.textContent = "💻 Computer Won This Round!";
        resultMessage.className = "result-message lose";
    }

    // Update scores
    updateScore();
}

// Capitalize first letter
function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

// Update score display
function updateScore() {
    userScoreElement.textContent = userScore;
    computerScoreElement.textContent = computerScore;
    roundCountElement.textContent = roundCount;
}

// Add click events to choice buttons
choiceButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedChoice = button.dataset.choice;

        playGame(selectedChoice);

    });

});

// Restart the game
function restartGame() {

    userScore = 0;
    computerScore = 0;
    roundCount = 0;

    userChoiceElement.textContent = "❔";
    computerChoiceElement.textContent = "❔";

    userChoiceText.textContent = "Waiting...";
    computerChoiceText.textContent = "Waiting...";

    resultMessage.textContent = "Choose your move to start!";
    resultMessage.className = "result-message";

    updateScore();
}

restartButton.addEventListener("click", restartGame);
