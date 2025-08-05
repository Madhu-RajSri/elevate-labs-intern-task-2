// Get DOM elements
const addBtn = document.getElementById("add-btn");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

// Add task when button clicked
addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const listItem = document.createElement("li");
  listItem.className = "task-item";

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = taskText;

  // Toggle complete
  span.addEventListener("click", () => {
    span.classList.toggle("completed");
  });

  // Remove button
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Delete";
  removeBtn.className = "remove-btn";
  removeBtn.addEventListener("click", () => {
    taskList.removeChild(listItem);
  });

  listItem.appendChild(span);
  listItem.appendChild(removeBtn);
  taskList.appendChild(listItem);

  taskInput.value = "";
  taskInput.focus();
});
