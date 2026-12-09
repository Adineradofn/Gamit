const STORAGE_KEY = "gamit-data";
const SOUND_PREF_KEY = "gamit-sound-enabled";
const LANG_KEY = "gamit-lang";
const THEME_KEY = "gamit-theme";
const PUSH_SUB_KEY = "gamit-push-subscription";
const POINTS_PER_LEVEL = 100;
const REMINDER_CHECK_MS = 15000;
const DAY_MS = 86400000;
const DAILY_QUEST_TARGET = 3;
const DAILY_QUEST_BONUS_XP = 30;
const PUSH_PUBLIC_KEY = ""; // Set VAPID public key (base64url) from your push backend.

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
    streak: "Streak",
    dailyQuest: "Daily Quest",
    xpProgress: (current, total, remaining, nextLevel) => `${current}/${total} XP • ${remaining} points to level ${nextLevel}`,
    streakDays: (days) => `${days} day${days === 1 ? "" : "s"}`,
    streakHintActive: "Done today. Keep it up!",
    streakHintDone: (days) => `Active streak: ${days} day${days === 1 ? "" : "s"}.`,
    streakHintIdle: "Complete a task today to start your streak.",
    dailyQuestTitle: (target) => `Complete ${target} tasks today`,
    dailyQuestProgress: (done, target) => `${done}/${target} completed`,
    dailyQuestReward: (xp) => `Bonus: +${xp} XP`,
    dailyQuestClaimed: "Bonus claimed. Great job!",
    dailyQuestDone: "Target reached! Bonus added.",
    dailyQuestHint: (remaining) => `${remaining} more to claim bonus.`,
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
    scheduleNote: "On iPhone (Safari/iOS 16.4+), add Gamit to Home Screen for notifications. Background alerts need a push server (see README).",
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
    remindersTitle: "Reminders",
    reminderEnable: "Enable reminders",
    reminderTestSound: "Test sound",
    reminderChecking: "Checking notification support...",
    reminderUnsupported: "Notifications are not supported in this browser mode.",
    reminderIosInstall: "On iPhone, use Safari and Add to Home Screen, then open Gamit from the Home Screen icon to allow notifications.",
    reminderBlocked: "Notifications are blocked. Allow them in browser/iOS settings.",
    reminderReady: "Notifications are enabled. Keep Gamit open for sound alerts.",
    reminderReadyPush: "Notifications and push are enabled. Background reminders can work when your push server sends them.",
    reminderReadyNoPush: "Notifications are enabled. Background alerts need a push server (not included in this static app).",
    reminderNeedsPermission: "Tap Enable reminders to allow notifications and sound.",
    reminderPermissionDenied: "Notification permission was not granted.",
    reminderSoundUnlocked: "Sound enabled.",
    reminderSoundBlocked: "Sound couldn't start. Tap again or check silent mode.",
    reminderPushSubscribed: "Push subscription saved on this device (send it to your backend).",
    rewardsTitle: "Level rewards",
    rewardsSubtitle: "Set your own reward for any level you choose.",
    rewardLevelLabel: "At level",
    rewardTitleLabel: "Reward",
    rewardTitlePlaceholder: "e.g. Buy myself a meal",
    rewardAdd: "Add reward",
    rewardNote: "Tip: tap the Level box anytime to manage rewards. Rewards you set are personal goals.",
    rewardListTitle: "Your rewards",
    rewardEmpty: "No rewards yet. Add one for any level you want.",
    rewardDelete: "Delete",
    rewardLevelBadge: (lvl) => `Level ${lvl}`,
    rewardLocked: "Locked",
    rewardUnlocked: "Unlocked",
    rewardClaimed: "Claimed",
    rewardHintEmpty: "🎁 Tap to set level rewards",
    rewardHintCount: (unlocked, total) => `🎁 ${unlocked}/${total} rewards unlocked`,
    rewardHintReady: (count) => `🎁 ${count} reward${count === 1 ? "" : "s"} ready! Tap to view`,
    rewardUnlockedBanner: (title, lvl) => `Reward unlocked (Lv ${lvl}): ${title}`,
    rewardInvalid: "Please pick a level and a reward name.",
    locale: "en-US",
  },
  id: {
    pageTitle: "Gamit - Task Manager",
    subtitle: "Manajemen Tugas Gamifikasi Sederhana",
    language: "Bahasa",
    points: "Poin",
    level: "Level",
    streak: "Streak",
    dailyQuest: "Target Harian",
    xpProgress: (current, total, remaining, nextLevel) => `${current}/${total} XP • ${remaining} poin lagi ke level ${nextLevel}`,
    streakDays: (days) => `${days} hari`,
    streakHintActive: "Sudah selesai hari ini. Pertahankan!",
    streakHintDone: (days) => `Streak aktif: ${days} hari.`,
    streakHintIdle: "Selesaikan satu task hari ini untuk mulai streak.",
    dailyQuestTitle: (target) => `Selesaikan ${target} tugas hari ini`,
    dailyQuestProgress: (done, target) => `${done}/${target} selesai`,
    dailyQuestReward: (xp) => `Bonus: +${xp} XP`,
    dailyQuestClaimed: "Bonus sudah diklaim. Mantap!",
    dailyQuestDone: "Target tercapai! Bonus ditambahkan.",
    dailyQuestHint: (remaining) => `${remaining} lagi untuk dapat bonus.`,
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
    scheduleNote: "Di iPhone (Safari/iOS 16.4+), tambah Gamit ke Layar Utama agar notifikasi bisa diizinkan. Notif saat app tertutup butuh server push (lihat README).",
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
    remindersTitle: "Pengingat",
    reminderEnable: "Aktifkan pengingat",
    reminderTestSound: "Tes suara",
    reminderChecking: "Mengecek dukungan notifikasi...",
    reminderUnsupported: "Notifikasi tidak didukung di mode browser ini.",
    reminderIosInstall: "Di iPhone, pakai Safari lalu Tambah ke Layar Utama, lalu buka Gamit dari ikon Home Screen agar notifikasi bisa diizinkan.",
    reminderBlocked: "Notifikasi diblokir. Izinkan di pengaturan browser/iOS.",
    reminderReady: "Notifikasi aktif. Biarkan Gamit terbuka untuk alarm suara.",
    reminderReadyPush: "Notifikasi dan push aktif. Pengingat saat app tertutup bisa jalan jika server push mengirimnya.",
    reminderReadyNoPush: "Notifikasi aktif. Pengingat saat app tertutup butuh server push (belum ada di app statis ini).",
    reminderNeedsPermission: "Ketuk Aktifkan pengingat untuk memberi izin notifikasi dan suara.",
    reminderPermissionDenied: "Izin notifikasi tidak diberikan.",
    reminderSoundUnlocked: "Suara diaktifkan.",
    reminderSoundBlocked: "Suara tidak bisa diputar. Coba lagi atau cek mode senyap.",
    reminderPushSubscribed: "Langganan push tersimpan di perangkat ini (kirim ke backend Anda).",
    rewardsTitle: "Hadiah level",
    rewardsSubtitle: "Atur hadiahmu sendiri untuk level berapa pun yang kamu pilih.",
    rewardLevelLabel: "Di level",
    rewardTitleLabel: "Hadiah",
    rewardTitlePlaceholder: "mis. Beli makanan enak",
    rewardAdd: "Tambah hadiah",
    rewardNote: "Tip: tekan box Level kapan saja untuk atur hadiah. Hadiah ini target pribadimu.",
    rewardListTitle: "Hadiahmu",
    rewardEmpty: "Belum ada hadiah. Tambahkan hadiah untuk level yang kamu mau.",
    rewardDelete: "Hapus",
    rewardLevelBadge: (lvl) => `Level ${lvl}`,
    rewardLocked: "Terkunci",
    rewardUnlocked: "Terbuka",
    rewardClaimed: "Diambil",
    rewardHintEmpty: "🎁 Tekan untuk atur hadiah level",
    rewardHintCount: (unlocked, total) => `🎁 ${unlocked}/${total} hadiah terbuka`,
    rewardHintReady: (count) => `🎁 ${count} hadiah siap! Tekan untuk lihat`,
    rewardUnlockedBanner: (title, lvl) => `Hadiah terbuka (Lv ${lvl}): ${title}`,
    rewardInvalid: "Pilih level dan isi nama hadiahnya.",
    locale: "id-ID",
  },
};

