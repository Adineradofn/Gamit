const tasks = [];

const TASK_TYPES = {
  quick: { xp: 10 },
  main: { xp: 20 },
  focus: { xp: 40 },
};

function listTasks() {
  return tasks;
}

function buildScheduledAt(dateValue, timeValue) {
  if (!dateValue || !timeValue) return null;
  const date = new Date(`${dateValue}T${timeValue}`);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

function normalizeDifficulty(value) {
  return Object.prototype.hasOwnProperty.call(TASK_TYPES, value) ? value : "quick";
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

  const difficulty = normalizeDifficulty(options && options.difficulty);

  const task = {
    id: Date.now().toString(),
    title: trimmedTitle,
    completed: false,
    scheduledAt,
    difficulty,
    xp: TASK_TYPES[difficulty].xp,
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
