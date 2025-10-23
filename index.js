class TodoApp {
    tasks = [];
    taskListEl;
    taskNameEl;
    dueDateEl;
    addTaskBtn;
    constructor() {
        this.taskListEl = document.getElementById("taskList");
        this.taskNameEl = document.getElementById("taskName");
        this.dueDateEl = document.getElementById("dueDate");
        this.addTaskBtn = document.getElementById("addTaskBtn");
        this.addTaskBtn.addEventListener("click", () => this.addTask());
        this.loadTasks();
        this.renderTasks();
    }
    saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(this.tasks));
    }
    loadTasks() {
        const stored = localStorage.getItem("tasks");
        if (stored) {
            this.tasks = JSON.parse(stored);
        }
    }
    addTask() {
        const name = this.taskNameEl.value.trim();
        const dueDate = this.dueDateEl.value;
        if (!name || !dueDate) {
            alert("Please enter both task name and due date.");
            return;
        }
        const newTask = {
            id: Date.now(),
            name,
            dueDate,
            completed: false,
        };
        this.tasks.push(newTask);
        this.saveTasks();
        this.renderTasks();
        this.taskNameEl.value = "";
        this.dueDateEl.value = "";
    }
    toggleTaskCompletion(id) {
        this.tasks = this.tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task);
        this.saveTasks();
        this.renderTasks();
    }
    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
        this.renderTasks();
    }
    renderTasks() {
        this.taskListEl.innerHTML = "";
        this.tasks.forEach(task => {
            const li = document.createElement("li");
            li.className = `task-item ${task.completed ? "completed" : ""}`;
            const label = document.createElement("span");
            label.textContent = `${task.name} (Due: ${task.dueDate})`;
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.completed;
            checkbox.addEventListener("change", () => this.toggleTaskCompletion(task.id));
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.addEventListener("click", () => this.deleteTask(task.id));
            li.appendChild(checkbox);
            li.appendChild(label);
            li.appendChild(deleteBtn);
            this.taskListEl.appendChild(li);
        });
    }
}
document.addEventListener("DOMContentLoaded", () => {
    new TodoApp();
});
export {};
//# sourceMappingURL=index.js.map