let tasks = [];
let points = 0;
let level = 1;
let streak = { count: 0, lastCompletedDate: null };
let dailyQuest = { date: null, completedCount: 0, claimed: false };
let rewards = [];
let soundEnabled = false;
let audioContext = null;
let reminderIntervalId = null;
let currentLang = "en";

let lastRenderedPoints = null;
let lastRenderedQuestCount = null;
let lastRenderedLevel = null;
let recentlyAddedTaskId = null;
let recentlyCompletedTaskId = null;

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function t() {
  return I18N[currentLang] || I18N.en;
}

function getTodayDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateKey(key) {
  if (typeof key !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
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

function normalizeStreak(raw) {
  const count = Math.max(0, Math.floor(Number(raw && raw.count) || 0));
  const lastCompletedDate = parseDateKey(raw && raw.lastCompletedDate)
    ? raw.lastCompletedDate
    : null;
  if (!count || !lastCompletedDate) {
    return { count: 0, lastCompletedDate: null };
  }
  return { count, lastCompletedDate };
}

function normalizeDailyQuest(raw, referenceDate = new Date()) {
  const todayKey = getTodayDateKey(referenceDate);
  const rawDate = parseDateKey(raw && raw.date) ? raw.date : null;
  const completedCount = Math.max(0, Math.floor(Number(raw && raw.completedCount) || 0));
  const claimed = Boolean(raw && raw.claimed);
  if (rawDate !== todayKey) {
    return { date: todayKey, completedCount: 0, claimed: false };
  }
  const safeCount = Math.min(DAILY_QUEST_TARGET, completedCount);
  return { date: todayKey, completedCount: safeCount, claimed: claimed && safeCount >= DAILY_QUEST_TARGET };
}

function normalizeReward(raw, index) {
  const levelTarget = Math.max(0, Math.floor(Number(raw && raw.levelTarget) || 0));
  const title = typeof (raw && raw.title) === "string" ? raw.title.trim() : "";
  const note = typeof (raw && raw.note) === "string" ? raw.note.trim() : "";
  const claimedAt = typeof (raw && raw.claimedAt) === "string" && raw.claimedAt ? raw.claimedAt : null;
  const id = typeof (raw && raw.id) === "string" && raw.id ? raw.id : `reward-${Date.now()}-${index}`;
  return { id, levelTarget, title, note, claimedAt };
}

function normalizeRewards(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item, index) => normalizeReward(item, index))
    .filter((item) => item.levelTarget >= 1 && item.title);
}

function syncDailyQuest(referenceDate = new Date()) {
  const next = normalizeDailyQuest(dailyQuest, referenceDate);
  const changed =
    dailyQuest.date !== next.date ||
    dailyQuest.completedCount !== next.completedCount ||
    dailyQuest.claimed !== next.claimed;
  dailyQuest = next;
  return changed;
}

function getEffectiveStreak(referenceDate = new Date()) {
  const safe = normalizeStreak(streak);
  if (!safe.lastCompletedDate) return { count: 0, lastCompletedDate: null, isActiveToday: false };

  const todayKey = getTodayDateKey(referenceDate);
  const diff = getDayDiff(safe.lastCompletedDate, todayKey);
  if (diff === 0) return { ...safe, isActiveToday: true };
  if (diff === 1) return { ...safe, isActiveToday: false };
  return { count: 0, lastCompletedDate: null, isActiveToday: false };
}

function syncStreak(referenceDate = new Date()) {
  const effective = getEffectiveStreak(referenceDate);
  const changed =
    streak.count !== effective.count ||
    streak.lastCompletedDate !== effective.lastCompletedDate;
  streak = { count: effective.count, lastCompletedDate: effective.lastCompletedDate };
  return changed;
}

