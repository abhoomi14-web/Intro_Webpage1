
// Selecting HTML elements

const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const errorMessage = document.getElementById("errorMessage");
const taskCount = document.getElementById("taskCount");


// Function to update task count

function updateTaskCount() {

    const totalTasks = taskList.children.length;

    taskCount.innerText = totalTasks + " tasks";

}


// Function to add a new task

function addTask() {

    const taskValue = taskInput.value.trim();

    // Check if input is empty

    if (taskValue === "") {

        errorMessage.innerText = "Please enter a task!";

        return;

    }

    errorMessage.innerText = "";


    // Create a new list item

    const li = document.createElement("li");

    li.classList.add("task-item");


    // Create task text

    const span = document.createElement("span");

    span.innerText = taskValue;

    span.classList.add("task-text");


    // Create complete button

    const completeButton = document.createElement("button");

    completeButton.innerText = "Complete";


    // Mark task as completed

    completeButton.addEventListener("click", function() {

        li.classList.toggle("completed");

    });


    // Create delete button

    const deleteButton = document.createElement("button");

    deleteButton.innerText = "Delete";

    deleteButton.classList.add("delete-button");


    // Delete task

    deleteButton.addEventListener("click", function() {

        li.remove();

        updateTaskCount();

    });


    // Add elements to list item

    li.appendChild(span);

    li.appendChild(completeButton);

    li.appendChild(deleteButton);


    // Add task to webpage

    taskList.appendChild(li);


    // Clear input field

    taskInput.value = "";


    // Update task count

    updateTaskCount();

}


// Add task when button is clicked

addButton.addEventListener("click", addTask);


// Add task when Enter key is pressed

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});
