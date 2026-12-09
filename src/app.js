const STORAGE_KEY = "gamit-data";
const SOUND_PREF_KEY = "gamit-sound-enabled";
const LANG_KEY = "gamit-lang";
const POINTS_PER_LEVEL = 100;
const REMINDER_CHECK_MS = 15000;

const TASK_TYPES = {
  quick: { xp: 10 },
  main: { xp: 20 },
  focus: { xp: 40 },
};

const I18N = {
  en: {
    pageTitle: "Gamit - Task Manager",
    subtitle: "Simple Gamified Task Management",
    language: "Language",
    points: "Points",
    level: "Level",
    xpProgress: (current, total, remaining, nextLevel) => `${current}/${total} XP • ${remaining} points to level ${nextLevel}`,
    taskPlaceholder: "Write a new task...",
    difficultyLabel: "Label / Difficulty",
    difficulty: {
      quick: "Quick",
      main: "Main",
      focus: "Focus",
    },
    addOption: "Add option:",
    direct: "Direct",
    pickTime: "Pick time",
    date: "Date",
    time: "Time",
    scheduleNote: "When you add a scheduled task, the browser will ask for notification permission for reminders.",
    add: "Add",
    taskList: "Task List",
    empty: "No tasks yet. Add your first task!",
    complete: "Complete",
    done: "Done",
    delete: "Delete",
    scheduled: "Scheduled",
    reminderSent: "reminder sent",
    itsTime: "it's time",
    reminderBody: (when) => (when ? `Time: ${when}` : "Time to do this task."),
    reminderBanner: (title, when) => `Time: ${title}${when ? ` (${when})` : ""}`,
    locale: "en-US",
  },
  id: {
    pageTitle: "Gamit - Task Manager",
    subtitle: "Manajemen Tugas Gamifikasi Sederhana",
    language: "Bahasa",
    points: "Poin",
    level: "Level",
    xpProgress: (current, total, remaining, nextLevel) => `${current}/${total} XP • ${remaining} poin lagi ke level ${nextLevel}`,
    taskPlaceholder: "Tulis task baru...",
    difficultyLabel: "Label / Tingkat Kesulitan",
    difficulty: {
      quick: "Quick",
      main: "Main",
      focus: "Fokus",
    },
    addOption: "Opsi tambah:",
    direct: "Langsung",
    pickTime: "Pilih waktu",
    date: "Hari/Tanggal",
    time: "Jam",
    scheduleNote: "Saat task terjadwal ditambah, browser akan meminta izin notifikasi untuk pengingat.",
    add: "Tambah",
    taskList: "Daftar Task",
    empty: "Belum ada task. Tambahkan task pertamamu!",
    complete: "Selesaikan",
    done: "Selesai",
    delete: "Hapus",
    scheduled: "Dijadwalkan",
    reminderSent: "pengingat sudah dikirim",
    itsTime: "waktunya tiba",
    reminderBody: (when) => (when ? `Waktunya: ${when}` : "Waktunya mengerjakan task ini."),
    reminderBanner: (title, when) => `Waktunya: ${title}${when ? ` (${when})` : ""}`,
    locale: "id-ID",
  },
};

let tasks = [];
let points = 0;
let level = 1;
let soundEnabled = false;
let audioContext = null;
let reminderIntervalId = null;
let currentLang = "en";

function t() {
  return I18N[currentLang] || I18N.en;
}

function normalizeDifficulty(value) {
  return Object.prototype.hasOwnProperty.call(TASK_TYPES, value) ? value : "quick";
}

function getTaskXp(taskOrDifficulty) {
  const difficulty = typeof taskOrDifficulty === "string"
    ? normalizeDifficulty(taskOrDifficulty)
    : normalizeDifficulty(taskOrDifficulty && taskOrDifficulty.difficulty);
  return TASK_TYPES[difficulty].xp;
}

function loadLanguage() {
  const saved = localStorage.getItem(LANG_KEY);
  currentLang = saved === "id" || saved === "en" ? saved : "en";
}

function saveLanguage() {
  localStorage.setItem(LANG_KEY, currentLang);
}

