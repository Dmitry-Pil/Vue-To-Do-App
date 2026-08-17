# Vue To-Do App

A multi-page Vue 3 application for creating, tracking, filtering, and completing tasks. Built as a routed task organizer with persistent browser storage — dark, typography-driven UI with urgency-coded task cards and smooth GSAP transitions.

---

## Setup

```bash
# install dependencies
npm install

# start dev server
npm run dev

# build for production
npm run build
```

---

## Features

- **Multi-page routing** — Home, Create, Detail, and About views with GSAP-powered page transitions
- **Persistent state management** — Pinia-based centralized store with automatic localStorage persistence and seeded default tasks on first load
- **Todo creation form** — title validation, optional description, optional deadline, and status toggle controls
- **Detail view** — per-task view with mark-as-done and delete actions, plus formatted deadline/status display
- **Smart filtering** — All, Pending, Finished, and Overdue task states
- **Urgency-coded cards** — color accents (green, yellow, red, grey) reflect task completion and deadline status
- **Custom date picker** — integrated deadline selection with compact card/list presentation
- **Sticky navigation** — persistent top nav bar across all routed views

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Vue 3 | UI framework |
| Vite | Dev server and build tool |
| Vue Router 4 | Client-side routing |
| Pinia | State management with localStorage persistence |
| @vuepic/vue-datepicker | Deadline selection |
| GSAP | Page transitions and animations |
| SCSS/Sass | Styling (variables, mixins, partials) |

---

## Data Persistence

All tasks are stored in the browser's `localStorage` via Pinia, with default seed tasks created on first load. No backend or external API is required — the app works fully offline after initial load.
