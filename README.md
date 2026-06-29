# User Management Dashboard (React + JSONPlaceholder)

A responsive CRUD dashboard for managing users. Data is fetched from and manipulated through the public **JSONPlaceholder** REST API (`https://jsonplaceholder.typicode.com/users`).

## Features

- View users in a table: **ID, First Name, Last Name, Email, Department**
- Search (first name, last name, email, department)
- Filter popup (first name, last name, email, department)
- Sort by table headers (first name, last name, email, department)
- Pagination with page sizes: **10 / 25 / 50 / 100**
- Add user (POST)
- Edit user (PUT)
- Delete user (DELETE) with confirmation modal
- Client-side form validation (including email format)
- Error handling with friendly toast notifications

## Data mapping / assumptions

JSONPlaceholder user objects contain:
- `name` (full name)
- `email`

This app applies:
- **First/Last name mapping**: splits `name` by whitespace (first token = first name, remaining tokens = last name)
- **Department mapping**: JSONPlaceholder does not provide department, so the UI uses a default department: **`IT`**
- For API payloads (POST/PUT) we send `name` and `email` fields back to JSONPlaceholder.

## Tech stack

- React (Vite)
- Axios
- TailwindCSS
- react-toastify
- react-hook-form / yup are present in dependencies, but this implementation uses lightweight internal validation to satisfy the requirements.

## Setup & Run

### 1) Install

```bash
npm install
```

### 2) Start dev server

```bash
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173/`).

### 3) Build for production

```bash
npm run build
```

## API used

Base:
- `https://jsonplaceholder.typicode.com/users`

HTTP verbs:
- `GET /users`
- `POST /users`
- `PUT /users/:id`
- `DELETE /users/:id`

Note: JSONPlaceholder simulates writes; the UI is kept in sync using local React state after successful responses.

## Folder structure

- `src/api/userService.js` — API wrapper (GET/POST/PUT/DELETE)
- `src/hooks/useUsers.js` — loads users and exposes loading/error state
- `src/utils/validators.js` — client-side form validation
- `src/utils/helpers.js` — mapping/sorting helpers
- `src/components/*` — modular UI components (table, form modal, search, filter popup, pagination, delete confirm)
- `src/App.jsx` — app state management (search/filter/sort/pagination + CRUD flows)

## Challenges / improvements (if time permits)

- Add optimistic updates + rollback on API failure.
- Persist edits/additions to a local cache (e.g., IndexedDB) for better resilience offline.
- Improve sorting to support multi-field / secondary keys.
- Add skeleton loaders for better perceived performance.
- Add unit tests for validators and filtering/sorting/pagination helpers.

