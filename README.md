# Task CRUD API

A simple RESTful Task management API built with Node.js, Express, and MongoDB. This project demonstrates clean MVC organization, environment configuration, request logging, and centralized error handling.

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Morgan
- dotenv

## Setup Instructions

1. Clone the repository or download the project files.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the project root with the required environment variables.
4. Start the server:
   ```bash
   npm run dev
   ```

The default server runs on `http://localhost:5000`.

## Environment Variables

Create a `.env` file with the following values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/task1db
NODE_ENV=development
```

- `PORT` — server port
- `MONGO_URI` — MongoDB connection string
- `NODE_ENV` — environment mode (`development` or `production`)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Replace an existing task |
| PATCH | `/api/tasks/:id` | Update one or more fields of a task |
| DELETE | `/api/tasks/:id` | Delete a task |

The API also supports `/api/items` endpoints with the same structure for item management.
| PATCH | `/api/tasks/:id` | Update one or more fields of a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Example Requests

### Create a Task

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Finish report", "description": "Write the monthly summary", "completed": false}'
```

### Get All Tasks

```bash
curl http://localhost:5000/api/tasks
```

### Get Task by ID

```bash
curl http://localhost:5000/api/tasks/<taskId>
```

### Update a Task

```bash
curl -X PATCH http://localhost:5000/api/tasks/<taskId> \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

### Delete a Task

```bash
curl -X DELETE http://localhost:5000/api/tasks/<taskId>
```

## Notes

- Validation errors return `400 Bad Request` with a list of validation messages.
- Missing resources return `404 Not Found`.
- Error stack traces are hidden in production mode.
