const tasks = [];

function listTasks() {
  return tasks;
}

function createTask(title) {
  const trimmedTitle = String(title || "").trim();
  if (!trimmedTitle) {
    return { error: "Title is required" };
  }

  const task = {
    id: Date.now().toString(),
    title: trimmedTitle,
    completed: false,
  };

  tasks.unshift(task);
  return { task };
}

function completeTask(id) {
  const task = tasks.find((item) => item.id === id);
  if (!task) {
    return { error: "Task not found" };
  }

  task.completed = true;
  return { task };
}

module.exports = {
  listTasks,
  createTask,
  completeTask,
};