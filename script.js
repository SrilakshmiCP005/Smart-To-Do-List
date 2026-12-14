const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const count = document.getElementById("task-count");

let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
let filter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    list.innerHTML = "";

    const filtered = tasks.filter(task => {
        if (filter === "pending") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    filtered.forEach(task => {
        const li = document.createElement("li");

        const check = document.createElement("input");
        check.type = "checkbox";
        check.checked = task.completed;

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) span.className = "completed";

        check.addEventListener("change", () => {
            task.completed = check.checked;
            saveTasks();
            displayTasks();
        });

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.className = "edit";

        edit.addEventListener("click", () => {
            const updated = prompt("Edit task:", task.text);

            if (updated !== null && updated.trim()) {
                task.text = updated.trim();
                saveTasks();
                displayTasks();
            }
        });

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.className = "delete";

        del.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            displayTasks();
        });

        li.append(check, span, edit, del);
        list.appendChild(li);
    });

    const pending = tasks.filter(t => !t.completed).length;
    count.textContent = `${pending} pending | ${tasks.length} total tasks`;
}

form.addEventListener("submit", event => {
    event.preventDefault();

    const text = input.value.trim();
    if (!text) return;

    tasks.push({
        id: Date.now() + Math.random(),
        text,
        completed: false
    });

    input.value = "";
    saveTasks();
    displayTasks();
});

document.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
        filter = button.dataset.filter;
        displayTasks();
    });
});

displayTasks();