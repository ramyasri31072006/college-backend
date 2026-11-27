# Database Learning Notes

## Learning roadmap

| Topic | Status |
|---|---|
| 1. Database fundamentals | Covered |
| 2. SQL & NoSQL | Covered |
| 3. Database connection | Covered |
| 4. CRUD operations | Covered |
| 5. API fundamentals | Covered |
| 6. Backend integration | Covered |
| 7. Supabase practical | Upcoming |
| 8. MongoDB practical | Upcoming (introductory backend already built) |
| 9. Security | Upcoming |
| 10. Advanced concepts | Upcoming |
| 11. AI integration | Upcoming |
| 12. Real-time project | Upcoming |

Progress: 6/12 topics (50%). MongoDB connection and Express startup confirmed; API tests not yet confirmed.

## 1. Database fundamentals

- **Database:** An organized collection of data that can be stored, accessed, managed and updated.
- **DBMS:** Software used to create, manage and access databases.
- **RDBMS:** A database management system based on the relational model, typically representing data in tables.
- **Table:** A collection of related data organized into rows and columns.
- **Row:** A single record in a table.
- **Column:** A named attribute of a table.
- **Document:** A structured record containing fields and values.
- **Collection:** A group of documents in a document database.
- **Schema:** The structure and rules that define how data is organized.
- **Primary key:** A column or combination of columns that uniquely identifies a row.
- **Foreign key:** A column or combination of columns that references a key in another or the same table.
- **Query:** A request to retrieve or manipulate database data.
- **Data type:** A classification that defines the kind of value a field can contain.

Example table:

| id | name | age | department |
|---|---|---|---|
| 1 | Ravi | 21 | CSE |
| 2 | Priya | 22 | ECE |

Common data types: integer, text, boolean, date, decimal, JSON.

## 2. SQL and NoSQL

**SQL (Structured Query Language):** A language used to define, query and manipulate data in relational databases.

**NoSQL:** A family of database systems that use non-relational data models, such as documents, key-value pairs, graphs and wide columns.

| SQL databases | NoSQL databases |
|---|---|
| Typically tables and relationships | Various non-relational models |
| Usually predefined schema | Often flexible schema |
| SQL queries | Database-specific query interfaces |
| PostgreSQL, MySQL | MongoDB, Redis, Neo4j, Cassandra |

**PostgreSQL:** An open-source object-relational database management system.

**Supabase:** A backend-as-a-service platform built around PostgreSQL, providing APIs, authentication, storage and realtime capabilities.

**BaaS:** Backend as a Service is a cloud service model that provides ready-to-use backend capabilities.

**MongoDB:** A document-oriented NoSQL database that stores documents in collections.

**BSON:** A binary serialization format used by MongoDB to represent documents.

**MongoDB Atlas:** A managed cloud database service for MongoDB.

SQL example:
```sql
SELECT * FROM students WHERE department = 'CSE';
```
MongoDB shell example:
```javascript
db.students.find({ department: 'CSE' });
```
Choose a relational database for structured relationships and constraints; consider a document database for document-centric data and flexible structures. Both can support sophisticated applications.

## 3. Database connection

- **Database connection:** A communication channel between an application and a database server.
- **Server:** A system or program that provides services to clients.
- **Client:** A program that requests services from a server.
- **Local database:** A database running on a local machine or local environment.
- **Cloud database:** A database hosted on cloud infrastructure.
- **IP address:** A numerical address identifying a network interface.
- **Localhost:** A hostname referring to the local computer, commonly resolving to loopback addresses.
- **Port:** A numbered network endpoint used to identify a service.
- **Connection string:** A string containing information needed to connect to a database.
- **Credentials:** Information used to establish an identity, such as usernames and passwords.
- **Authentication:** Verifying an identity.
- **Authorization:** Determining which actions an identity is permitted to perform.
- **API key:** A token used to identify or authorize an application or API request, depending on the service.
- **Driver:** Software that allows an application to communicate with a database using its protocol.
- **SDK:** A software development kit containing tools and libraries for integrating with a platform.
- **Environment variable:** A named configuration value available to a running process.

Example connection strings (placeholders only):
```text
postgresql://user:password@host:5432/database
mongodb://localhost:27017
mongodb+srv://user:password@cluster.example.mongodb.net/
```

### Supabase API to PostgreSQL

```mermaid
flowchart TD
 A[Frontend] --> B[Supabase SDK]
 B -->|HTTPS| C[API gateway]
 C --> D[PostgREST]
 D -->|Database connection pool| E[PostgreSQL]
 E -->|Results| D
 D -->|JSON response| A
```

