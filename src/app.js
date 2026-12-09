const STORAGE_KEY = "gamit-data";
const SOUND_PREF_KEY = "gamit-sound-enabled";
const POINTS_PER_TASK = 10;
const POINTS_PER_LEVEL = 100;
const REMINDER_CHECK_MS = 15000;

let tasks = [];
let points = 0;
let level = 1;
let soundEnabled = false;
let audioContext = null;
let reminderIntervalId = null;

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
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function addTask(title, scheduledAt) {
  const trimmedTitle = title.trim();
  if (!trimmedTitle) return;

  const newTask = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
    title: trimmedTitle,
    completed: false,
    scheduledAt: scheduledAt || null,
    remindedAt: null,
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
  // Dipanggil dari aksi user (submit task terjadwal) agar prompt notifikasi muncul alami.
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
  const body = when ? `Waktunya: ${when}` : "Waktunya mengerjakan task ini.";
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
  const message = `Waktunya: ${task.title}${when ? ` (${when})` : ""}`;
  showAlarmBanner(message);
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

function render() {
  const pointsValue = document.getElementById("points-value");
  const levelValue = document.getElementById("level-value");
  const xpFill = document.getElementById("xp-fill");
  const xpText = document.getElementById("xp-text");
  const taskList = document.getElementById("task-list");
  const emptyState = document.getElementById("empty-state");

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
    xpText.textContent = `${currentLevelPoints}/${POINTS_PER_LEVEL} XP • ${pointsToNextLevel} poin lagi ke level ${level + 1}`;
  }

  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-item";

    const main = document.createElement("div");
    main.className = "task-main";

    const title = document.createElement("span");
    title.className = "task-title" + (task.completed ? " completed" : "");
    title.textContent = task.title;
    main.append(title);

    const scheduleText = formatScheduledAt(task.scheduledAt);
    if (scheduleText) {
      const meta = document.createElement("div");
      const dueTime = new Date(task.scheduledAt).getTime();
      const isDue = !task.completed && !Number.isNaN(dueTime) && dueTime <= Date.now();
      meta.className = "task-meta" + (isDue ? " due" : "");
      if (task.remindedAt) {
        meta.textContent = `Dijadwalkan: ${scheduleText} (pengingat sudah dikirim)`;
      } else if (isDue) {
        meta.textContent = `Dijadwalkan: ${scheduleText} (waktunya tiba)`;
      } else {
        meta.textContent = `Dijadwalkan: ${scheduleText}`;
      }
      main.append(meta);
    }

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

  addTask(input.value, scheduledAt);
  input.value = "";
  if (mode === "scheduled") {
    dateInput.value = "";
    timeInput.value = "";
  }
  input.focus();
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
  loadData();
  restoreSoundPreference();

  const form = document.getElementById("task-form");
  form.addEventListener("submit", handleAddTask);

  const modeInputs = document.querySelectorAll('input[name="add-mode"]');
  modeInputs.forEach((input) => input.addEventListener("change", updateScheduleFields));

  updateScheduleFields();
  render();
  startReminderLoop();
  checkDueReminders();
}

document.addEventListener("DOMContentLoaded", init);
