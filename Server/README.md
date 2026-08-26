# Collaborative To-Do List REST API

A RESTful API for managing tasks in a collaborative To-Do List application. The API provides CRUD operations, task filtering, request validation, and persistent storage using MongoDB.

## Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* Postman

## Project Structure

```text
Server/
├── models/
│   └── Task.js
├── routes/
│   └── TaskRoute.js
├── node_modules/
├── .env
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation

1. Open the project folder in Visual Studio Code.

2. Open the terminal inside the `Server` folder.

3. Install the required dependencies:

```bash
npm install
```

The main packages used by this project are:

```bash
npm install express mongoose dotenv
```

## Environment Configuration

Create a `.env` file inside the `Server` folder.

For a local MongoDB installation, use:

```text
PORT=5000
MONGO_URI=MONGO_URI=mongodb://localhost:27017/todo_db
```

The database name used in this project is:

```text
todo_db
```

The task collection is automatically created by Mongoose as:

```text
tasks
```

The `.env` file contains configuration information and should not be uploaded to GitHub.

## Database Setup

1. Start MongoDB on the local computer.

2. Open MongoDB Compass.

3. Connect to:

```text
mongodb://localhost:27017/
```

4. The `todo_db` database will be created automatically after the first task is stored.

5. The `tasks` collection will also be created automatically by Mongoose.

## Running the Server

Start the server using:

```bash
node index.js
```

For development with Nodemon:

```bash
npm run dev
```

When the server starts successfully, the terminal should display:

```text
MongoDB connected successfully
Server running on port 5000
```

The API can then be accessed at:

```text
http://localhost:5000
```

## API Endpoints

### 1. Create a Task

**POST**

```text
/api/tasks
```

Example request:

```json
{
  "title": "Complete REST API assignment",
  "description": "Finish the To-Do List API project",
  "isCompleted": false,
  "dueDate": "2026-08-20"
}
```

Successful response:

```text
201 Created
```

---

### 2. Get All Tasks

**GET**

```text
/api/tasks
```

Successful response:

```text
200 OK
```

The endpoint returns an array containing all stored tasks.

---

### 3. Filter Tasks

**GET**

```text
/api/tasks?completed=true
```

or:

```text
/api/tasks?completed=false
```

This returns tasks based on their completion status.

---

### 4. Get One Task

**GET**

```text
/api/tasks/:id
```

Example:

```text
/api/tasks/68a123456789abcdef
```

Successful response:

```text
200 OK
```

If the task does not exist:

```text
404 Not Found
```

---

### 5. Update a Task

**PUT**

```text
/api/tasks/:id
```

Example request:

```json
{
  "title": "Complete REST API assignment",
  "description": "Implementation completed",
  "isCompleted": true,
  "dueDate": "2026-08-20"
}
```

Successful response:

```text
200 OK
```

---

### 6. Delete a Task

**DELETE**

```text
/api/tasks/:id
```

Successful response:

```text
200 OK
```

The selected task is permanently removed from the database.

## Task Data Model

Each task contains the following fields:

| Field         | Type     | Description                                 |
| ------------- | -------- | ------------------------------------------- |
| `_id`         | ObjectId | Automatically generated unique identifier   |
| `title`       | String   | Required task title, maximum 100 characters |
| `description` | String   | Optional task description                   |
| `isCompleted` | Boolean  | Completion status, defaults to false        |
| `dueDate`     | Date     | Optional task deadline                      |
| `createdAt`   | Date     | Automatically generated creation timestamp  |
| `updatedAt`   | Date     | Automatically updated timestamp             |

## Validation and Error Handling

The API validates task information before storing or updating data.

Examples of responses include:

* `201 Created` — Task successfully created.
* `200 OK` — Request successfully completed.
* `400 Bad Request` — Invalid or incomplete request data.
* `404 Not Found` — Requested task does not exist.
* `500 Internal Server Error` — Unexpected server or database error.

A global error-handling mechanism is implemented in the Express application to return a controlled error response instead of exposing internal server information.

## Testing

The API can be tested using Postman.

The following operations should be tested:

1. Create a task.
2. Retrieve all tasks.
3. Filter completed and incomplete tasks.
4. Retrieve an individual task.
5. Update a task.
6. Delete a task.
7. Test invalid task data.
8. Test a nonexistent task ID.

## Security and Configuration

The `.env` file should not be committed to the public GitHub repository because it may contain database connection information.

Add the following to `.gitignore`:

```text
node_modules/
.env
```

## Author

Collaborative To-Do List REST API Project
