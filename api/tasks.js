const tasks = [];

function listTasks() {
  return tasks;
}

function buildScheduledAt(dateValue, timeValue) {
  if (!dateValue || !timeValue) return null;
  const date = new Date(`${dateValue}T${timeValue}`);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

function createTask(title, options = {}) {
  const trimmedTitle = String(title || "").trim();
  if (!trimmedTitle) {
    return { error: "Title is required" };
  }

  let scheduledAt = null;
  if (options && (options.date || options.time)) {
    scheduledAt = buildScheduledAt(options.date, options.time);
    if (!scheduledAt) {
      return { error: "Invalid schedule date/time" };
    }
  } else if (options && options.scheduledAt) {
    const parsed = new Date(options.scheduledAt);
    if (Number.isNaN(parsed.getTime())) {
      return { error: "Invalid scheduledAt" };
    }
    scheduledAt = parsed.toISOString();
  }

  const task = {
    id: Date.now().toString(),
    title: trimmedTitle,
    completed: false,
    scheduledAt,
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
