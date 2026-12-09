# Gamit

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
2. Open `index.html` in a web browser.

> Note: Browser notification reminders work when the page is allowed to show notifications.
