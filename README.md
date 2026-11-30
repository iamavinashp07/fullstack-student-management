# Full Stack Student Management System

React.js frontend, Node.js + Express.js backend, MySQL database.

## Features
- Register, view, edit and delete students (full CRUD)
- Search by name, roll number, email or course
- Validation in the browser (React) and on the server (Express)
- Duplicate roll number / email detection
- Responsive layout for desktop and mobile

## Project structure
```
client/   React app (Vite)
server/   Express REST API + MySQL schema
```

## Run locally
1. Create the database: run `server/database/schema.sql` in MySQL Workbench.
2. Backend:
   ```
   cd server
   copy .env.example .env     (then enter your MySQL password in .env)
   npm install
   npm start
   ```
3. Frontend (new terminal):
   ```
   cd client
   npm install
   npm run dev
   ```
4. Open http://localhost:5173

## API
| Method | URL | Purpose |
|--------|-----|---------|
| GET | /api/health | Check database connection |
| POST | /api/students | Register a student |
| GET | /api/students?search=text | List / search students |
| GET | /api/students/:id | Get one student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

## Live demo
Add your deployed link here.
