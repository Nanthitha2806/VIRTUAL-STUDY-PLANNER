// Virtual Study Planner
// JavaScript file

console.log("Virtual Study Planner Loaded Successfully!");
// ================= TASK MANAGER =================

function addTask() {

    // Get input value
    let taskInput = document.getElementById("taskInput");

    let taskText = taskInput.value.trim();


    // Check empty task
    if (taskText === "") {

        alert("Please enter a study task!");

        return;
    }


    // Create new list item
    let taskItem = document.createElement("li");

    taskItem.className =
        "list-group-item d-flex justify-content-between align-items-center";


    // Task text
    taskItem.innerHTML = `
        <span>
            📚 ${taskText}
        </span>

        <div>

            <button
                class="btn btn-sm btn-success me-2"
                onclick="completeTask(this)">
                ✓
            </button>

            <button
                class="btn btn-sm btn-danger"
                onclick="deleteTask(this)">
                🗑
            </button>

        </div>
    `;


    // Add task to list
    document
        .getElementById("taskList")
        .appendChild(taskItem);


    // Clear input
    taskInput.value = "";


    // Hide empty message
    document
        .getElementById("emptyMessage")
        .style.display = "none";
}


// ================= COMPLETE TASK =================

function completeTask(button) {

    let taskItem = button.closest("li");

    let taskText =
        taskItem.querySelector("span");


    taskText.style.textDecoration =
        "line-through";

    taskText.style.color =
        "green";


    button.disabled = true;

}


// ================= DELETE TASK =================

function deleteTask(button) {

    let taskItem = button.closest("li");

    taskItem.remove();


    // Check if no tasks remain

    let taskList =
        document.getElementById("taskList");

    if (taskList.children.length === 0) {

        document
            .getElementById("emptyMessage")
            .style.display = "block";
    }

}
// ================= STUDY TIMER =================

let timerSeconds = 25 * 60;

let timerInterval = null;


// Timer Display

function updateTimerDisplay() {

    let minutes =
        Math.floor(timerSeconds / 60);

    let seconds =
        timerSeconds % 60;


    minutes =
        String(minutes).padStart(2, "0");

    seconds =
        String(seconds).padStart(2, "0");


    document.getElementById("timerDisplay")
        .innerText = `${minutes}:${seconds}`;
}


// Start Timer

document.getElementById("startTimer")
    .addEventListener("click", function () {

        if (timerInterval !== null) {
            return;
        }


        timerInterval = setInterval(function () {

            if (timerSeconds > 0) {

                timerSeconds--;

                updateTimerDisplay();

            } else {

                clearInterval(timerInterval);

                timerInterval = null;

                alert("🎉 Study session completed!");

            }

        }, 1000);

    });


// Pause Timer

document.getElementById("pauseTimer")
    .addEventListener("click", function () {

        clearInterval(timerInterval);

        timerInterval = null;

    });


// Reset Timer

document.getElementById("resetTimer")
    .addEventListener("click", function () {

        clearInterval(timerInterval);

        timerInterval = null;

        timerSeconds = 25 * 60;

        updateTimerDisplay();

    });


// Initial Display

updateTimerDisplay();