function recordTaskCompletion(referenceDate = new Date()) {
  const todayKey = getTodayDateKey(referenceDate);
  const effective = getEffectiveStreak(referenceDate);
  if (effective.lastCompletedDate === todayKey) {
    streak = { count: effective.count, lastCompletedDate: effective.lastCompletedDate };
    return false;
  }
  if (effective.lastCompletedDate && getDayDiff(effective.lastCompletedDate, todayKey) === 1) {
    streak = { count: effective.count + 1, lastCompletedDate: todayKey };
  } else {
    streak = { count: 1, lastCompletedDate: todayKey };
  }
  return true;
}

function recordDailyQuestProgress(referenceDate = new Date()) {
  syncDailyQuest(referenceDate);
  const before = { ...dailyQuest };
  if (dailyQuest.completedCount < DAILY_QUEST_TARGET) {
    dailyQuest.completedCount += 1;
  }

  let bonusAwarded = 0;
  if (!dailyQuest.claimed && dailyQuest.completedCount >= DAILY_QUEST_TARGET) {
    dailyQuest.claimed = true;
    bonusAwarded = DAILY_QUEST_BONUS_XP;
    points += bonusAwarded;
    level = calculateLevel(points);
  }

  const changed =
    before.date !== dailyQuest.date ||
    before.completedCount !== dailyQuest.completedCount ||
    before.claimed !== dailyQuest.claimed ||
    bonusAwarded > 0;

  return { bonusAwarded, changed };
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

function getSystemTheme() {
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getStoredTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  return saved === "dark" || saved === "light" ? saved : null;
}

function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === "dark" || theme === "light") {
    root.setAttribute("data-theme", theme);
  } else {
    root.removeAttribute("data-theme");
  }
  syncThemeToggle();
}

function syncThemeToggle() {
  const button = document.getElementById("theme-toggle");
  if (!button) return;
  const activeTheme = document.documentElement.getAttribute("data-theme") || getSystemTheme();
  const isDark = activeTheme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";
  button.setAttribute("aria-label", label);
  button.setAttribute("title", label);
  button.setAttribute("aria-pressed", String(isDark));
}

function initTheme() {
  applyTheme(getStoredTheme());
  const media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  if (!media) return;
  const onChange = () => {
    if (!getStoredTheme()) {
      syncThemeToggle();
    }
  };
  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", onChange);
  } else if (typeof media.addListener === "function") {
    media.addListener(onChange);
  }
}

function handleThemeToggle() {
  const current = document.documentElement.getAttribute("data-theme") || getSystemTheme();
  const next = current === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
}

function loadData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;

  try {
    const data = JSON.parse(raw);
    tasks = Array.isArray(data.tasks) ? data.tasks.map(normalizeTask) : [];
    points = Number(data.points ?? data.totalXp) || 0;
    level = calculateLevel(points);
    streak = normalizeStreak(data.streak);
    if (!streak.count && typeof data.lastCompletionDate === "string") {
      streak = normalizeStreak({ count: 1, lastCompletedDate: data.lastCompletionDate });
    }
    dailyQuest = normalizeDailyQuest(data.dailyQuest);
    rewards = normalizeRewards(data.rewards);
    syncStreak();
    syncDailyQuest();
  } catch (error) {
    tasks = [];
    points = 0;
    level = 1;
    streak = { count: 0, lastCompletedDate: null };
    dailyQuest = normalizeDailyQuest(null);
    rewards = [];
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
  const data = { tasks, points, totalXp: points, level, streak, dailyQuest, rewards };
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

function spawnXpFloat(x, y, amount, isBonus) {
  if (prefersReducedMotion()) return;
  const layer = document.getElementById("fx-layer");
  if (!layer) return;
  const el = document.createElement("span");
  el.className = "xp-float" + (isBonus ? " bonus" : "");
  el.textContent = `+${amount} XP`;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  layer.appendChild(el);
  el.addEventListener("animationend", () => el.remove(), { once: true });
}

function spawnConfettiBurst(originX, originY) {
  if (prefersReducedMotion()) return;
  const layer = document.getElementById("fx-layer");
  if (!layer) return;
  const colors = ["#6c5ce7", "#ffb703", "#2ecc71", "#ff6b6b", "#00c2a8", "#ff8bd2", "#74b9ff"];
  const count = 26;
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
    const distance = 40 + Math.random() * 80;
    const drift = Math.cos(angle) * distance;
    const drop = 180 + Math.random() * 220 + Math.sin(angle) * 40;
    piece.style.left = `${originX + (Math.random() - 0.5) * 30}px`;
    piece.style.top = `${originY + (Math.random() - 0.5) * 10}px`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty("--drift", `${drift}px`);
    piece.style.setProperty("--drop", `${drop}px`);
    piece.style.setProperty("--spin", `${(Math.random() - 0.5) * 720}deg`);
    piece.style.setProperty("--dur", `${1100 + Math.random() * 700}ms`);
    piece.style.setProperty("--delay", `${Math.random() * 120}ms`);
    piece.style.width = `${8 + Math.random() * 6}px`;
    piece.style.height = `${10 + Math.random() * 8}px`;
    layer.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
  }
}

function pulseElement(el) {
  if (!el || prefersReducedMotion()) return;
  el.classList.remove("pulse");
  void el.offsetWidth;
  el.classList.add("pulse");
}

const WHEEL_ITEM_H = 40;
const LEVEL_WHEEL_MAX = 120;

function pad2(n) {
  return String(n).padStart(2, "0");
}

function buildWheel(scrollEl, values, formatLabel) {
  if (!scrollEl) return;
  scrollEl.innerHTML = "";
  values.forEach((value) => {
    const item = document.createElement("div");
    item.className = "wheel-item";
    item.dataset.value = String(value);
    item.setAttribute("role", "option");
    item.textContent = formatLabel ? formatLabel(value) : String(value);
    item.addEventListener("click", () => {
      setWheelValue(scrollEl, value, "smooth");
    });
    scrollEl.append(item);
  });
}

function getWheelIndex(scrollEl) {
  if (!scrollEl) return 0;
  const max = Math.max(0, scrollEl.children.length - 1);
  return Math.min(max, Math.max(0, Math.round(scrollEl.scrollTop / WHEEL_ITEM_H)));
}

