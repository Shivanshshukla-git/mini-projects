const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const clearBtn = document.querySelector("#clearBtn");
const taskList = document.querySelector("#taskList");

function saveTasks() {
    const tasks = [];

    taskList.querySelectorAll("li").forEach(li => {
    tasks.push({
        text: li.querySelector("span").textContent,
        completed: li.querySelector("input").checked
    });
    });

    localStorage.setItem("todoApp:todos", JSON.stringify(tasks));
}

function createTaskElement(text, completed = false) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = completed;

    const span = document.createElement("span");
    span.textContent = text;

    if (completed) {
    span.style.textDecoration = "line-through";
    span.style.color = "#888";
    }

    checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
        span.style.textDecoration = "line-through";
        span.style.color = "#888";
    } else {
        span.style.textDecoration = "none";
        span.style.color = "";
    }
    saveTasks();
    });

    li.append(checkbox, span);
    return li;
}

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") {
        alert("Please type a task first!");
        return;
    }

    const taskElement = createTaskElement(text);
    taskList.append(taskElement);
    taskInput.value = "";
    saveTasks();
}

function loadTasks() {
    const saved = localStorage.getItem("todoApp:todos");
    if (!saved) return;

    const tasks = JSON.parse(saved);
    tasks.forEach(task => {
        const taskElement = createTaskElement(task.text, task.completed);
        taskList.append(taskElement);
    });
}

clearBtn.addEventListener("click", () => {
    const hasUnfinished = [...taskList.querySelectorAll("input")].some(box => !box.checked);

    if (hasUnfinished) {
        const confirmClear = confirm("You still have unfinished tasks. Clear all?");
        if (!confirmClear) return;
    }

    taskList.innerHTML = "";
    saveTasks();
});

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
});

loadTasks();