# Task Management API

A RESTful Task Management API built using **Node.js, Express.js, and MySQL**. This application allows users to create, retrieve, update, and delete tasks.

## Technologies Used

- Node.js
- Express.js
- MySQL
- mysql2
- dotenv
- JavaScript
- Git and GitHub

## Features

- Create a new task
- Retrieve all tasks
- Retrieve a task by ID
- Update task details
- Delete a task
- Validate task title, status, priority, and ID
- Centralized error handling
- MySQL database integration

## Project Structure

```text
day-6-assignment/
│
├── src/
│   ├── config/
│   │   └── database.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── services/
│   │   └── taskService.js
│   ├── repositories/
│   │   └── taskRepository.js
│   ├── middleware/
│   │   └── errorHandler.js
│   └── app.js
│
├── server.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/NavyaNeyilla123/day-6-taskmanagement.git
```

### 2. Navigate to the project folder

```bash
cd day-6-assignment
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create the MySQL database

```sql
CREATE DATABASE task_management;

USE task_management;

CREATE TABLE tasks (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status ENUM('Open', 'In Progress', 'Completed', 'Blocked')
        NOT NULL DEFAULT 'Open',
    priority ENUM('Low', 'Medium', 'High')
        NOT NULL DEFAULT 'Medium',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 5. Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=task_management
DB_PORT=3306
```

Replace `your_mysql_password` with your MySQL password.

### 6. Start the server

```bash
node server.js
```

Expected output:

```text
MySQL connected successfully!
Server running on port 5000
```

## API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API health |
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get task by ID |
| POST | `/tasks` | Create a task |
| PATCH | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

## Sample API Request

### Create a Task

**POST** `/api/tasks`

Request body:

```json
{
  "title": "Complete backend assignment",
  "description": "Build Task Management API",
  "status": "In Progress",
  "priority": "High"
}
```

### Update a Task

**PATCH** `/api/tasks/1`

Request body:

```json
{
  "status": "Completed"
}
```

## Task Status Values

- Open
- In Progress
- Completed
- Blocked

## Task Priority Values

- Low
- Medium
- High

## Architecture

The application follows a layered architecture:

1. **Routes:** Defines API endpoints.
2. **Controllers:** Handles HTTP requests and responses.
3. **Services:** Contains validation and business logic.
4. **Repositories:** Executes database queries.
5. **Database:** Stores task information.
6. **Middleware:** Handles errors centrally.

## Author

**Navya Neyyala**

GitHub: [NavyaNeyilla123](https://github.com/NavyaNeyilla123)