**API gateway:** A service that receives and routes API requests.

**PostgREST:** A server that exposes a REST API over a PostgreSQL database.

**Connection pooling:** Reusing a managed set of database connections instead of creating a new connection for every request.

**Database protocol:** The rules and message formats used to communicate with a database server.

```javascript
const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
const { data, error } = await supabase.from('students').select('*');
```
This snippet assumes an async context. `createClient` initializes an API client, not a direct PostgreSQL connection. A table request travels over HTTPS; PostgREST interacts with PostgreSQL, subject to database permissions and row-level security (RLS). A publishable key may be used in a frontend with proper policies; privileged keys and database passwords must remain server-side.

### MongoDB direct driver connection
```javascript
const { MongoClient } = require('mongodb');
const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
const db = client.db('college');
```
This snippet also assumes an async context. The MongoDB driver manages connections to MongoDB.

## 4. CRUD operations

**CRUD:** Create, Read, Update and Delete are the four fundamental data operations.

| Operation | SQL | MongoDB collection method | Supabase SDK |
|---|---|---|---|
| Create | INSERT | insertOne | insert |
| Read | SELECT | find | select |
| Update | UPDATE | updateOne | update |
| Delete | DELETE | deleteOne | delete |

```sql
INSERT INTO students (id, name, age, department) VALUES (4, 'Anjali', 20, 'CSE');
SELECT * FROM students WHERE department = 'CSE';
UPDATE students SET age = 22 WHERE id = 1;
DELETE FROM students WHERE id = 3;
```
```javascript
// MongoDB driver, inside an async function
await collection.insertOne({ name: 'Anjali', age: 20, department: 'CSE' });
await collection.find({ department: 'CSE' }).toArray();
await collection.updateOne({ name: 'Ravi' }, { $set: { age: 22 } });
await collection.deleteOne({ name: 'Ram' });
```
```javascript
// Supabase SDK, inside an async function
await supabase.from('students').insert({ name: 'Anjali', age: 20, department: 'CSE' });
await supabase.from('students').select('*').eq('department', 'CSE');
await supabase.from('students').update({ age: 22 }).eq('id', 1);
await supabase.from('students').delete().eq('id', 3);
```

- **Filtering:** Selecting records that satisfy specified conditions.
- **Projection:** Selecting specific fields or columns from records.
- **Sorting:** Arranging results in a specified order.
- **Limit:** Restricting the number of returned records.
- **WHERE clause:** A SQL clause that restricts the rows affected by a statement.

Always verify update and delete filters. In real applications use unique identifiers rather than names, and handle returned errors.

## 5. API fundamentals

- **API:** An Application Programming Interface defines how software components communicate.
- **HTTP:** Hypertext Transfer Protocol is a protocol for exchanging requests and responses.
- **HTTPS:** HTTP protected using TLS encryption.
- **TLS:** A protocol that protects data in transit through encryption and authentication.
- **REST:** An architectural style for distributed systems that uses constraints such as statelessness and a uniform interface.
- **Resource:** An entity exposed through an API.
- **Statelessness:** Each request contains the information necessary for the server to process it without relying on stored client session context.
- **Endpoint:** A location at which an API resource or operation can be accessed.
- **Path parameter:** A variable embedded in the URL path, e.g. `/students/123`.
- **Query parameter:** A value supplied in the URL query string, e.g. `/students?department=CSE`.
- **Request:** A message sent by a client to a server.
- **Response:** A message returned by a server to a client.
- **Header:** Metadata accompanying an HTTP message.
- **Body:** The content carried by an HTTP message.
- **JSON:** JavaScript Object Notation is a text format for exchanging structured data.
- **Serialization:** Converting data into a representation suitable for storage or transmission.
- **Deserialization:** Reconstructing data from its serialized representation.
- **Access token:** A credential representing permission to access protected resources.
- **JWT:** JSON Web Token is a compact format for representing claims; signed JWTs commonly contain a header, payload and signature.
- **CORS:** Cross-Origin Resource Sharing is a browser mechanism that uses HTTP headers to control cross-origin access.

```javascript
const text = JSON.stringify({ name: 'Ravi' });
const object = JSON.parse(text);
```

| Method | Typical purpose |
|---|---|
| GET | Retrieve |
| POST | Create or submit |
| PUT | Replace resource state |
| PATCH | Partially update |
| DELETE | Remove |

