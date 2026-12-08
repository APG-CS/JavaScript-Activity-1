const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const count = document.getElementById("todo-count");

let currentFilter = "all";

let todos = [
    { text: "JavaScript Activity 1", subject: "Web Development", type: "Laboratory Activity", completed: false },
    { text: "Logic Gates Worksheet", subject: "Computer Architecture", type: "Assignment", completed: false },
    { text: "Chapter 1 Quiz", subject: "Mathematics", type: "Quiz", completed: false }
];

function setFilter(filter, btn) {
    currentFilter = filter;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderTodos();
}

function renderTodos() {
    list.innerHTML = "";

    todos.forEach((todo, index) => {
        if (currentFilter === "pending" && todo.completed) return;
        if (currentFilter === "completed" && !todo.completed) return;

        const item = document.createElement("div");
        item.className = `todo-item${todo.completed ? " completed" : ""}`;

        const label = document.createElement("label");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;
        checkbox.setAttribute("aria-label", `Mark ${todo.text} complete`);
        checkbox.addEventListener("change", () => {
            todos[index].completed = checkbox.checked;
            renderTodos();
        });

        const text = document.createElement("span");
        text.className = "task-text";
        text.textContent = `${todo.text} (${todo.subject} - ${todo.type})`;

        label.append(checkbox, text);

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-button";
        deleteButton.setAttribute("aria-label", `Delete ${todo.text}`);
        deleteButton.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 6h18"></path>
                <path d="M8 6V4h8v2"></path>
                <path d="M19 6l-1 14H6L5 6"></path>
                <path d="M10 10v6M14 10v6"></path>
            </svg>
        `;
        deleteButton.addEventListener("click", () => {
            todos.splice(index, 1);
            renderTodos();
        });

        item.append(label, deleteButton);
        list.appendChild(item);
    });

    if (list.innerHTML === "") {
        list.innerHTML = `<p style="color: rgb(238, 238, 238); text-align: center; margin: 10px 0;">No tasks found.</p>`;
    }

    const completed = todos.filter((todo) => todo.completed).length;
    const pending = todos.length - completed;
    count.textContent = `Total: ${todos.length} | Pending: ${pending} | Completed: ${completed}`;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const taskText = input.value.trim();
    const subjectText = document.getElementById("subject-input").value.trim();
    const typeText = document.getElementById("type-input").value;

    if (!taskText || !subjectText) {
        alert("Please fill out both the task and subject.");
        input.focus();
        return;
    }

    todos.push({
        text: taskText,
        subject: subjectText,
        type: typeText,
        completed: false
    });

    input.value = "";
    document.getElementById("subject-input").value = "";
    renderTodos();
    input.focus();
});

renderTodos();
