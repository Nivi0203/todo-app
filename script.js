// get elements
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// load saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// show tasks when page loads
renderTasks();


// when Add button clicked
addBtn.addEventListener("click", function () {

    const text = input.value.trim();

    if (text === "") return;

    tasks.push(text);

    input.value = "";

    saveTasks();
    renderTasks();
});


// function to display tasks
function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function (task, index) {

        const li = document.createElement("li");

        li.innerHTML = `
            ${task}
            <button onclick="deleteTask(${index})">Delete</button>
            <button onclick="completeTask(this)">Done</button>
        `;

        taskList.appendChild(li);
    });
}


// delete task
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}


// mark complete
function completeTask(button) {
    button.parentElement.classList.toggle("done");
}


// save to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