| Status | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Authentication required or invalid |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 429 | Too Many Requests |
| 500 | Internal Server Error |
| 503 | Service Unavailable |

Fetch example (inside an async function):
```javascript
const response = await fetch('http://localhost:5000/students');
if (!response.ok) throw new Error(`HTTP ${response.status}`);
const students = await response.json();
```

## 6. Backend integration

- **Backend:** The server-side part of an application that handles requests, business logic and data access.
- **Business logic:** Rules governing how an application processes data and operations.
- **Node.js:** A JavaScript runtime that executes JavaScript outside the browser.
- **npm:** A package manager and ecosystem for JavaScript packages.
- **Express:** A web application framework for Node.js.
- **Routing:** Mapping incoming requests to appropriate handlers.
- **Route handler:** A function that processes requests matching a route.
- **Middleware:** A function that participates in request processing before or between handlers.
- **Validation:** Checking whether input satisfies specified rules.
- **Promise:** An object representing the eventual completion or failure of an asynchronous operation.
- **async:** A keyword that declares an asynchronous function that returns a Promise.
- **await:** A keyword that suspends an async function until a Promise settles, without blocking the entire application.
- **try/catch:** A language construct for handling exceptions.
- **MVC:** Model-View-Controller is an architectural pattern separating data, presentation and request/control logic.

### College backend practical

```text
college-backend/
├── config/db.js
├── models/studentModel.js
├── services/studentService.js
├── controllers/studentController.js
├── middleware/validateStudent.js
├── routes/studentRoutes.js
├── server.js
├── .env
├── .gitignore
├── package.json
└── package-lock.json
```

| Layer | Responsibility |
|---|---|
| config | Connect to MongoDB and expose database handle |
| model | Execute database queries |
| service | Normalize email, check duplicates, apply business rules |
| controller | Handle HTTP requests and responses |
| middleware | Validate input and call next() |
| routes | Map GET and POST endpoints |
| server | Load configuration, register routes and start server |

```mermaid
flowchart TD
 A[Postman or frontend] --> B[Express server]
 B --> C[Routes]
 C --> D[Validation middleware for POST]
 D --> E[Controller]
 C -->|GET| E
 E --> F[Service]
 F --> G[Model]
 G --> H[MongoDB driver / connection]
 H --> I[MongoDB college.students]
```
Responses travel back through the layers to the client. Supabase can also be used directly through its API when appropriate; a custom backend is not always required.

### Setup
```cmd
cd /d D:\college-backend
npm install express mongodb dotenv
node server.js
```
`.env` for local MongoDB:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017
```
`.gitignore`:
```gitignore
node_modules/
.env
*.log
```

### Key code patterns
```javascript
// Model: insert a document and return its generated ID
const result = await getDB().collection('students').insertOne(student);
return { ...student, _id: result.insertedId };
```
**Spread operator:** The `...` syntax copies enumerable own properties into a new object in an object literal. Later properties override earlier properties with the same key.

**ObjectId:** A 12-byte BSON identifier commonly used for MongoDB document IDs.

The return statement does not insert data again. `insertOne()` performs the insertion; the returned object includes the generated ID.

```javascript
// Service: duplicate email handling
async function addStudent(data) {
    const email = data.email.trim().toLowerCase();
    const existingStudent = await Student.findByEmail(email);
    if (existingStudent) {
        const error = new Error('Student with this email already exists');
        error.status = 409;
        throw error;
    }
    return await Student.createStudent({
        name: data.name.trim(), email, age: data.age,
        department: data.department.trim(), createdAt: new Date()
    });
}
```
A unique database index on email prevents duplicates even when requests arrive concurrently. Existing duplicates can cause index creation to fail.

### Troubleshooting learned

| Error | Cause / solution |
|---|---|
| Cannot find server.js | Verify current directory and saved filename |
| modules is not defined | Use `module.exports`, not `modules.exports` |
| Cannot find ../services/studentService | Match filename exactly; remove extra `s` |
| await is only valid in async functions | Keep await inside the async function; check braces |
| error is not defined | Keep block-scoped error variable inside its if block |
| Cannot find ./config/db from services | Wrong relative path or wrong code pasted into service; import `../models/studentModel` |
| dotenv loaded twice | Load dotenv once in server.js |
| Cloud Agent cannot send requests to localhost | Use Postman Desktop Agent or desktop application |

**Scope:** The region of a program in which an identifier can be accessed.

**Block scope:** Variables declared with let or const are restricted to their enclosing block.

**Function scope:** Local identifiers are accessible within their enclosing function, subject to block scope rules.

**Syntax error:** An error caused by violating the grammar of a programming language.

**Runtime error:** An error occurring during program execution.

```cmd
node --check services/studentService.js
node server.js
```
Syntax checks do not verify module resolution, database connectivity or business logic.

Confirmed terminal output:
```text
MongoDB connected
Server running on port 5000
```

## 7. Supplement: Postman and API testing

**Postman:** An API development and testing platform used to create, send, test, document and manage API requests.

**API client:** Software that sends API requests and receives responses.

**API testing:** Verifying API functionality, correctness, reliability and error handling through requests and response validation.

| Postman component | Purpose |
|---|---|
| Method / URL | Specify operation and endpoint |
| Params | Query parameters |
| Authorization | Configure credentials |
| Headers | Request metadata |
| Body | Request data |
| Scripts | Pre-request and post-response JavaScript |
| Send | Execute request |
| Response | Inspect status, headers, body, time and size |

**Collection:** An organized group of saved API requests.

**Workspace:** An environment for organizing and collaborating on API resources.

**Environment variable (Postman):** A reusable key-value configuration entry, such as `base_url`.

Example: `{{base_url}}/students`, where `base_url` is `http://localhost:5000`.