function getWheelValue(scrollEl) {
  if (!scrollEl || !scrollEl.children.length) return null;
  const idx = getWheelIndex(scrollEl);
  const item = scrollEl.children[idx];
  return item ? item.dataset.value : null;
}

function setWheelValue(scrollEl, value, behavior) {
  if (!scrollEl) return;
  const items = Array.from(scrollEl.children);
  const idx = items.findIndex((el) => el.dataset.value === String(value));
  const target = idx >= 0 ? idx : 0;
  scrollEl.scrollTo({ top: target * WHEEL_ITEM_H, behavior: behavior || "auto" });
  syncWheelSelection(scrollEl, target);
}

function syncWheelSelection(scrollEl, forcedIndex) {
  if (!scrollEl) return;
  const idx = typeof forcedIndex === "number" ? forcedIndex : getWheelIndex(scrollEl);
  Array.from(scrollEl.children).forEach((el, i) => {
    const selected = i === idx;
    el.classList.toggle("is-selected", selected);
    el.setAttribute("aria-selected", selected ? "true" : "false");
    const dist = Math.abs(i - idx);
    if (dist === 1) el.dataset.distance = "1";
    else el.removeAttribute("data-distance");
  });
}

function bindWheel(scrollEl, onChange) {
  if (!scrollEl) return;
  let scrollTimer = null;
  const commit = () => {
    const idx = getWheelIndex(scrollEl);
    const top = idx * WHEEL_ITEM_H;
    if (Math.abs(scrollEl.scrollTop - top) > 1) {
      scrollEl.scrollTo({ top, behavior: "smooth" });
    }
    syncWheelSelection(scrollEl, idx);
    if (onChange) onChange(getWheelValue(scrollEl));
  };
  scrollEl.addEventListener("scroll", () => {
    syncWheelSelection(scrollEl);
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(commit, 90);
  }, { passive: true });
  scrollEl.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      const dir = event.key === "ArrowUp" ? -1 : 1;
      const idx = Math.min(scrollEl.children.length - 1, Math.max(0, getWheelIndex(scrollEl) + dir));
      const value = scrollEl.children[idx] && scrollEl.children[idx].dataset.value;
      if (value != null) setWheelValue(scrollEl, value, "smooth");
      if (onChange) onChange(getWheelValue(scrollEl));
    }
  });
}

function ensureLevelWheelMax(minNeeded) {
  const scrollEl = document.getElementById("reward-level-wheel");
  if (!scrollEl) return;
  const currentMax = scrollEl.children.length || 0;
  const needed = Math.max(LEVEL_WHEEL_MAX, minNeeded || 0);
  if (currentMax >= needed) return;
  const frag = document.createDocumentFragment();
  for (let n = currentMax + 1; n <= needed; n += 1) {
    const item = document.createElement("div");
    item.className = "wheel-item";
    item.dataset.value = String(n);
    item.setAttribute("role", "option");
    item.textContent = String(n);
    item.addEventListener("click", () => {
      setWheelValue(scrollEl, n, "smooth");
      const hidden = document.getElementById("reward-level-input");
      if (hidden) hidden.value = String(n);
    });
    frag.append(item);
  }
  scrollEl.append(frag);
  syncWheelSelection(scrollEl);
}

function initLevelWheel() {
  const scrollEl = document.getElementById("reward-level-wheel");
  const hidden = document.getElementById("reward-level-input");
  if (!scrollEl || !hidden) return;
  const values = [];
  for (let n = 1; n <= LEVEL_WHEEL_MAX; n += 1) values.push(n);
  buildWheel(scrollEl, values, (n) => String(n));
  bindWheel(scrollEl, (val) => {
    if (val != null) hidden.value = String(val);
  });
  const initial = Math.max(1, Math.floor(Number(hidden.value) || level + 1 || 2));
  ensureLevelWheelMax(initial);
  setWheelValue(scrollEl, initial, "auto");
  hidden.value = String(getWheelValue(scrollEl) || initial);
}

function setLevelWheelValue(value) {
  const scrollEl = document.getElementById("reward-level-wheel");
  const hidden = document.getElementById("reward-level-input");
  if (!scrollEl || !hidden) return;
  const safe = Math.max(1, Math.floor(Number(value) || 1));
  ensureLevelWheelMax(safe);
  setWheelValue(scrollEl, safe, "smooth");
  hidden.value = String(safe);
}

function initTimeWheels() {
  const hourEl = document.getElementById("time-hour-wheel");
  const minuteEl = document.getElementById("time-minute-wheel");
  const hidden = document.getElementById("task-time");
  if (!hourEl || !minuteEl || !hidden) return;
  const hours = [];
  const minutes = [];
  for (let h = 0; h < 24; h += 1) hours.push(h);
  for (let m = 0; m < 60; m += 1) minutes.push(m);
  buildWheel(hourEl, hours, (n) => pad2(n));
  buildWheel(minuteEl, minutes, (n) => pad2(n));
  const syncHidden = () => {
    const hh = pad2(Number(getWheelValue(hourEl) || 0));
    const mm = pad2(Number(getWheelValue(minuteEl) || 0));
    hidden.value = `${hh}:${mm}`;
  };
  bindWheel(hourEl, syncHidden);
  bindWheel(minuteEl, syncHidden);
  setTimeWheelValue(hidden.value || "09:00", "auto");
  syncHidden();
}

function setTimeWheelValue(hhmm, behavior) {
  const hourEl = document.getElementById("time-hour-wheel");
  const minuteEl = document.getElementById("time-minute-wheel");
  const hidden = document.getElementById("task-time");
  if (!hourEl || !minuteEl || !hidden) return;
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(hhmm || ""));
  const hh = match ? Number(match[1]) : 9;
  const mm = match ? Number(match[2]) : 0;
  setWheelValue(hourEl, hh, behavior || "auto");
  setWheelValue(minuteEl, mm, behavior || "auto");
  hidden.value = `${pad2(hh)}:${pad2(mm)}`;
}

