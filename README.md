# Gamit

<p align="center">
  <img src="src/icon.svg" alt="Gamit icon" width="128" />
</p>

Gamit is a lightweight, gamified task management web app built with static HTML, CSS, and JavaScript (no build step). It helps you capture daily tasks, schedule them, and stay motivated by earning XP, leveling up, keeping a streak, and setting your own level rewards—all stored locally in your browser.

## Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Run Locally](#run-locally)

## Features

- Add tasks in two modes: **Direct** or **Scheduled** (date/time).
- Task difficulty labels with XP rewards: Quick (+10 XP), Main (+20 XP), Focus (+40 XP).
- Points and level tracking with an XP progress bar to the next level.
- Custom level rewards: click the Level box to set your own rewards for any level (saved locally, auto-unlocked when you reach that level).
- Daily streak tracking based on completing tasks.
- Daily quest: complete 3 tasks today to claim bonus XP (+30 XP).
- Scheduled task reminders: asks for browser notification permission and shows an in-app alarm banner/sound when a task is due.
- PWA support (manifest + service worker) so the app can be installed to Home Screen (required for iPhone notification permission flow).
- Optional Web Push hook for background reminders when the app is closed (needs your own push backend; static GitHub Pages alone cannot send push).
- iOS-style scroll wheel pickers for level selection and scheduled time.
- Language switch (English / Bahasa Indonesia) with saved preference.
- Theme mode: follows device dark/light by default, with a bulb icon toggle (light = on, dark = off) and saved preference.
- Playful arcade UI: decorative background, richer stat/quest cards, and micro-interactions (staggered reveal, task enter/complete/delete animations, XP float, progress pulse, confetti on level-up/quest bonus).
- Motion respects `prefers-reduced-motion`.
- Task and progress data persisted in browser `localStorage`.
- Simple in-memory task API example in `api/tasks.js` (list/add/complete, streak and daily quest helpers).

## Project Structure

```text
.
├── AGENTS.md          # Workspace workflow rules
├── FUNCTIONS.md       # Root folder index
├── index.html         # Web app entry point (UI structure, fonts, FX/background layers)
├── api/
│   ├── FUNCTIONS.md   # API folder index
│   └── tasks.js       # Simple in-memory task handler/example endpoint
└── src/
    ├── FUNCTIONS.md   # Source folder index
    ├── app.js         # App state, rendering, reminders, i18n, gamification, animation hooks
    └── styles.css     # Design system, layout, components, motion/reduced-motion styles
```

## Run Locally

This project is a static web app (no package manager or build step).

1. Clone or download this repository.
2. Serve the folder over HTTP (recommended for service worker), e.g. with a simple static server, then open the local URL.
3. Or open `index.html` directly for basic UI testing (service worker/push may be limited).

## iPhone Notifications (Safari / iOS 16.4+)

1. Open the deployed site in Safari.
2. Tap Share -> Add to Home Screen.
3. Open Gamit from the Home Screen icon.
4. Add a scheduled task or tap **Enable reminders** and allow notifications.
5. Keep iOS Focus/Silent settings in mind (sound/alerts may be suppressed by system settings).

## Background Reminders (App Closed) — Option B

GitHub Pages is static, so it cannot send Web Push by itself. To get reminders when Gamit is closed:

1. Deploy a small push backend (HTTPS) with Web Push (VAPID) endpoints: `POST /subscribe` and `POST /schedule`.
2. In the browser console (or app config), set:
   - `localStorage.setItem('gamit-push-endpoint', 'https://your-backend.example.com')`
   - `localStorage.setItem('gamit-push-public-key', '<YOUR_VAPID_PUBLIC_KEY_BASE64URL>')`
3. Reload and tap **Enable reminders** again.
4. The backend must store subscriptions and send a push at each task's scheduled time (payload can include `title`, `body`, `url`, `tag`).

> Current limitation: without a push backend, reminders work as in-app alerts/sound while Gamit is open.
