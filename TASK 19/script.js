
const expenseForm = document.getElementById("expenseForm");

const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseCategory = document.getElementById("expenseCategory");
const expenseDate = document.getElementById("expenseDate");

const expenseList = document.getElementById("expenseList");
const categoryFilter = document.getElementById("categoryFilter");

const totalExpenses = document.getElementById("totalExpenses");
const highestExpense = document.getElementById("highestExpense");
const highestName = document.getElementById("highestName");

const budgetInput = document.getElementById("budgetInput");
const setBudgetButton = document.getElementById("setBudgetButton");

const remainingBudget = document.getElementById("remainingBudget");
const budgetProgress = document.getElementById("budgetProgress");
const budgetPercentage = document.getElementById("budgetPercentage");
const budgetMessage = document.getElementById("budgetMessage");

const formMessage = document.getElementById("formMessage");


// Default monthly budget
let monthlyBudget = Number(localStorage.getItem("monthlyBudget")) || 10000;

// Load saved expenses
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];


// Category icons
const categoryIcons = {
    Food: "🍔",
    Travel: "🚗",
    Shopping: "🛍️",
    Other: "📦"
};


// Format money in Indian Rupees
function formatMoney(amount) {
    return amount.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2
    });
}


// Save data to localStorage
function saveData() {

    localStorage.setItem("expenses", JSON.stringify(expenses));

    localStorage.setItem("monthlyBudget", monthlyBudget);
}


// Get expenses belonging to the current month
function getCurrentMonthExpenses() {

    const now = new Date();

    return expenses.filter(expense => {

        const expenseDate = new Date(expense.date + "T12:00:00");

        return (
            expenseDate.getMonth() === now.getMonth() &&
            expenseDate.getFullYear() === now.getFullYear()
        );

    });
}


// Add a new expense
expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;
    const date = expenseDate.value;

    if (!name || !Number.isFinite(amount) || amount <= 0 || !date) {

        formMessage.textContent = "Please enter valid expense details.";
        return;
    }

    const newExpense = {
        id: Date.now(),
        name: name,
        amount: amount,
        category: category,
        date: date
    };

    expenses.unshift(newExpense);

    saveData();

    renderExpenses();
    updateSummary();

    expenseForm.reset();

    // Set today's date again
    setTodayDate();

    formMessage.textContent = "";
});


// Display expenses
function renderExpenses() {

    const selectedCategory = categoryFilter.value;

    const filteredExpenses = expenses.filter(expense => {

        return (
            selectedCategory === "All" ||
            expense.category === selectedCategory
        );

    });

    expenseList.innerHTML = "";

    if (filteredExpenses.length === 0) {

        expenseList.innerHTML = `
            <div class="empty-state">
                <span>📭</span>
                <p>No expenses found.</p>
                <small>Try another category or add a new expense.</small>
            </div>
        `;

        return;
    }

    filteredExpenses.forEach(expense => {

        const item = document.createElement("div");

        item.className = "expense-item";

        const info = document.createElement("div");
        info.className = "expense-info";

        const icon = document.createElement("div");
        icon.className = "category-icon";
        icon.textContent = categoryIcons[expense.category] || "📦";

        const details = document.createElement("div");
        details.className = "expense-details";

        const title = document.createElement("h3");
        title.textContent = expense.name;

        const description = document.createElement("p");
        description.textContent =
            `${expense.category} • ${expense.date}`;

        details.appendChild(title);
        details.appendChild(description);

        info.appendChild(icon);
        info.appendChild(details);

        const actions = document.createElement("div");
        actions.className = "expense-actions";

        const amount = document.createElement("span");
        amount.className = "expense-amount";
        amount.textContent = formatMoney(expense.amount);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteExpense(expense.id);
        });

        actions.appendChild(amount);
        actions.appendChild(deleteButton);

        item.appendChild(info);
        item.appendChild(actions);

        expenseList.appendChild(item);

    });

}


// Delete an expense
function deleteExpense(id) {

    expenses = expenses.filter(expense => expense.id !== id);

    saveData();

    renderExpenses();
    updateSummary();
}


// Update dashboard summary
function updateSummary() {

    // All-time total
    const total = expenses.reduce((sum, expense) => {
        return sum + expense.amount;
    }, 0);

    totalExpenses.textContent = formatMoney(total);

    // Highest expense
    if (expenses.length > 0) {

        const highest = expenses.reduce((max, expense) => {
            return expense.amount > max.amount ? expense : max;
        });

        highestExpense.textContent = formatMoney(highest.amount);
        highestName.textContent = highest.name;

    } else {

        highestExpense.textContent = formatMoney(0);
        highestName.textContent = "No expenses yet";
    }

    // Current month's total
    const monthlyTotal = getCurrentMonthExpenses().reduce(
        (sum, expense) => sum + expense.amount,
        0
    );

    // Remaining monthly budget
    const remaining = monthlyBudget - monthlyTotal;

    remainingBudget.textContent = formatMoney(remaining);

    if (remaining < 0) {
        remainingBudget.style.color = "#fca5a5";
    } else {
        remainingBudget.style.color = "#86efac";
    }

    // Budget percentage
    const percentage = monthlyBudget > 0
        ? (monthlyTotal / monthlyBudget) * 100
        : 0;

    budgetPercentage.textContent = Math.round(percentage) + "%";

    budgetProgress.style.width = Math.min(percentage, 100) + "%";

    // Budget messages and colors
    if (percentage >= 100) {

        budgetProgress.style.background = "#ef4444";
        budgetMessage.textContent = "⚠️ You have exceeded your monthly budget!";
        budgetMessage.style.color = "#fca5a5";

    } else if (percentage >= 80) {

        budgetProgress.style.background = "#f59e0b";
        budgetMessage.textContent = "⚠️ You are close to your monthly budget!";
        budgetMessage.style.color = "#fbbf24";

    } else {

        budgetProgress.style.background =
            "linear-gradient(90deg, #9333ea, #c084fc)";

        budgetMessage.textContent = "✓ You are within your monthly budget.";
        budgetMessage.style.color = "#86efac";
    }
}


// Set monthly budget
setBudgetButton.addEventListener("click", function() {

    const value = Number(budgetInput.value);

    if (!Number.isFinite(value) || value <= 0) {

        budgetMessage.textContent = "Please enter a valid budget.";
        budgetMessage.style.color = "#fca5a5";
        return;
    }

    monthlyBudget = value;

    saveData();
    updateSummary();

    budgetInput.value = "";
});


// Filter by category
categoryFilter.addEventListener("change", renderExpenses);


// Set today's date
function setTodayDate() {

    const today = new Date();
    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    expenseDate.value = localDate;
}


// Initial application setup
function initializeApp() {

    setTodayDate();

    budgetInput.value = monthlyBudget;

    renderExpenses();
    updateSummary();
}


// Start application
initializeApp();