function getCurrentTimeHHMM() {
  const now = new Date();
  return `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getRewardStatus(reward) {
  if (reward.claimedAt) return "claimed";
  if (reward.levelTarget <= level) return "unlocked";
  return "locked";
}

function openRewardDialog() {
  const dialog = document.getElementById("reward-dialog");
  if (!dialog) return;
  const levelInput = document.getElementById("reward-level-input");
  const suggested = Math.max(1, level + 1);
  const current = Math.max(1, Math.floor(Number(levelInput && levelInput.value) || 0));
  setLevelWheelValue(current || suggested);
  if (levelInput && !levelInput.value) {
    levelInput.value = String(suggested);
  }
  renderRewards();
  if (typeof dialog.showModal === "function") {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function closeRewardDialog() {
  const dialog = document.getElementById("reward-dialog");
  if (!dialog) return;
  if (typeof dialog.close === "function" && dialog.open) {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
  }
}

function handleRewardFormSubmit(event) {
  event.preventDefault();
  const levelInput = document.getElementById("reward-level-input");
  const titleInput = document.getElementById("reward-title-input");
  if (!levelInput || !titleInput) return;
  const levelTarget = Math.max(1, Math.floor(Number(levelInput.value) || 0));
  const title = titleInput.value.trim();
  if (!levelTarget || !title) {
    showAlarmBanner(t().rewardInvalid);
    return;
  }
  const reward = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
    levelTarget,
    title,
    note: "",
    claimedAt: levelTarget <= level ? new Date().toISOString() : null,
  };
  rewards.push(reward);
  saveData();
  titleInput.value = "";
  setLevelWheelValue(levelTarget);
  renderRewards();
  render();
  if (reward.claimedAt) {
    showAlarmBanner(t().rewardUnlockedBanner(reward.title, reward.levelTarget));
  }
  titleInput.focus();
}

function deleteReward(id) {
  const before = rewards.length;
  rewards = rewards.filter((item) => item.id !== id);
  if (rewards.length === before) return;
  saveData();
  renderRewards();
  render();
}

function claimUnlockedRewards() {
  const newlyUnlocked = rewards.filter((reward) => !reward.claimedAt && reward.levelTarget <= level);
  if (!newlyUnlocked.length) return [];
  const now = new Date().toISOString();
  newlyUnlocked.forEach((reward) => {
    reward.claimedAt = now;
  });
  saveData();
  return newlyUnlocked;
}

function renderRewards() {
  const list = document.getElementById("reward-list");
  const empty = document.getElementById("reward-empty");
  const countEl = document.getElementById("reward-list-count");
  const levelInput = document.getElementById("reward-level-input");
  const lang = t();
  if (levelInput && !levelInput.value) {
    const suggested = String(Math.max(1, level + 1));
    levelInput.value = suggested;
    setLevelWheelValue(Number(suggested));
  }
  if (countEl) countEl.textContent = String(rewards.length);
  if (!list || !empty) return;

  const sorted = [...rewards].sort((a, b) => {
    if (a.levelTarget !== b.levelTarget) return a.levelTarget - b.levelTarget;
    return a.title.localeCompare(b.title);
  });

  list.innerHTML = "";
  sorted.forEach((reward) => {
    const status = getRewardStatus(reward);
    const statusLabel = status === "claimed" ? lang.rewardClaimed : status === "unlocked" ? lang.rewardUnlocked : lang.rewardLocked;
    const item = document.createElement("li");
    item.className = `reward-item is-${status}`;
    item.dataset.rewardId = reward.id;
    item.innerHTML = `
      <div class="reward-item-main">
        <div class="reward-item-top">
          <span class="reward-level-badge">${escapeHtml(lang.rewardLevelBadge(reward.levelTarget))}</span>
          <span class="reward-status-badge ${status}">${escapeHtml(statusLabel)}</span>
        </div>
        <div class="reward-item-title">${escapeHtml(reward.title)}</div>
        ${reward.note ? `<p class="reward-item-note">${escapeHtml(reward.note)}</p>` : ""}
      </div>
      <div class="reward-item-actions">
        <button type="button" class="btn-reward-delete" data-action="delete-reward" data-reward-id="${escapeHtml(reward.id)}">${escapeHtml(lang.rewardDelete)}</button>
      </div>
    `;
    list.append(item);
  });

  empty.classList.toggle("hidden", sorted.length > 0);
}

function updateLevelRewardHint() {
  const hint = document.getElementById("level-reward-hint");
  if (!hint) return;
  const lang = t();
  const total = rewards.length;
  if (!total) {
    hint.textContent = lang.rewardHintEmpty;
    return;
  }
  const unlocked = rewards.filter((reward) => reward.levelTarget <= level).length;
  const ready = rewards.filter((reward) => !reward.claimedAt && reward.levelTarget <= level).length;
  if (ready > 0) {
    hint.textContent = lang.rewardHintReady(ready);
  } else {
    hint.textContent = lang.rewardHintCount(unlocked, total);
  }
}

function animateValuePop(el) {
  if (!el || prefersReducedMotion()) return;
  el.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.18)" },
      { transform: "scale(1)" },
    ],
    { duration: 320, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" }
  );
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
  recentlyAddedTaskId = newTask.id;
  saveData();
  render();
  checkDueReminders();
}

function completeTask(id, sourceEl) {
  const task = tasks.find((item) => item.id === id);
  if (!task || task.completed) return;

  const prevLevel = level;
  const gainedXp = getTaskXp(task);
  task.completed = true;
  points += gainedXp;
  level = calculateLevel(points);
  recordTaskCompletion();
  const questResult = recordDailyQuestProgress();
  const newlyUnlockedRewards = claimUnlockedRewards();
  recentlyCompletedTaskId = id;
  saveData();
  render();

  const origin = sourceEl ? sourceEl.getBoundingClientRect() : null;
  const originX = origin ? origin.left + origin.width / 2 : window.innerWidth / 2;
  const originY = origin ? origin.top : window.innerHeight / 2;
  spawnXpFloat(originX, originY, gainedXp, false);

  if (questResult.bonusAwarded > 0) {
    showAlarmBanner(t().dailyQuestDone);
    setTimeout(() => {
      spawnXpFloat(window.innerWidth / 2, 140, questResult.bonusAwarded, true);
      spawnConfettiBurst(window.innerWidth / 2, 120);
    }, 180);
  }

  if (newlyUnlockedRewards.length > 0) {
    const first = newlyUnlockedRewards[0];
    setTimeout(() => {
      showAlarmBanner(t().rewardUnlockedBanner(first.title, first.levelTarget));
      spawnConfettiBurst(window.innerWidth / 2, window.innerHeight * 0.34);
    }, questResult.bonusAwarded > 0 ? 520 : 180);
  }

  if (level > prevLevel) {
    setTimeout(() => spawnConfettiBurst(window.innerWidth / 2, window.innerHeight * 0.28), 80);
  }
}

function deleteTask(id) {
  const taskList = document.getElementById("task-list");
  const item = taskList ? taskList.querySelector(`[data-task-id="${id}"]`) : null;
  const commitDelete = () => {
    tasks = tasks.filter((task) => task.id !== id);
    saveData();
    render();
  };

  if (item && !prefersReducedMotion()) {
    item.classList.add("is-leaving");
    const done = () => {
      item.removeEventListener("transitionend", onEnd);
      commitDelete();
    };
    const onEnd = (event) => {
      if (event.propertyName === "max-height") done();
    };
    item.addEventListener("transitionend", onEnd);
    setTimeout(done, 280);
    return;
  }

  commitDelete();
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
  if (!prefersReducedMotion()) {
    banner.style.animation = "none";
    void banner.offsetHeight;
    banner.style.animation = "";
  }
}

async function requestNotificationPermission() {
  if (!notificationsSupported()) return "unsupported";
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
  const lang = t();
  if (isIosDevice() && !isStandaloneMode()) {
    setReminderStatus(lang.reminderIosInstall, "warn");
  }

  const permission = await requestNotificationPermission();
  try {
    await unlockAudio();
    setReminderStatus(lang.reminderSoundUnlocked, "ok");
  } catch (error) {
    soundEnabled = false;
  }

  if (permission === "granted") {
    await registerServiceWorker();
    const pushResult = await subscribePushIfConfigured();
    await syncPushSchedules();
    if (pushResult.ok) {
      setReminderStatus(lang.reminderPushSubscribed, "ok");
    }
  } else if (permission === "denied" || permission === "unsupported") {
    setReminderStatus(permission === "denied" ? lang.reminderBlocked : (isIosDevice() ? lang.reminderIosInstall : lang.reminderUnsupported), "warn");
  }

  await refreshReminderStatus();
  return permission;
}

async function handleEnableReminders() {
  await ensureReminderPermission();
}

async function handleTestSound() {
  try {
    await unlockAudio();
    playAlarmTone();
    setReminderStatus(t().reminderSoundUnlocked, "ok");
  } catch (error) {
    setReminderStatus(t().reminderSoundBlocked, "error");
  }
}

function restoreSoundPreference() {
  soundEnabled = localStorage.getItem(SOUND_PREF_KEY) === "1";
}

function isStandaloneMode() {
  return Boolean(
    (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
    window.navigator.standalone
  );
}

function isIosDevice() {
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent || "");
}

function notificationsSupported() {
  return "Notification" in window;
}

async function getServiceWorkerRegistration() {
  if (!("serviceWorker" in navigator)) return null;
  try {
    return await navigator.serviceWorker.getRegistration("./");
  } catch (error) {
    return null;
  }
}

async function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return null;
  try {
    const reg = await navigator.serviceWorker.register("./sw.js", { scope: "./" });
    return reg;
  } catch (error) {
    return null;
  }
}

function getPushConfig() {
  const endpoint = (localStorage.getItem("gamit-push-endpoint") || "").trim();
  const publicKey = (localStorage.getItem("gamit-push-public-key") || PUSH_PUBLIC_KEY || "").trim();
  return { endpoint, publicKey };
}

function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(base64);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) out[i] = raw.charCodeAt(i);
  return out;
}

async function getPushSubscription() {
  const reg = await getServiceWorkerRegistration();
  if (!reg || !reg.pushManager) return null;
  try {
    return await reg.pushManager.getSubscription();
  } catch (error) {
    return null;
  }
}

async function subscribePushIfConfigured() {
  const { endpoint, publicKey } = getPushConfig();
  if (!endpoint || !publicKey) return { ok: false, reason: "missing-config" };
  const reg = await registerServiceWorker();
  if (!reg || !reg.pushManager) return { ok: false, reason: "no-push-manager" };
  let sub = null;
  try {
    sub = await reg.pushManager.getSubscription();
    if (!sub) {
      sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey),
      });
    }
  } catch (error) {
    return { ok: false, reason: "subscribe-failed" };
  }

  try {
    localStorage.setItem(PUSH_SUB_KEY, JSON.stringify(sub));
  } catch (error) {
    // ignore storage failure
  }

  try {
    await fetch(endpoint.replace(/\/$/, "") + "/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subscription: sub, schedules: getPendingSchedules() }),
    });
  } catch (error) {
    // Keep local subscription; server can be synced later.
  }
  return { ok: true, subscription: sub };
}

function getPendingSchedules() {
  const now = Date.now();
  return tasks
    .filter((task) => !task.completed && task.scheduledAt)
    .map((task) => ({ id: task.id, title: task.title, scheduledAt: task.scheduledAt }))
    .filter((task) => {
      const ms = new Date(task.scheduledAt).getTime();
      return !Number.isNaN(ms) && ms > now;
    });
}

async function syncPushSchedules() {
  const { endpoint } = getPushConfig();
  if (!endpoint) return;
  const sub = await getPushSubscription();
  if (!sub) return;
  try {
    await fetch(endpoint.replace(/\/$/, "") + "/schedule", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subscription: sub, schedules: getPendingSchedules() }),
    });
  } catch (error) {
    // best effort
  }
}

function getReminderUi() {
  return {
    wrap: document.getElementById("reminder-status"),
    text: document.getElementById("reminder-status-text"),
    title: document.getElementById("reminder-status-title"),
    enableBtn: document.getElementById("enable-reminders-btn"),
    soundBtn: document.getElementById("test-sound-btn"),
  };
}

function setReminderStatus(message, tone) {
  const ui = getReminderUi();
  if (ui.text) ui.text.textContent = message;
  if (ui.wrap) ui.wrap.dataset.tone = tone || "info";
}

async function refreshReminderStatus() {
  const lang = t();
  const ui = getReminderUi();
  if (ui.title) ui.title.textContent = lang.remindersTitle;
  if (ui.enableBtn) ui.enableBtn.textContent = lang.reminderEnable;
  if (ui.soundBtn) ui.soundBtn.textContent = lang.reminderTestSound;

  if (!notificationsSupported()) {
    if (isIosDevice() && !isStandaloneMode()) {
      setReminderStatus(lang.reminderIosInstall, "warn");
    } else {
      setReminderStatus(lang.reminderUnsupported, "warn");
    }
    return;
  }

  const permission = Notification.permission;
  if (permission === "denied") {
    setReminderStatus(lang.reminderBlocked, "error");
    return;
  }
  if (permission !== "granted") {
    setReminderStatus(lang.reminderNeedsPermission, "warn");
    return;
  }

  const sub = await getPushSubscription();
  const { endpoint, publicKey } = getPushConfig();
  if (sub && endpoint && publicKey) {
    setReminderStatus(lang.reminderReadyPush, "ok");
  } else if (endpoint && publicKey) {
    setReminderStatus(lang.reminderReadyNoPush + " (" + lang.reminderEnable + ")", "warn");
  } else {
    setReminderStatus(lang.reminderReadyNoPush, "ok");
  }
}

async function showSystemNotification(task) {
  if (!notificationsSupported()) return false;
  if (Notification.permission !== "granted") return false;

  const when = formatScheduledAt(task.scheduledAt);
  const body = t().reminderBody(when);
  const title = task.title;
  const options = { body, tag: `gamit-task-${task.id}`, icon: "./src/icon.svg", badge: "./src/icon.svg" };

  try {
    const reg = await getServiceWorkerRegistration();
    if (reg && typeof reg.showNotification === "function") {
      await reg.showNotification(title, options);
      return true;
    }
  } catch (error) {
    // fallback below
  }

  try {
    const notif = new Notification(title, { body, tag: `gamit-task-${task.id}` });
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
  setText("streak-label", lang.streak);
  setText("daily-quest-label", lang.dailyQuest);
  setText("difficulty-label", lang.difficultyLabel);
  setText("add-mode-label", lang.addOption);
  setText("mode-direct-label", lang.direct);
  setText("mode-scheduled-label", lang.pickTime);
  setText("date-label", lang.date);
  setText("time-label", lang.time);
  setText("schedule-note", lang.scheduleNote);
  const submitBtn = document.getElementById("submit-task");
  if (submitBtn) {
    const textEl = submitBtn.querySelector(".btn-primary-text");
    if (textEl) textEl.textContent = lang.add;
    else submitBtn.textContent = lang.add;
  }
  setText("task-list-title", lang.taskList);
  const emptyEl = document.getElementById("empty-state");
  if (emptyEl) {
    const emptyText = emptyEl.querySelector(".empty-text");
    if (emptyText) emptyText.textContent = lang.empty;
    else emptyEl.textContent = lang.empty;
  }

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

  setText("reward-dialog-title", lang.rewardsTitle);
  setText("reward-dialog-subtitle", lang.rewardsSubtitle);
  setText("reward-level-label", lang.rewardLevelLabel);
  setText("reward-title-label", lang.rewardTitleLabel);
  setText("reward-add-text", lang.rewardAdd);
  setText("reward-form-note", lang.rewardNote);
  setText("reward-list-title", lang.rewardListTitle);
  setText("reward-empty", lang.rewardEmpty);
  const rewardTitleInput = document.getElementById("reward-title-input");
  if (rewardTitleInput) rewardTitleInput.placeholder = lang.rewardTitlePlaceholder;
  const rewardClose = document.getElementById("reward-dialog-close");
  if (rewardClose) rewardClose.setAttribute("aria-label", currentLang === "id" ? "Tutup" : "Close");

  setText("reminder-status-title", lang.remindersTitle);
  setText("enable-reminders-btn", lang.reminderEnable);
  setText("test-sound-btn", lang.reminderTestSound);
  refreshReminderStatus();
}

function render() {
  const pointsValue = document.getElementById("points-value");
  const levelValue = document.getElementById("level-value");
  const streakValue = document.getElementById("streak-value");
  const streakText = document.getElementById("streak-text");
  const dailyQuestTitle = document.getElementById("daily-quest-title");
  const dailyQuestProgress = document.getElementById("daily-quest-progress");
  const dailyQuestFill = document.getElementById("daily-quest-fill");
  const xpFill = document.getElementById("xp-fill");
  const xpText = document.getElementById("xp-text");
  const taskList = document.getElementById("task-list");
  const emptyState = document.getElementById("empty-state");
  const lang = t();

  if (pointsValue) {
    pointsValue.textContent = String(points);
    if (lastRenderedPoints !== null && points !== lastRenderedPoints) {
      animateValuePop(pointsValue);
    }
  }
  if (levelValue) {
    levelValue.textContent = String(level);
    if (lastRenderedLevel !== null && level !== lastRenderedLevel) {
      animateValuePop(levelValue);
    }
  }

  const effectiveStreak = getEffectiveStreak();
  if (streakValue) {
    streakValue.textContent = lang.streakDays(effectiveStreak.count);
  }
  if (streakText) {
    if (effectiveStreak.isActiveToday) {
      streakText.textContent = lang.streakHintActive;
    } else if (effectiveStreak.count > 0) {
      streakText.textContent = lang.streakHintDone(effectiveStreak.count);
    } else {
      streakText.textContent = lang.streakHintIdle;
    }
  }

  const quest = normalizeDailyQuest(dailyQuest);
  const questProgressPercent = (quest.completedCount / DAILY_QUEST_TARGET) * 100;
  if (dailyQuestTitle) dailyQuestTitle.textContent = lang.dailyQuestTitle(DAILY_QUEST_TARGET);
  if (dailyQuestProgress) dailyQuestProgress.textContent = lang.dailyQuestProgress(quest.completedCount, DAILY_QUEST_TARGET);
  if (dailyQuestFill) {
    dailyQuestFill.style.width = `${questProgressPercent}%`;
    const questBar = dailyQuestFill.parentElement;
    if (questBar) questBar.setAttribute("aria-valuenow", String(Math.round(questProgressPercent)));
    if (lastRenderedQuestCount !== null && quest.completedCount > lastRenderedQuestCount) {
      pulseElement(questBar);
    }
  }
  const dailyQuestText = document.getElementById("daily-quest-text");
  if (dailyQuestText) {
    if (quest.claimed) {
      dailyQuestText.textContent = `${lang.dailyQuestReward(DAILY_QUEST_BONUS_XP)} • ${lang.dailyQuestClaimed}`;
    } else {
      const remaining = Math.max(0, DAILY_QUEST_TARGET - quest.completedCount);
      dailyQuestText.textContent = `${lang.dailyQuestReward(DAILY_QUEST_BONUS_XP)} • ${lang.dailyQuestHint(remaining)}`;
    }
  }

  const currentLevelPoints = points % POINTS_PER_LEVEL;
  const pointsToNextLevel = POINTS_PER_LEVEL - currentLevelPoints;
  const progressPercent = (currentLevelPoints / POINTS_PER_LEVEL) * 100;
  if (xpFill) {
    xpFill.style.width = `${progressPercent}%`;
    const progressBar = xpFill.parentElement;
    if (progressBar) {
      progressBar.setAttribute("aria-valuenow", String(Math.round(progressPercent)));
      if (lastRenderedPoints !== null && points > lastRenderedPoints) {
        pulseElement(progressBar);
      }
    }
  }
  if (xpText) {
    xpText.textContent = lang.xpProgress(currentLevelPoints, POINTS_PER_LEVEL, pointsToNextLevel, level + 1);
  }

  updateLevelRewardHint();

  if (taskList) {
    taskList.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-item";
    item.dataset.taskId = task.id;
    if (task.id === recentlyAddedTaskId) {
      item.classList.add("is-entering");
    }
    if (task.id === recentlyCompletedTaskId) {
      item.classList.add("just-completed");
    }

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
    completeButton.addEventListener("click", () => completeTask(task.id, completeButton));

    const deleteButton = document.createElement("button");
    deleteButton.className = "btn-delete";
    deleteButton.textContent = lang.delete;
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    actions.append(completeButton, deleteButton);
    item.append(main, actions);
    taskList.append(item);
  });
  }

  if (emptyState) emptyState.classList.toggle("hidden", tasks.length > 0);

  lastRenderedPoints = points;
  lastRenderedQuestCount = quest.completedCount;
  lastRenderedLevel = level;
  recentlyAddedTaskId = null;
  recentlyCompletedTaskId = null;
}

function updateScheduleFields() {
  const mode = getAddMode();
  const scheduleFields = document.getElementById("schedule-fields");
  const dateInput = document.getElementById("task-date");
  const timeInput = document.getElementById("task-time");
  const isScheduled = mode === "scheduled";

  scheduleFields.classList.toggle("hidden", !isScheduled);
  dateInput.required = isScheduled;
  timeInput.required = false;

  if (!isScheduled) {
    dateInput.value = "";
    timeInput.value = "";
  } else if (!timeInput.value) {
    setTimeWheelValue(getCurrentTimeHHMM(), "auto");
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
    setTimeWheelValue(getCurrentTimeHHMM(), "auto");
    syncPushSchedules();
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
  reminderIntervalId = window.setInterval(() => {
    const streakChanged = syncStreak();
    const questChanged = syncDailyQuest();
    if (streakChanged || questChanged) {
      saveData();
      render();
    }
    checkDueReminders();
  }, REMINDER_CHECK_MS);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      const streakChanged = syncStreak();
      const questChanged = syncDailyQuest();
      if (streakChanged || questChanged) {
        saveData();
      }
      render();
      checkDueReminders();
    }
  });
}

function init() {
  initTheme();
  loadLanguage();
  loadData();
  restoreSoundPreference();
  const streakChanged = syncStreak();
  const questChanged = syncDailyQuest();
  const unlockedOnLoad = claimUnlockedRewards();
  if (streakChanged || questChanged || unlockedOnLoad.length) {
    saveData();
  }

  const form = document.getElementById("task-form");
  form.addEventListener("submit", handleAddTask);

  const modeInputs = document.querySelectorAll('input[name="add-mode"]');
  modeInputs.forEach((input) => input.addEventListener("change", updateScheduleFields));

  const langSelect = document.getElementById("language-select");
  if (langSelect) {
    langSelect.addEventListener("change", handleLanguageChange);
  }

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", handleThemeToggle);
  }

  const levelCard = document.getElementById("level-card");
  if (levelCard) {
    levelCard.addEventListener("click", openRewardDialog);
    levelCard.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openRewardDialog();
      }
    });
  }

  const rewardDialog = document.getElementById("reward-dialog");
  if (rewardDialog) {
    rewardDialog.addEventListener("click", (event) => {
      if (event.target === rewardDialog) closeRewardDialog();
    });
  }

  const rewardClose = document.getElementById("reward-dialog-close");
  if (rewardClose) {
    rewardClose.addEventListener("click", closeRewardDialog);
  }

  const rewardForm = document.getElementById("reward-form");
  if (rewardForm) {
    rewardForm.addEventListener("submit", handleRewardFormSubmit);
  }

  const enableRemindersBtn = document.getElementById("enable-reminders-btn");
  if (enableRemindersBtn) {
    enableRemindersBtn.addEventListener("click", handleEnableReminders);
  }
  const testSoundBtn = document.getElementById("test-sound-btn");
  if (testSoundBtn) {
    testSoundBtn.addEventListener("click", handleTestSound);
  }

  const rewardList = document.getElementById("reward-list");
  if (rewardList) {
    rewardList.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-action='delete-reward']");
      if (!btn) return;
      deleteReward(btn.dataset.rewardId);
    });
  }

  initLevelWheel();
  initTimeWheels();

  applyLanguage();
  updateScheduleFields();
  render();
  renderRewards();
  registerServiceWorker().then(() => refreshReminderStatus());
  startReminderLoop();
  checkDueReminders();
  syncPushSchedules();
}

document.addEventListener("DOMContentLoaded", init);




