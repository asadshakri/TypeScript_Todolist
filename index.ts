interface Task {
    id: number;
    name: string;
    dueDate: string;
    completed: boolean;
  }
  
  class TodoApp {
    private tasks: Task[] = [];
    private taskListEl: HTMLUListElement;
    private taskNameEl: HTMLInputElement;
    private dueDateEl: HTMLInputElement;
    private addTaskBtn: HTMLButtonElement;
  
    constructor() {
      this.taskListEl = document.getElementById("taskList") as HTMLUListElement;
      this.taskNameEl = document.getElementById("taskName") as HTMLInputElement;
      this.dueDateEl = document.getElementById("dueDate") as HTMLInputElement;
      this.addTaskBtn = document.getElementById("addTaskBtn") as HTMLButtonElement;
  
      this.addTaskBtn.addEventListener("click", () => this.addTask());
      this.loadTasks();
      this.renderTasks();
    }
  
    private saveTasks(): void {
      localStorage.setItem("tasks", JSON.stringify(this.tasks));
    }
  
    private loadTasks(): void {
      const stored = localStorage.getItem("tasks");
      if (stored) {
        this.tasks = JSON.parse(stored);
      }
    }
  
    private addTask(): void {
      const name = this.taskNameEl.value.trim();
      const dueDate = this.dueDateEl.value;
  
      if (!name || !dueDate) {
        alert("Please enter both task name and due date.");
        return;
      }
  
      const newTask: Task = {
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
  
    private toggleTaskCompletion(id: number): void {
      this.tasks = this.tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      );
      this.saveTasks();
      this.renderTasks();
    }
  
    private deleteTask(id: number): void {
      this.tasks = this.tasks.filter(task => task.id !== id);
      this.saveTasks();
      this.renderTasks();
    }
  
    private renderTasks(): void {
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