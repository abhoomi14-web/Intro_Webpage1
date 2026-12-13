
/* =========================
   GET HTML ELEMENTS
========================= */

const submitButton = document.getElementById("submitButton");
const restartButton = document.getElementById("restartButton");
const errorMessage = document.getElementById("errorMessage");
const result = document.getElementById("result");


/* =========================
   CORRECT ANSWERS
========================= */

const correctAnswers = {
    q1: "b",
    q2: "c",
    q3: "a",
    q4: "b",
    q5: "a"
};


/* =========================
   SUBMIT QUIZ FUNCTION
========================= */

function submitQuiz() {

    let score = 0;
    let totalQuestions = Object.keys(correctAnswers).length;

    errorMessage.innerText = "";
    result.innerText = "";

    // Check every question
    for (let question in correctAnswers) {

        const selectedAnswer = document.querySelector(
            `input[name="${question}"]:checked`
        );

        // Check if answer is selected
        if (selectedAnswer === null) {

            errorMessage.innerText =
                "Please answer all questions before submitting!";

            return;
        }

        // Compare selected answer with correct answer
        if (selectedAnswer.value === correctAnswers[question]) {
            score++;
        }
    }


    /* =========================
       DISPLAY RESULT
    ========================= */

    result.innerText =
        `Your Score: ${score}/${totalQuestions}`;

    // Different messages based on score
    if (score >= 4) {

        result.innerText += " 🎉 Excellent work!";

    } else if (score >= 2) {

        result.innerText += " 👍 Good effort! Keep practicing.";

    } else {

        result.innerText += " 📚 Keep learning. You can do better!";
    }

    // Hide submit button after submission
    submitButton.hidden = true;

    // Show restart button
    restartButton.hidden = false;
}


/* =========================
   RESTART QUIZ FUNCTION
========================= */

function restartQuiz() {

    // Clear all selected answers
    const selectedOptions = document.querySelectorAll(
        'input[type="radio"]'
    );

    selectedOptions.forEach(function(option) {
        option.checked = false;
    });

    // Clear messages and result
    errorMessage.innerText = "";
    result.innerText = "";

    // Show submit button again
    submitButton.hidden = false;

    // Hide restart button
    restartButton.hidden = true;
}


/* =========================
   BUTTON EVENT LISTENERS
========================= */

// Submit button click
submitButton.addEventListener("click", submitQuiz);

// Restart button click
restartButton.addEventListener("click", restartQuiz);
