# College Student Management Backend

A beginner-friendly REST API built using Node.js, Express.js and MongoDB. This project demonstrates database connectivity, layered backend architecture, student registration, data retrieval, input validation and error handling.

## Features

- Connect to MongoDB using the native MongoDB driver.
- Create students and retrieve all students.
- Validate incoming student details using middleware.
- Normalize email addresses and prevent duplicate emails using a unique index.
- Return appropriate HTTP status codes.
- Store database credentials in environment variables.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework and REST API routing |
| MongoDB | NoSQL document database |
| MongoDB Node.js Driver | Database connectivity and queries |
| dotenv | Environment variable configuration |
| Postman | API testing |
| MongoDB Compass (optional) | Database visualization |

## Project Structure

```text
college-backend/
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
├── middleware/
│   └── validateStudent.js
├── models/
│   └── studentModel.js
├── routes/
│   └── studentRoutes.js
├── services/
│   └── studentService.js
├── server.js
├── .env
├── .gitignore
├── package.json
└── package-lock.json
```

| File | Responsibility |
|---|---|
| `server.js` | Loads environment variables, registers routes, connects to MongoDB and starts the server. |
| `config/db.js` | Manages the database connection and unique email index. |
| `routes/studentRoutes.js` | Maps HTTP endpoints to controller functions. |
| `middleware/validateStudent.js` | Validates student input before the controller runs. |
| `controllers/studentController.js` | Handles requests, responses and HTTP errors. |
| `services/studentService.js` | Implements business logic and duplicate email checking. |
| `models/studentModel.js` | Executes MongoDB queries. |

## Installation and Setup

### 1. Prerequisites

- Node.js and npm (developed using Node.js v22.21.0).
- A running local MongoDB server or a MongoDB Atlas cluster.
- Postman or another HTTP client for testing.

### 2. Install dependencies

Open a terminal in the project directory:

```cmd
cd /d D:\college-backend
npm install
```

If starting from scratch without a package.json file:

```cmd
npm init -y
npm install express mongodb dotenv
```

### 3. Configure environment variables

Create a `.env` file in the project root. For local MongoDB:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017
```

For MongoDB Atlas, replace the URI with the actual connection string from Atlas and configure database user permissions and network access.

Never commit real credentials. Add the following to `.gitignore`:

```gitignore
node_modules/
.env
*.log
```

### 4. Start the server

```cmd
node server.js
```

Confirmed startup output:

```text
MongoDB connected
Server running on port 5000
```

Keep the terminal open while testing. Press `Ctrl+C` to stop the server.

## Database Design

- Database: `college`
- Collection: `students`

Example student document (illustrative values):

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Ravi",
  "email": "ravi@example.com",
  "age": 21,
  "department": "CSE",
  "createdAt": "2026-11-26T16:30:00.000Z"
}
```

MongoDB stores `_id` as an ObjectId and `createdAt` as a BSON date in this implementation. They are represented as strings in the JSON response. Email is normalized and must be unique.

## API Documentation

Base URL: `http://localhost:5000`

| Method | Endpoint | Description | Expected success status |
|---|---|---|---|
| GET | `/` | Check server status | 200 OK |
| GET | `/students` | Retrieve all students | 200 OK |
| POST | `/students` | Create a student | 201 Created |

### GET /students

Open http://localhost:5000/students in a browser or send a GET request in Postman. An empty collection returns `[]`.

### POST /students

In Postman, select POST, enter `http://localhost:5000/students`, then choose Body → raw → JSON. Send:

```json
{
  "name": "Ravi",
  "email": "ravi@example.com",
  "age": 21,
  "department": "CSE"
}
```

Header: `Content-Type: application/json`

Expected response: `201 Created`, with the message `Student created successfully` and the created student in the `data` property.

### Error Responses

| Status | Meaning |
|---|---|
| 400 Bad Request | Invalid name, email, age or department |
| 409 Conflict | Email already exists |
| 500 Internal Server Error | Unexpected server or database error |

## Request Execution Flow

```mermaid
flowchart TD
    A[Client / Postman] --> B[Express server]
    B --> C[Student routes]
    C --> D[Validation middleware - POST only]
    D --> E[Controller]
    E --> F[Service / Business logic]
    F --> G[Model / Database queries]
    G --> H[Database connection]
    H --> I[(MongoDB)]
```

The database result travels back through the model, service and controller. The controller sends the HTTP response to the client. GET requests bypass student input validation.

## Testing Checklist

- [x] JavaScript syntax checks passed.
- [x] MongoDB connection established.
- [x] Express server started on port 5000.
- [ ] GET `/` returns the server status.
- [ ] GET `/students` returns a JSON array.
- [ ] POST `/students` creates a student (201).
- [ ] Duplicate email returns 409.
- [ ] Negative age returns 400.
- [ ] Verify the saved document in MongoDB Compass or Atlas.

## Troubleshooting

| Error | Solution |
|---|---|
| Cannot find module `server.js` | Verify the working directory and filename. |
| `modules is not defined` | Use `module.exports`, not `modules.exports`. |
| Cannot find module `studentService` | Ensure the filename is `studentService.js` and matches the import. |
| `await is only valid in async functions` | Check the `async` keyword and curly brackets. |
| Cannot find module `./config/db` | Check relative paths. From `server.js` use `./config/db`; from the model use `../config/db`. The service imports the model. |
| dotenv loads twice | Load dotenv once at the beginning of `server.js`. |
| MongoDB connection refused | Check the MongoDB server, connection URI and network access. |
| Unique index creation fails | Check for existing duplicate email values before creating the index. |

To check syntax without executing a file:

```cmd
node --check services/studentService.js
```

## Key Concepts Learned

- **Database Connection:** A communication link that allows an application to interact with a database.
- **REST API:** An API following REST architectural constraints to provide access to resources.
- **CRUD:** Create, Read, Update and Delete operations on data.
- **Middleware:** A function that participates in the request-response cycle and can pass control to the next handler.
- **Business Logic:** Rules that determine how an application processes data and performs operations.
- **Environment Variable:** A named configuration value available to a running process.
- **Async/Await:** JavaScript syntax for working with Promises in asynchronous code.
- **Unique Index:** A database index that prevents duplicate indexed values across documents.
- **API Testing:** The process of verifying API behavior, responses and error handling.

## Current Status and Future Improvements

The backend startup and MongoDB connection have been confirmed. API endpoint behavior and data persistence have not yet been verified. This learning project currently implements Create and Read only.

Future improvements:

- Update and Delete endpoints.
- Authentication and authorization.
- Pagination and filtering.
- Automated tests and centralized error handling.
- Frontend integration and deployment.

This project is intended for local learning and is not yet production-ready.
