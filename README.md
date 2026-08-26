# Collaborative To-Do List Application

A full-stack Collaborative To-Do List application consisting of a RESTful backend API and a React-based frontend interface.

The project allows users to create accounts, authenticate using JSON Web Tokens (JWT), and manage their tasks through a user-friendly web interface. The backend provides RESTful CRUD operations with MongoDB persistence, while the frontend communicates with the backend API using Axios.

---

# Project Overview

The Collaborative To-Do List Application was developed in two stages.

The first stage focused on developing a RESTful backend API for managing tasks. The backend provides CRUD operations, task filtering, validation, error handling, and MongoDB persistence.

The second stage extends the project by implementing a React frontend interface. The frontend provides user registration and login, JWT-based authentication, protected dashboard access, task creation, task viewing, task editing, task completion, and task deletion.

The final application therefore provides a complete full-stack task management system.

---

# Technologies Used

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- Postman

## Frontend

- React
- Vite
- Axios
- React Router DOM
- JavaScript
- HTML
- CSS

## Development Tools

- Visual Studio Code
- MongoDB Compass
- Git
- GitHub
- Postman

---

# Project Structure

The project is organized into separate frontend and backend directories.

```text
todo_app/
│
├── Server/
│   ├── models/
│   │   ├── Task.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── TaskRoute.js
│   │   └── AuthRoute.js
│   │
│   ├── node_modules/
│   ├── .env
│   ├── index.js
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
│
├── ToDo-UI/
│   ├── src/
│   │   ├── api/
│   │   │   └── apiClient.js
│   │   │
│   │   ├── components/
│   │   │   ├── TaskForm.jsx
│   │   │   └── TasksTable.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── Dashboard.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
└── README.md
