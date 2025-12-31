# Task Manager (Full-stack)

✅ **A simple task management app with Authentication, Tasks CRUD, pagination, and a minimal React frontend.**

---

## Project Overview
This repository contains both the Backend (Express + MongoDB) and Frontend (React + Vite) for a simple Task Manager app.

- Backend exposes REST APIs for user registration, login (JWT), and tasks CRUD.
- Frontend provides authentication UI, task creation, list with pagination, and task management.

---

## Features
- User registration & login (JWT)
- Create, read, update, delete (CRUD) tasks
- Task attributes: title, description, due date, priority, status
- Task ownership (each user sees their own tasks only)
- Pagination on the tasks list
- Minimal React frontend to interact with the API

---

## Tech Stack
- Backend: Node.js, Express, Mongoose, JWT, bcrypt
- Frontend: React, Vite, Axios, React Router
- Database: MongoDB

---

## Repository Structure
Top-level folders:

- `Task Management Backend/` — Backend server
  - `server.js` — App entry
  - `config/db.js` — MongoDB connection
  - `controllers/` — Business logic
  - `routes/` — API routes
  - `models/` — Mongoose models (`User`, `Task`)
  - `middleware/` — JWT auth middleware

- `Task Management Frontend/` — React app
  - `src/api/axios.js` — base Axios instance + auth header
  - `src/pages/` — main pages (Login, Register, Dashboard, TaskForm,..)
  - `src/components/` — small UI components

---

## Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- npm or yarn
- MongoDB (URI to a running instance or Atlas)

### Backend Setup
1. Open a terminal and go to the backend folder:

```bash
cd "Task Management Backend"
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the backend folder (example below in [Environment Variables](#environment-variables)).

4. Start the server (development):

```bash
npm run dev
```

You should see: `Server running on port 5000` and `MongoDB Connected`.

> The backend server serves API under `http://localhost:5000/api` by default.

### Frontend Setup
1. Open a new terminal, go to the frontend folder:

```bash
cd "Task Management Frontend"
```

2. Install dependencies:

```bash
npm install
```

3. Start the dev server:

```bash
npm run dev
```

Open your browser at the address that Vite prints (usually `http://localhost:5173`) and you can use the app.

---

## API Documentation
Base URL: `http://localhost:5000/api`

### Authentication
- POST `/auth/register`
  - Body: `{ name, email, password }`
  - Response: `{ message: "User registered successfully" }`
- POST `/auth/login`
  - Body: `{ email, password }`
  - Response: `{ token }` (JWT, expires in 1 day)

Example curl - Register:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"secret"}'
```

Example curl - Login:

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"secret"}'
```

> On success, the login response contains a `token`. Include it in subsequent requests:
>
> `Authorization: Bearer <token>`

### Tasks Endpoints (Authentication required)
- GET `/tasks?page=1` — list tasks for the authenticated user (paginated)
- POST `/tasks` — create a new task
  - Body: `{ title, description, dueDate, priority }`
- GET `/tasks/:id` — get task by id
- PATCH `/tasks/:id` — update task (partial updates allowed)
- DELETE `/tasks/:id` — delete task

Example curl - Create Task:

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"title":"Finish report","description":"...","dueDate":"2026-01-15","priority":"High"}'
```

Error responses include relevant HTTP status codes and an object like `{ message: "..." }`.

---

## Models (summary)
- User
  - `name` (String)
  - `email` (String, unique)
  - `password` (String, hashed)

- Task
  - `title` (String)
  - `description` (String)
  - `dueDate` (String)
  - `priority` (String: Low, Medium, High)
  - `status` (String: pending, completed)
  - `assignedTo` (ObjectId -> User)

---

## Pagination
The backend returns tasks in pages of 5 (configurable in code). Use `?page=1`, `?page=2`, etc. The frontend expects `res.data.tasks` and maps accordingly.

---

## Environment Variables
Create a `.env` file in `Task Management Backend/` with at least:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

Keep secrets safe; do not commit `.env` to version control.

---

## Scripts
Backend
- `npm start` — run `node server.js` (production)
- `npm run dev` — run `nodemon server.js` (dev)

Frontend
- `npm run dev` — start Vite dev server
- `npm run build` — build for production
- `npm run preview` — preview the built site

---

## Deployment Notes
- Backend: set `MONGO_URI` and `JWT_SECRET` in your host environment. Use a process manager (e.g., PM2) or platform (Heroku, Render, Railway) to run the server.
- Frontend: build with `npm run build` and serve the `dist` on a static host (Netlify, Vercel, or serve through the backend).
- Ensure CORS and environment configuration are set correctly for production.

---

## Contributing
1. Fork the repo
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit your changes
4. Open a Pull Request

Please keep changes focused and include tests where applicable.

---

## Troubleshooting
- `MongoDB Connected` not shown: verify `MONGO_URI` and network access.
- `Invalid Token` or 401: ensure the `Authorization` header uses the token returned by `/auth/login` and follows `Bearer <token>` format.
- Frontend cannot reach backend: confirm backend is running and `src/api/axios.js` baseURL matches backend host.

---

---

> Built with ❤️ — enjoy developing!
