document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("task-input");
  const addBtn = document.getElementById("add-btn");
  const taskList = document.getElementById("task-list");

  // Load saved tasks
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach(text => addTask(text));

  // Add task on button click
  addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (text) {
      addTask(text);
      taskInput.value = "";
      saveTasks();
    }
  });

  // Add task on Enter key
  taskInput.addEventListener("keypress", e => {
    if (e.key === "Enter") addBtn.click();
  });

  function addTask(text) {
    const li = document.createElement("li");
    li.setAttribute("draggable", true);

    const span = document.createElement("span");
    span.textContent = text;

    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.className = "delete-btn";
    delBtn.onclick = () => {
      li.remove();
      saveTasks();
    };

    li.appendChild(span);
    li.appendChild(delBtn);
    taskList.appendChild(li);

    // Drag events
    li.addEventListener("dragstart", () => li.classList.add("dragging"));
    li.addEventListener("dragend", () => {
      li.classList.remove("dragging");
      saveTasks();
    });
  }

  // Handle dragging
  taskList.addEventListener("dragover", e => {
    e.preventDefault();
    const dragging = document.querySelector(".dragging");
    const after = getDragAfterElement(e.clientY);
    if (after == null) {
      taskList.appendChild(dragging);
    } else {
      taskList.insertBefore(dragging, after);
    }
  });

  function getDragAfterElement(y) {
    const draggable = [...taskList.querySelectorAll("li:not(.dragging)")];
    return draggable.reduce((closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      return offset < 0 && offset > closest.offset
        ? { offset, element: child }
        : closest;
    }, { offset: Number.NEGATIVE_INFINITY }).element;
  }

  function saveTasks() {
    const tasks = [...taskList.querySelectorAll("span")].map(span => span.textContent);
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

});
function toggleDarkMode() {
  document.body.classList.toggle("dark");}

