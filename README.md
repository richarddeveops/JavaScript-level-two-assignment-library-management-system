# Libra — Digital Library Management System

A responsive digital library built with **HTML, CSS and Vanilla JavaScript**. This project focuses on the core Level Two assignment requirements and keeps the application JavaScript beginner-friendly.

## Features

- Add books with title, author, genre, publication year, optional cover URL and availability status.
- Generate a unique ID for each book.
- Save the book collection in LocalStorage.
- Display books as responsive cards with a cover or a built-in placeholder.
- Search by book title and author as the user types.
- Filter by genre and availability status.
- Combine search, genre filters and status filters.
- Change a book between Available and Borrowed.
- Edit and delete book details.
- View total, available and borrowed book statistics.
- Sort by title (A–Z), publication year or recently added.

## JavaScript approach

The application uses normal functions, variables, arrays, objects, loops, conditionals, basic array methods, getElementById(), innerHTML, inline HTML event attributes and LocalStorage.

The app does not use querySelector(), textContent, addEventListener(), import or export in its browser application code.

## Run locally

Use Node.js 20 or newer for the verification scripts. No package installation is required.

    python3 -m http.server 8100

Open http://localhost:8100 in your browser.

## Verify

    npm run check
    npm test
    npm run verify

## Data storage

Books are saved in the browser's LocalStorage. Records stay in that browser and are not synced to another device. Clearing browser site data can remove the collection.

## Project structure

- index.html — page structure, form, filters and book collection area
- styles.css — main layout and responsive styles
- src/books.css — book form and catalogue card styles
- src/app.js — add, display, search, filter, edit, delete and status functions
- src/storage.js — LocalStorage loading and saving
- src/domain.js and tests/ — small validation helpers and their tests used by the verification scripts
