const tasks = [];

const TASK_TYPES = {
  quick: { xp: 10 },
  main: { xp: 20 },
  focus: { xp: 40 },
};
const DAY_MS = 86400000;
const DAILY_QUEST_TARGET = 3;
const DAILY_QUEST_BONUS_XP = 30;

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

function getDateKey(value = new Date()) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateKey(key) {
  if (typeof key !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date;
}

function getDayDiff(fromKey, toKey) {
  const from = parseDateKey(fromKey);
  const to = parseDateKey(toKey);
  if (!from || !to) return null;
  return Math.round((to.getTime() - from.getTime()) / DAY_MS);
}

function getStreakStatus(streak, referenceDate = new Date()) {
  const count = Math.max(0, Math.floor(Number(streak && streak.count) || 0));
  const lastCompletedDate = parseDateKey(streak && streak.lastCompletedDate) ? streak.lastCompletedDate : null;
  if (!count || !lastCompletedDate) {
    return { count: 0, lastCompletedDate: null, isActiveToday: false };
  }
  const todayKey = getDateKey(referenceDate);
  const diff = getDayDiff(lastCompletedDate, todayKey);
  if (diff === 0) return { count, lastCompletedDate, isActiveToday: true };
  if (diff === 1) return { count, lastCompletedDate, isActiveToday: false };
  return { count: 0, lastCompletedDate: null, isActiveToday: false };
}

function recordCompletion(streak, referenceDate = new Date()) {
  const todayKey = getDateKey(referenceDate);
  const current = getStreakStatus(streak, referenceDate);
  if (current.lastCompletedDate === todayKey) {
    return { count: current.count, lastCompletedDate: current.lastCompletedDate };
  }
  if (current.lastCompletedDate && getDayDiff(current.lastCompletedDate, todayKey) === 1) {
    return { count: current.count + 1, lastCompletedDate: todayKey };
  }
  return { count: 1, lastCompletedDate: todayKey };
}

function getDailyQuestStatus(quest, referenceDate = new Date()) {
  const todayKey = getDateKey(referenceDate);
  const rawDate = parseDateKey(quest && quest.date) ? quest.date : null;
  const completedCount = Math.max(0, Math.floor(Number(quest && quest.completedCount) || 0));
  const claimed = Boolean(quest && quest.claimed);
  if (rawDate !== todayKey) {
    return {
      date: todayKey,
      completedCount: 0,
      target: DAILY_QUEST_TARGET,
      bonusXp: DAILY_QUEST_BONUS_XP,
      claimed: false,
      isComplete: false,
    };
  }
  const safeCount = Math.min(DAILY_QUEST_TARGET, completedCount);
  const isComplete = safeCount >= DAILY_QUEST_TARGET;
  return {
    date: todayKey,
    completedCount: safeCount,
    target: DAILY_QUEST_TARGET,
    bonusXp: DAILY_QUEST_BONUS_XP,
    claimed: claimed && isComplete,
    isComplete,
  };
}

function recordDailyQuestProgress(quest, referenceDate = new Date()) {
  const current = getDailyQuestStatus(quest, referenceDate);
  const next = { ...current };
  if (next.completedCount < next.target) {
    next.completedCount += 1;
  }
  let bonusAwarded = 0;
  if (!next.claimed && next.completedCount >= next.target) {
    next.claimed = true;
    bonusAwarded = DAILY_QUEST_BONUS_XP;
  }
  next.isComplete = next.completedCount >= next.target;
  return { quest: next, bonusAwarded };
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
    completedAt: null,
    scheduledAt,
    difficulty,
    xp: TASK_TYPES[difficulty].xp,
  };

  tasks.unshift(task);
  return { task };
}

function completeTask(id, options = {}) {
  const task = tasks.find((item) => item.id === id);
  if (!task) {
    return { error: "Task not found" };
  }

  if (!task.completed) {
    task.completed = true;
    const completedDate = options.completedAt ? new Date(options.completedAt) : new Date();
    task.completedAt = Number.isNaN(completedDate.getTime()) ? new Date().toISOString() : completedDate.toISOString();
  }

  return { task };
}

module.exports = {
  listTasks,
  createTask,
  completeTask,
  getStreakStatus,
  recordCompletion,
  getDailyQuestStatus,
  recordDailyQuestProgress,
  DAILY_QUEST_TARGET,
  DAILY_QUEST_BONUS_XP,
};
