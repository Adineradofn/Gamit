const STORAGE_KEY = "gamit-data";
const POINTS_PER_TASK = 10;
const POINTS_PER_LEVEL = 100;

let tasks = [];
let points = 0;
let level = 1;

function loadData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;

  try {
    const data = JSON.parse(raw);
    tasks = Array.isArray(data.tasks) ? data.tasks : [];
    points = Number(data.points) || 0;
    level = calculateLevel(points);
  } catch (error) {
    tasks = [];
    points = 0;
    level = 1;
  }
}

function saveData() {
  const data = { tasks, points, level };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function calculateLevel(totalPoints) {
  return Math.floor(totalPoints / POINTS_PER_LEVEL) + 1;
}

function addTask(title) {
  const trimmedTitle = title.trim();
  if (!trimmedTitle) return;

  const newTask = {
    id: Date.now().toString(),
    title: trimmedTitle,
    completed: false,
  };

  tasks.unshift(newTask);
  saveData();
  render();
}

function completeTask(id) {
  const task = tasks.find((item) => item.id === id);
  if (!task || task.completed) return;

  task.completed = true;
  points += POINTS_PER_TASK;
  level = calculateLevel(points);
  saveData();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((item) => item.id !== id);
  saveData();
  render();
}

function render() {
  const pointsValue = document.getElementById("points-value");
  const levelValue = document.getElementById("level-value");
  const taskList = document.getElementById("task-list");
  const emptyState = document.getElementById("empty-state");

  pointsValue.textContent = String(points);
  levelValue.textContent = String(level);
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-item";

    const title = document.createElement("span");
    title.className = "task-title" + (task.completed ? " completed" : "");
    title.textContent = task.title;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const completeButton = document.createElement("button");
    completeButton.className = "btn-complete";
    completeButton.textContent = task.completed ? "Selesai" : "Selesaikan";
    completeButton.disabled = task.completed;
    completeButton.addEventListener("click", () => completeTask(task.id));

    const deleteButton = document.createElement("button");
    deleteButton.className = "btn-delete";
    deleteButton.textContent = "Hapus";
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    actions.append(completeButton, deleteButton);
    item.append(title, actions);
    taskList.append(item);
  });

  emptyState.classList.toggle("hidden", tasks.length > 0);
}

function handleAddTask(event) {
  event.preventDefault();
  const input = document.getElementById("task-title");
  addTask(input.value);
  input.value = "";
  input.focus();
}

function init() {
  loadData();
  const form = document.getElementById("task-form");
  form.addEventListener("submit", handleAddTask);
  render();
}

document.addEventListener("DOMContentLoaded", init);