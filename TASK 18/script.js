
// Get HTML elements
const textInput = document.getElementById("textInput");

const characterCount = document.getElementById("characterCount");
const wordCount = document.getElementById("wordCount");
const remainingCount = document.getElementById("remainingCount");

const warningMessage = document.getElementById("warningMessage");
const clearButton = document.getElementById("clearButton");

const progressFill = document.getElementById("progressFill");
const percentage = document.getElementById("percentage");

// Maximum character limit
const MAX_CHARACTERS = 100;

// Function to update all statistics
function updateCounter() {

    // Get the entered text
    const text = textInput.value;

    // Calculate character count
    const characters = text.length;

    // Calculate word count
    const words = text.trim() === ""
        ? 0
        : text.trim().split(/\s+/).length;

    // Calculate remaining characters
    const remaining = MAX_CHARACTERS - characters;

    // Update HTML elements
    characterCount.textContent = characters;
    wordCount.textContent = words;
    remainingCount.textContent = remaining;

    // Calculate percentage
    const usedPercentage = (characters / MAX_CHARACTERS) * 100;

    percentage.textContent = Math.round(usedPercentage) + "%";

    // Update progress bar
    progressFill.style.width = usedPercentage + "%";

    // Reset progress bar classes
    progressFill.classList.remove(
        "warning-progress",
        "danger-progress"
    );

    // Warning when approaching the limit
    if (characters >= 80) {

        warningMessage.style.display = "block";

        if (characters === MAX_CHARACTERS) {
            warningMessage.textContent =
                "🚫 Character limit reached! No more typing allowed.";
        } else {
            warningMessage.textContent =
                "⚠️ You are approaching the character limit!";
        }

        progressFill.classList.add("warning-progress");

    } else {

        warningMessage.style.display = "none";
    }

    // Change color at the maximum limit
    if (characters === MAX_CHARACTERS) {
        progressFill.classList.remove("warning-progress");
        progressFill.classList.add("danger-progress");
    }
}

// Listen for typing events
textInput.addEventListener("input", updateCounter);

// Clear button functionality
clearButton.addEventListener("click", function() {

    // Remove all text
    textInput.value = "";

    // Update all statistics
    updateCounter();

    // Return cursor to textarea
    textInput.focus();
});

// Initialize counter on page load
updateCounter();
