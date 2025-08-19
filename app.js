const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");

let tasks = [];

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task" + (task.completed ? " completed" : "");

    const infoDiv = document.createElement("div");
    infoDiv.className = "task-info";

    const titleSpan = document.createElement("span");
    titleSpan.className = "title";
    titleSpan.textContent = task.title;

    const dateSpan = document.createElement("span");
    dateSpan.className = "date";
    if (task.date) {
      dateSpan.textContent = "⏰ " + new Date(task.date).toLocaleString();
    }

    infoDiv.appendChild(titleSpan);
    if (task.date) infoDiv.appendChild(dateSpan);

    const actionsDiv = document.createElement("div");
    actionsDiv.className = "actions";

    const completeBtn = document.createElement("button");
    completeBtn.textContent = task.completed ? "Undo" : "Done";
    completeBtn.className = "action";
    completeBtn.onclick = () => toggleComplete(index);

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "action";
    editBtn.onclick = () => editTask(index);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "action";
    deleteBtn.onclick = () => deleteTask(index);

    actionsDiv.appendChild(completeBtn);
    actionsDiv.appendChild(editBtn);
    actionsDiv.appendChild(deleteBtn);

    li.appendChild(infoDiv);
    li.appendChild(actionsDiv);

    taskList.appendChild(li);
  });
}

function addTask(title, date) {
  tasks.push({ title, date, completed: false });
  renderTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function editTask(index) {
  const newTitle = prompt("Edit task:", tasks[index].title);
  if (newTitle !== null && newTitle.trim() !== "") {
    tasks[index].title = newTitle.trim();
    renderTasks();
  }
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = taskInput.value.trim();
  const date = taskDate.value;
  if (title) {
    addTask(title, date);
    taskInput.value = "";
    taskDate.value = "";
  }
});

// Initial render
renderTasks();