**Cloud Agent:** Sends requests from remote cloud infrastructure and cannot directly reach your computer's localhost.

**Desktop Agent:** Runs locally and enables requests to local and private network resources.

**Test case:** A set of inputs, conditions and expected results used to verify functionality.

**Positive testing:** Testing with valid inputs.

**Negative testing:** Testing with invalid inputs or unexpected conditions.

**Functional testing:** Verifying required behavior.

**Integration testing:** Verifying interactions between components.

**Regression testing:** Checking that existing functionality still works after changes.

**Security testing:** Checking security controls and permissions.

**Performance testing:** Evaluating response time and behavior under load.

**Automated API testing:** Using scripts and tools to execute requests and validate responses automatically.

**Assertion:** A condition that checks whether an actual result satisfies an expected result.

### Practical tests (expected results)

Keep the backend CMD window running. Use Postman Desktop Agent or desktop app. For POST choose Body → raw → JSON.

```http
POST http://localhost:5000/students
Content-Type: application/json
```
```json
{
  "name": "Ravi",
  "email": "ravi@example.com",
  "age": 21,
  "department": "CSE"
}
```

- [ ] GET `/students`: 200 OK; empty array if no records exist.
- [ ] POST valid student with unused email: 201 Created.
- [ ] GET `/students`: verify saved student and generated ID.
- [ ] POST same email again: 409 Conflict.
- [ ] POST negative age: 400 Bad Request.
- [ ] GET nonexistent endpoint: 404 Not Found.

Verify records in MongoDB Compass using the same database connection: `college` → `students` → Documents.

Alternative GET test in a new Windows CMD window:
```cmd
curl -i http://localhost:5000/students
```

Postman Scripts → Post-response, for a GET request:
```javascript
pm.test('Status code is 200', function () {
    pm.response.to.have.status(200);
});
pm.test('Response is an array', function () {
    pm.expect(pm.response.json()).to.be.an('array');
});
pm.test('Response time is below 1000ms', function () {
    pm.expect(pm.response.responseTime).to.be.below(1000);
});
```
The response time threshold is an example, not a measured performance guarantee.

## Revision questions

1. What is the difference between SQL and NoSQL?
2. How does Supabase communicate with PostgreSQL?
3. What is the difference between a driver and an SDK?
4. What are the four CRUD operations?
5. What is the difference between PUT and PATCH?
6. Why are async and await used for database operations?
7. What are the responsibilities of the model, service and controller?
8. Why is a unique email index useful?
9. What is the difference between syntax and runtime errors?
10. Why cannot Postman Cloud Agent access localhost?
11. What is the difference between 400, 409 and 500?
12. How can you verify a student was saved successfully?

## Current status and next steps

The backend startup and MongoDB connection were confirmed in the terminal. API testing was introduced, but successful GET/POST and validation responses have not yet been reported. The current project implements Create and Read only; Update, Delete, authentication and production security are not implemented. Code fragments here are learning examples, not a complete runnable replacement for the project files.

Next roadmap topic: **Supabase Practical** — project setup, table editor, SQL editor, API keys, CRUD, authentication, RLS, storage and realtime.
