
// Get HTML elements
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");

const togglePassword = document.getElementById("togglePassword");
const toggleConfirm = document.getElementById("toggleConfirm");

const strengthText = document.getElementById("strengthText");
const strengthFill = document.getElementById("strengthFill");
const strengthMessage = document.getElementById("strengthMessage");

const matchMessage = document.getElementById("matchMessage");
const resetButton = document.getElementById("resetButton");


// Password requirement elements
const requirements = {
    length: document.getElementById("length"),
    uppercase: document.getElementById("uppercase"),
    lowercase: document.getElementById("lowercase"),
    number: document.getElementById("number"),
    special: document.getElementById("special")
};


// Check password strength
function checkPasswordStrength() {

    const password = passwordInput.value;

    // Check all five requirements
    const checks = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[^A-Za-z0-9]/.test(password)
    };

    // Count satisfied requirements
    const score = Object.values(checks).filter(Boolean).length;

    // Update checklist
    for (const key in checks) {

        const item = requirements[key];
        const icon = item.querySelector(".check");

        if (checks[key]) {

            item.classList.add("valid");
            icon.textContent = "✓";

        } else {

            item.classList.remove("valid");
            icon.textContent = "○";
        }
    }

    // Handle empty password
    if (password.length === 0) {

        strengthText.textContent = "Not Entered";
        strengthText.style.color = "#aaa6bd";

        strengthFill.style.width = "0%";
        strengthFill.style.background = "#77718b";

        strengthMessage.textContent =
            "Enter a password to check its strength.";

        updatePasswordMatch();
        return;
    }

    // Determine strength
    if (score <= 2) {

        strengthText.textContent = "Weak";
        strengthText.style.color = "#f87171";

        strengthFill.style.width = "33%";
        strengthFill.style.background = "#ef4444";

        strengthMessage.textContent =
            "Your password is weak. Try adding more requirements.";

    } else if (score <= 4) {

        strengthText.textContent = "Medium";
        strengthText.style.color = "#fbbf24";

        strengthFill.style.width = "66%";
        strengthFill.style.background = "#f59e0b";

        strengthMessage.textContent =
            "Good progress! Add the remaining requirements.";

    } else {

        strengthText.textContent = "Strong";
        strengthText.style.color = "#86efac";

        strengthFill.style.width = "100%";
        strengthFill.style.background = "#22c55e";

        strengthMessage.textContent =
            "Excellent! Your password meets all five requirements.";
    }

    // Check confirmation field
    updatePasswordMatch();
}


// Show or hide password
togglePassword.addEventListener("click", function() {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";
        togglePassword.textContent = "Hide";

    } else {

        passwordInput.type = "password";
        togglePassword.textContent = "Show";
    }

});


// Show or hide confirm password
toggleConfirm.addEventListener("click", function() {

    if (confirmInput.type === "password") {

        confirmInput.type = "text";
        toggleConfirm.textContent = "Hide";

    } else {

        confirmInput.type = "password";
        toggleConfirm.textContent = "Show";
    }

});


// Check whether passwords match
function updatePasswordMatch() {

    const password = passwordInput.value;
    const confirmPassword = confirmInput.value;

    matchMessage.className = "";

    if (confirmPassword.length === 0) {

        matchMessage.textContent = "";

    } else if (password === confirmPassword) {

        matchMessage.textContent = "✓ Passwords Match";
        matchMessage.classList.add("match-success");

    } else {

        matchMessage.textContent = "✗ Passwords Do Not Match";
        matchMessage.classList.add("match-error");
    }
}


// Listen for password changes
passwordInput.addEventListener("input", checkPasswordStrength);


// Listen for confirmation changes
confirmInput.addEventListener("input", updatePasswordMatch);


// Reset all fields
resetButton.addEventListener("click", function() {

    passwordInput.value = "";
    confirmInput.value = "";

    // Reset visibility
    passwordInput.type = "password";
    confirmInput.type = "password";

    togglePassword.textContent = "Show";
    toggleConfirm.textContent = "Show";

    // Reset checklist
    for (const key in requirements) {

        requirements[key].classList.remove("valid");

        requirements[key].querySelector(".check").textContent = "○";
    }

    // Reset strength indicator
    strengthText.textContent = "Not Entered";
    strengthText.style.color = "#aaa6bd";

    strengthFill.style.width = "0%";
    strengthFill.style.background = "#77718b";

    strengthMessage.textContent =
        "Enter a password to check its strength.";

    matchMessage.textContent = "";
    matchMessage.className = "";

    passwordInput.focus();
});
