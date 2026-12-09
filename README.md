# Gamit

A simple gamified task management web app.

## Features

- Add tasks in two modes: direct or scheduled (date/time).
- Task difficulty labels with XP values: Quick (+10 XP), Main (+20 XP), Focus (+40 XP).
- Points and level tracking with an XP progress bar to the next level.
- Daily streak tracking based on completing tasks.
- Daily quest (complete 3 tasks today) with bonus XP on completion.
- Scheduled task reminders: browser notification permission request and in-app alarm sound/banner when due.
- Language switch (English / Bahasa Indonesia).
- Task and progress data saved in browser `localStorage`.
- Simple in-memory task API example in `api/tasks.js` (list/add/complete, streak and daily quest helpers).

## Project Structure

```text
.
├── AGENTS.md          # Workspace workflow rules
├── FUNCTIONS.md       # Root folder index
├── index.html         # Web app entry point
├── api/
│   ├── FUNCTIONS.md   # API folder index
│   └── tasks.js       # Simple in-memory task handler/example endpoint
└── src/
    ├── FUNCTIONS.md   # Source folder index
    ├── app.js         # App state, UI rendering, reminders, language, gamification logic
    └── styles.css     # App styles
```

## Run Locally

This project is a static web app (no package manager or build step).

1. Clone or download this repository.
2. Open `index.html` in a web browser.

> Note: Browser notification reminders work when the page is allowed to show notifications.
