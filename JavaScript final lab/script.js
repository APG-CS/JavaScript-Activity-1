const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const count = document.getElementById("todo-count");

let todos = [
    { text: "Task C", completed: false },
    { text: "Task B", completed: false },
    { text: "Task A", completed: false }
];

function renderTodos() {
    list.innerHTML = "";

    todos.forEach((todo, index) => {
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
        text.textContent = todo.text;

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

    const completed = todos.filter((todo) => todo.completed).length;
    count.textContent = `${completed} / ${todos.length} todos completed`;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const taskText = input.value.trim();
    if (!taskText) {
        input.focus();
        return;
    }

    todos.push({ text: taskText, completed: false });
    input.value = "";
    renderTodos();
    input.focus();
});

renderTodos();