function loadData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;

  try {
    const data = JSON.parse(raw);
    tasks = Array.isArray(data.tasks) ? data.tasks.map(normalizeTask) : [];
    points = Number(data.points) || 0;
    level = calculateLevel(points);
  } catch (error) {
    tasks = [];
    points = 0;
    level = 1;
  }
}

function normalizeTask(task) {
  return {
    id: String(task && task.id ? task.id : Date.now()),
    title: String(task && task.title ? task.title : "Task"),
    completed: Boolean(task && task.completed),
    scheduledAt: typeof (task && task.scheduledAt) === "string" && task.scheduledAt ? task.scheduledAt : null,
    remindedAt: typeof (task && task.remindedAt) === "string" && task.remindedAt ? task.remindedAt : null,
    difficulty: normalizeDifficulty(task && task.difficulty),
  };
}

function saveData() {
  const data = { tasks, points, level };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function calculateLevel(totalPoints) {
  return Math.floor(totalPoints / POINTS_PER_LEVEL) + 1;
}

function getAddMode() {
  const selected = document.querySelector('input[name="add-mode"]:checked');
  return selected ? selected.value : "direct";
}

function buildScheduledAt(dateValue, timeValue) {
  if (!dateValue || !timeValue) return null;
  const date = new Date(`${dateValue}T${timeValue}`);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

function formatScheduledAt(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(t().locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function addTask(title, scheduledAt, difficulty) {
  const trimmedTitle = title.trim();
  if (!trimmedTitle) return;

  const newTask = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
    title: trimmedTitle,
    completed: false,
    scheduledAt: scheduledAt || null,
    remindedAt: null,
    difficulty: normalizeDifficulty(difficulty),
  };

  tasks.unshift(newTask);
  saveData();
  render();
  checkDueReminders();
}

function completeTask(id) {
  const task = tasks.find((item) => item.id === id);
  if (!task || task.completed) return;

  task.completed = true;
  points += getTaskXp(task);
  level = calculateLevel(points);
  saveData();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((item) => item.id !== id);
  saveData();
  render();
}

function getAudioContextConstructor() {
  return window.AudioContext || window.webkitAudioContext || null;
}

function ensureAudioContext() {
  const AudioCtx = getAudioContextConstructor();
  if (!AudioCtx) return null;
  if (!audioContext) {
    audioContext = new AudioCtx();
  }
  return audioContext;
}

async function unlockAudio() {
  const ctx = ensureAudioContext();
  if (!ctx) return null;
  if (ctx.state === "suspended") {
    await ctx.resume();
  }
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = 440;
  gain.gain.value = 0.0001;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.03);
  soundEnabled = true;
  localStorage.setItem(SOUND_PREF_KEY, "1");
  return ctx;
}

function playAlarmTone() {
  const ctx = ensureAudioContext();
  if (!ctx) return Promise.resolve(false);

  const startTone = async () => {
    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch (error) {
        return false;
      }
    }

    const now = ctx.currentTime;
    const pattern = [
      { freq: 880, start: 0.0, dur: 0.18 },
      { freq: 988, start: 0.24, dur: 0.18 },
      { freq: 784, start: 0.48, dur: 0.28 },
    ];

    pattern.forEach((note) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(note.freq, now + note.start);
      gain.gain.setValueAtTime(0.0001, now + note.start);
      gain.gain.exponentialRampToValueAtTime(0.2, now + note.start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + note.start + note.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + note.start);
      osc.stop(now + note.start + note.dur + 0.02);
    });
    return true;
  };

  return startTone();
}

function showAlarmBanner(message) {
  const banner = document.getElementById("alarm-banner");
  if (!banner) return;
  banner.textContent = message;
  banner.classList.remove("hidden");
}

async function requestNotificationPermission() {
  if (!("Notification" in window)) return "unsupported";
  if (Notification.permission === "granted" || Notification.permission === "denied") {
    return Notification.permission;
  }
  try {
    return await Notification.requestPermission();
  } catch (error) {
    return Notification.permission || "default";
  }
}

async function ensureReminderPermission() {
  await requestNotificationPermission();
  try {
    await unlockAudio();
  } catch (error) {
    soundEnabled = false;
  }
}

function restoreSoundPreference() {
  soundEnabled = localStorage.getItem(SOUND_PREF_KEY) === "1";
}

