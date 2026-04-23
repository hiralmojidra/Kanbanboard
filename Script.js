let tasks = {
  todo: [],
  inprogress: [],
  done: []
};

// Add Task
function addTask() {
  const input = document.getElementById("taskInput");
  const value = input.value.trim();

  if (value === "") return;

  tasks.todo.push(value);
  input.value = "";
  renderTasks();
}

// Move Task
function moveTask(from, to, index) {
  const task = tasks[from][index];
  tasks[from].splice(index, 1);
  tasks[to].push(task);
  renderTasks();
}

// Render Tasks
function renderTasks() {
  renderColumn("todo", "todoTasks");
  renderColumn("inprogress", "inprogressTasks");
  renderColumn("done", "doneTasks");
}

// Render Individual Column
function renderColumn(type, elementId) {
  const container = document.getElementById(elementId);
  container.innerHTML = "";

  tasks[type].forEach((task, index) => {
    const div = document.createElement("div");
    div.className = "task";

    div.innerHTML = `
      <div>${task}</div>
      <div class="task-buttons">
        ${type !== "todo" ? `<button class="move-left" onclick="moveTask('${type}','todo',${index})">←</button>` : ""}
        ${type !== "done" ? `<button class="move-right" onclick="moveTask('${type}','${type === "todo" ? "inprogress" : "done"}',${index})">→</button>` : ""}
      </div>
    `;

    container.appendChild(div);
  });
}

// Initial Render
renderTasks();
