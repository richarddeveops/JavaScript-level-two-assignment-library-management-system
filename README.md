# Libra — Library Management System

A responsive, beginner-friendly library management system built with **HTML, CSS and Vanilla JavaScript**. It is designed as a practical Level Two JavaScript project and intentionally avoids frameworks and a backend.

## Features

- Dashboard with catalogue, member and circulation summaries.
- Book catalogue: add, edit, search and delete titles; track total and available copies.
- Member directory: register, edit and search members; prevent duplicate email addresses.
- Borrowing and returns: issue available copies, set due dates, record returns and track overdue loans.
- LocalStorage persistence for books, members and loan records.
- Four switchable themes: Blue, Dark, Warm and Forest. The selected theme is remembered.
- Reports: category breakdown, overdue list, circulation status and CSV export.
- Responsive layout for desktop and mobile.

## Run locally

No build step or dependencies are required for the app itself. Because JavaScript modules are used, serve the folder through a local HTTP server rather than opening the HTML file directly.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Tests

Node.js 20 or newer is recommended.

```bash
npm run check
npm test
npm run verify
```

## Data and privacy

Application records are stored in the current browser using LocalStorage. They are not synced to another device and can be lost if browser site data is cleared. Export circulation records before clearing browser data. This starter version does not include accounts, cloud backup, fines, or multi-user access.

## Project structure

- `index.html` — application shell and navigation
- `styles.css` — base design tokens and responsive layout
- `src/app.js` — routing, state and UI event handling
- `src/books.js`, `src/members.js`, `src/circulation.js` — feature views
- `src/storage.js` — browser persistence
- `src/themes.js` — theme preference
- `src/reports.js` — analytics and export
- `src/domain.js` — pure validation helpers
- `tests/` — automated domain tests

## Important limitations

This is a single-browser demonstration, not a production library platform. It has no authentication, server-side database, role permissions, automated backups or multi-device sync. Firebase can be introduced as a later phase without pretending LocalStorage is a secure shared database.
