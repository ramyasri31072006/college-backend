# College Backend

A beginner-friendly REST API project built with Node.js, Express.js, and MongoDB for managing college student data.

## Technologies Used

- Node.js and npm
- Express.js
- MongoDB Community Server
- MongoDB Compass
- dotenv
- Visual Studio Code

## Core Concepts

### Frontend vs Backend
The frontend is the user-facing interface. The backend receives requests, applies application logic, communicates with the database, and returns responses. This project focuses on the backend.

### Node.js and npm
Node.js is a JavaScript runtime that allows JavaScript to execute outside a browser. npm is a package manager used to install dependencies. `npm init -y` creates a `package.json` with default settings, while `npm install` installs dependencies.

### Express.js and REST APIs
Express is a Node.js web framework used to define HTTP routes and handle requests and responses. A REST API exposes resources through URLs and HTTP methods. In this project, `GET /students` retrieves student records as JSON. POST, PUT/PATCH and DELETE can be used for creating, updating and deleting records in future extensions; they are not implemented here.

### MongoDB and MongoDB Compass
MongoDB is a NoSQL document database. It stores BSON documents (similar to JSON objects) in collections within databases. Each document normally has a unique `_id`. Here, `college` is the database and `students` is the collection. MongoDB Community Server stores and serves the data; Compass is a graphical client for viewing and managing it, not the database server itself.

### MongoDB Node.js Driver
The `mongodb` package allows Node.js to communicate with MongoDB. `MongoClient` creates a client, `connect()` establishes connectivity, `client.db("college")` selects the database, and `find({}).toArray()` retrieves all documents from a collection.

### Environment Variables and dotenv
Environment variables separate configuration from application code. The `.env` file stores values such as `MONGODB_URI` and `PORT`. `require("dotenv").config()` loads them into `process.env`. Do not commit `.env` to GitHub, particularly when it contains credentials.

### Localhost and Ports
`localhost` refers to the local computer. MongoDB uses port `27017` by default; the Express application in this project uses port `5000`. They are separate services. The MongoDB URI is `mongodb://localhost:27017`, while the HTTP API URL is `http://localhost:5000/students`.

### Asynchronous JavaScript and Error Handling
Database operations take time. `async` and `await` allow the application to wait for promises without blocking the JavaScript event loop. `try...catch` handles errors in the route. The server starts after the database connection succeeds. HTTP status `200` indicates success and `500` indicates a server-side error.

### Request–Response Flow

```text
Browser / API Client
        | GET /students
        v
Node.js + Express (port 5000)
        | MongoDB driver
        v
MongoDB Server (port 27017)
        | college.students
        v
Student documents returned to Express
        | JSON response
        v
Browser / API Client
```

MongoDB Compass connects separately to the same MongoDB server to inspect or modify documents.

### Project Learning Outcomes
- Understand how a backend server and a database communicate.
- Create HTTP routes and return JSON responses.
- Configure a local database connection using environment variables.
- Understand the difference between a database server and its graphical client.
- Learn the basic structure of a Node.js project and safe GitHub practices.

## 1. Install Node.js

Download and install the LTS version from [nodejs.org](https://nodejs.org/).

Verify the installation in the VS Code terminal or Command Prompt:

```bash
node -v
npm -v
```

## 2. Initialize the Project

```bash
mkdir college-backend
cd college-backend
npm init -y
npm install express
```

Open the project folder in Visual Studio Code.

## 3. Create a Basic Express Server

Create `server.js` in the project root:

```javascript
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
```

Run the server:

```bash
node server.js
```

Open http://localhost:5000 in a browser. Expected response: `Backend is running`.

Stop the server with `Ctrl+C` before continuing.

## 4. Set Up MongoDB Compass

1. Install MongoDB Community Server and MongoDB Compass from [mongodb.com](https://www.mongodb.com/try/download/community).
2. Ensure the MongoDB service is running.
3. Open MongoDB Compass and create a new connection using `mongodb://localhost:27017`.
4. Click **Connect**.
5. Create a database named `college` and a collection named `students`.
6. Open the collection and select **Add Data > Insert Document**.
7. Insert the following sample document:

```json
{
  "name": "Ravi",
  "rollNo": 101,
  "branch": "CSE"
}
```

MongoDB Compass is a graphical interface for managing the database; MongoDB Server stores the data.

## 5. Install Backend Dependencies

In VS Code, select **Terminal > New Terminal** and run:

```bash
npm install express mongodb dotenv
```

## 6. Configure Environment Variables

Create a file named `.env` in the project root using the VS Code Explorer. Add the following content and save it:

```env
MONGODB_URI=mongodb://localhost:27017
PORT=5000
```

- `27017` is the default MongoDB port.
- `5000` is the Express server port.
- Environment variables belong in the `.env` file, not directly in Command Prompt.

## 7. Connect Express to MongoDB

Replace the basic `server.js` code with the following implementation:

```javascript
require("dotenv").config();

const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.json());

const client = new MongoClient(process.env.MONGODB_URI);

async function startServer() {
  await client.connect();
  const db = client.db("college");
  console.log("MongoDB connected");

  app.get("/", (req, res) => {
    res.send("Backend is running");
  });

  app.get("/students", async (req, res) => {
    try {
      const students = await db.collection("students").find({}).toArray();
      res.json(students);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Unable to retrieve students" });
    }
  });

  const port = process.env.PORT || 5000;
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

startServer().catch(console.error);
```

## 8. Run and Test the Backend

```bash
node server.js
```

Expected terminal output:

```text
MongoDB connected
Server running on port 5000
```

### API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/` | Check whether the backend is running |
| GET | `/students` | Retrieve all student documents |

Open http://localhost:5000/students to view student data in JSON format. MongoDB automatically generates an `_id` for each document. An empty collection returns `[]`.

## 9. Project Structure

```text
college-backend/
├── node_modules/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## 10. Prepare for GitHub

Create a `.gitignore` file containing:

```gitignore
node_modules/
.env
```

Create a `.env.example` file containing the local configuration template:

```env
MONGODB_URI=mongodb://localhost:27017
PORT=5000
```

Never commit real credentials or private database connection strings. After cloning the repository, run `npm install`, create `.env` using `.env.example`, start MongoDB, and run `node server.js`.

## Troubleshooting

| Issue | Solution |
| --- | --- |
| `MONGODB_URI is not recognized` | Put the variable inside `.env`, not in CMD. |
| MongoDB connection refused | Check that MongoDB Server is running. If needed, use `mongodb://127.0.0.1:27017`. |
| Missing module | Run `npm install` in the project directory. |
| Port already in use | Stop the previous server or change `PORT` in `.env`. |

## Project Status

This is an in-progress learning project. The setup covers a basic Express server, local MongoDB configuration, and a student retrieval endpoint. Database connectivity and API responses should be verified locally. Create, update, and delete endpoints are not implemented in this example.