function showSystemNotification(task) {
  if (!("Notification" in window)) return false;
  if (Notification.permission !== "granted") return false;

  const when = formatScheduledAt(task.scheduledAt);
  const body = t().reminderBody(when);
  try {
    const notif = new Notification(task.title, { body, tag: `gamit-task-${task.id}` });
    notif.onclick = () => {
      window.focus();
      notif.close();
    };
    return true;
  } catch (error) {
    return false;
  }
}

function triggerTaskReminder(task) {
  task.remindedAt = new Date().toISOString();
  saveData();
  render();

  const when = formatScheduledAt(task.scheduledAt);
  showAlarmBanner(t().reminderBanner(task.title, when));
  showSystemNotification(task);
  playAlarmTone();
}

function checkDueReminders() {
  const now = Date.now();
  const dueTasks = [];

  tasks.forEach((task) => {
    if (!task.scheduledAt || task.completed || task.remindedAt) return;
    const dueTime = new Date(task.scheduledAt).getTime();
    if (Number.isNaN(dueTime)) return;
    if (dueTime <= now) {
      dueTasks.push(task);
    }
  });

  dueTasks.forEach((task) => {
    triggerTaskReminder(task);
  });
}

function applyLanguage() {
  const lang = t();
  document.documentElement.lang = currentLang;
  document.title = lang.pageTitle;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText("app-subtitle", lang.subtitle);
  setText("language-label", lang.language);
  setText("points-label", lang.points);
  setText("level-label", lang.level);
  setText("difficulty-label", lang.difficultyLabel);
  setText("add-mode-label", lang.addOption);
  setText("mode-direct-label", lang.direct);
  setText("mode-scheduled-label", lang.pickTime);
  setText("date-label", lang.date);
  setText("time-label", lang.time);
  setText("schedule-note", lang.scheduleNote);
  setText("submit-task", lang.add);
  setText("task-list-title", lang.taskList);
  setText("empty-state", lang.empty);

  const titleInput = document.getElementById("task-title");
  if (titleInput) titleInput.placeholder = lang.taskPlaceholder;

  const langSelect = document.getElementById("language-select");
  if (langSelect) langSelect.value = currentLang;

  const difficultySelect = document.getElementById("task-difficulty");
  if (difficultySelect) {
    const currentValue = normalizeDifficulty(difficultySelect.value);
    difficultySelect.innerHTML = "";
    Object.keys(TASK_TYPES).forEach((key) => {
      const option = document.createElement("option");
      option.value = key;
      option.textContent = `${lang.difficulty[key]} (+${TASK_TYPES[key].xp} XP)`;
      difficultySelect.append(option);
    });
    difficultySelect.value = currentValue;
  }
}

