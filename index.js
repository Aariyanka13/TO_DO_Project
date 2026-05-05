

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");


//filter button
const allBtn = document.getElementById("allBtn");
const pendingBtn = document.getElementById("pendingBtn");
const doneBtn = document.getElementById("doneBtn");

//Load data from localstorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

//Tasks display
function renderTask(filter = "all"){
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        if(filter === "pending" && task.completed) return;
        if(filter ==="done" && !task.completed) return;

        const li = document.createElement("li");
        if(task.completed)li.classList.add("completed");

        const span = document.createElement("span");
        span.textContent = task.text;

        //complete toggle
        span.addEventListener("click", () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTask(filter);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "x";
        deleteBtn.classList.add("delete-btn");

        //delete task
        deleteBtn.addEventListener("click",() => {
            tasks.splice(index, 1);
            saveTasks();
            renderTask(filter);
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}
function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

//add task
addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();

    //Error message show
    if (text === "") {
        errorMsg.textContent = "Please add your task!";

        //error msg showing time
        setTimeout(() => {
            errorMsg.textContent = "";
        }, 2000);
        return;
    }
        
    errorMsg.textContent = "";

    tasks.push({
        text: text,
        completed: false
    });
    
    saveTasks();
    renderTask();
    taskInput.value = "";
});

//Enter key support
taskInput.addEventListener("keypress", (e) => {
    if(e.key === "Enter")addBtn.click();
});

//filters
allBtn.addEventListener("click", () => renderTask("all"));
pendingBtn.addEventListener("click", () => renderTask("pending"));
doneBtn.addEventListener("click", () => renderTask("done"));

//load on start
renderTask();