function render() {
  const pointsValue = document.getElementById("points-value");
  const levelValue = document.getElementById("level-value");
  const xpFill = document.getElementById("xp-fill");
  const xpText = document.getElementById("xp-text");
  const taskList = document.getElementById("task-list");
  const emptyState = document.getElementById("empty-state");
  const lang = t();

  pointsValue.textContent = String(points);
  levelValue.textContent = String(level);

  const currentLevelPoints = points % POINTS_PER_LEVEL;
  const pointsToNextLevel = POINTS_PER_LEVEL - currentLevelPoints;
  const progressPercent = (currentLevelPoints / POINTS_PER_LEVEL) * 100;
  if (xpFill) {
    xpFill.style.width = `${progressPercent}%`;
    const progressBar = xpFill.parentElement;
    if (progressBar) {
      progressBar.setAttribute("aria-valuenow", String(Math.round(progressPercent)));
    }
  }
  if (xpText) {
    xpText.textContent = lang.xpProgress(currentLevelPoints, POINTS_PER_LEVEL, pointsToNextLevel, level + 1);
  }

  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-item";

    const main = document.createElement("div");
    main.className = "task-main";

    const titleRow = document.createElement("div");
    titleRow.className = "task-title-row";

    const title = document.createElement("span");
    title.className = "task-title" + (task.completed ? " completed" : "");
    title.textContent = task.title;

    const badges = document.createElement("div");
    badges.className = "task-badges";

    const diffBadge = document.createElement("span");
    const difficulty = normalizeDifficulty(task.difficulty);
    diffBadge.className = `task-badge diff-${difficulty}`;
    diffBadge.textContent = lang.difficulty[difficulty];

    const xpBadge = document.createElement("span");
    xpBadge.className = "task-badge xp";
    xpBadge.textContent = `+${getTaskXp(difficulty)} XP`;

    badges.append(diffBadge, xpBadge);
    titleRow.append(title, badges);
    main.append(titleRow);

    const scheduleText = formatScheduledAt(task.scheduledAt);
    if (scheduleText) {
      const meta = document.createElement("div");
      const dueTime = new Date(task.scheduledAt).getTime();
      const isDue = !task.completed && !Number.isNaN(dueTime) && dueTime <= Date.now();
      meta.className = "task-meta" + (isDue ? " due" : "");
      if (task.remindedAt) {
        meta.textContent = `${lang.scheduled}: ${scheduleText} (${lang.reminderSent})`;
      } else if (isDue) {
        meta.textContent = `${lang.scheduled}: ${scheduleText} (${lang.itsTime})`;
      } else {
        meta.textContent = `${lang.scheduled}: ${scheduleText}`;
      }
      main.append(meta);
    }

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const completeButton = document.createElement("button");
    completeButton.className = "btn-complete";
    completeButton.textContent = task.completed ? lang.done : lang.complete;
    completeButton.disabled = task.completed;
    completeButton.addEventListener("click", () => completeTask(task.id));

    const deleteButton = document.createElement("button");
    deleteButton.className = "btn-delete";
    deleteButton.textContent = lang.delete;
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    actions.append(completeButton, deleteButton);
    item.append(main, actions);
    taskList.append(item);
  });

  emptyState.classList.toggle("hidden", tasks.length > 0);
}

function updateScheduleFields() {
  const mode = getAddMode();
  const scheduleFields = document.getElementById("schedule-fields");
  const dateInput = document.getElementById("task-date");
  const timeInput = document.getElementById("task-time");
  const isScheduled = mode === "scheduled";

  scheduleFields.classList.toggle("hidden", !isScheduled);
  dateInput.required = isScheduled;
  timeInput.required = isScheduled;

  if (!isScheduled) {
    dateInput.value = "";
    timeInput.value = "";
  }
}

async function handleAddTask(event) {
  event.preventDefault();
  const input = document.getElementById("task-title");
  const mode = getAddMode();
  const dateInput = document.getElementById("task-date");
  const timeInput = document.getElementById("task-time");
  const difficultySelect = document.getElementById("task-difficulty");
  const difficulty = normalizeDifficulty(difficultySelect ? difficultySelect.value : "quick");

  let scheduledAt = null;
  if (mode === "scheduled") {
    scheduledAt = buildScheduledAt(dateInput.value, timeInput.value);
    if (!scheduledAt) {
      dateInput.reportValidity();
      timeInput.reportValidity();
      return;
    }
    await ensureReminderPermission();
  }

  addTask(input.value, scheduledAt, difficulty);
  input.value = "";
  if (mode === "scheduled") {
    dateInput.value = "";
    timeInput.value = "";
  }
  input.focus();
}

function handleLanguageChange(event) {
  const value = event.target.value;
  currentLang = value === "id" ? "id" : "en";
  saveLanguage();
  applyLanguage();
  render();
}

function startReminderLoop() {
  if (reminderIntervalId) return;
  reminderIntervalId = window.setInterval(checkDueReminders, REMINDER_CHECK_MS);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      checkDueReminders();
    }
  });
}

function init() {
  loadLanguage();
  loadData();
  restoreSoundPreference();

  const form = document.getElementById("task-form");
  form.addEventListener("submit", handleAddTask);

  const modeInputs = document.querySelectorAll('input[name="add-mode"]');
  modeInputs.forEach((input) => input.addEventListener("change", updateScheduleFields));

  const langSelect = document.getElementById("language-select");
  if (langSelect) {
    langSelect.addEventListener("change", handleLanguageChange);
  }

  applyLanguage();
  updateScheduleFields();
  render();
  startReminderLoop();
  checkDueReminders();
}

document.addEventListener("DOMContentLoaded", init);
