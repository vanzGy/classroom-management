# Classroom Management System

This project is a classroom management system built to manage classes, teachers, subjects, and levels.

The main goal of this project is to show a clean full-stack structure, clear database relationships, backend validation, and a Docker-based setup that allows the whole project to run consistently across different machines.

---

## Project Purpose

This system helps users manage:

- Classes
- Teachers
- Subjects
- Levels

A class belongs to one level and is assigned to one teacher.  
A teacher teaches one subject.  
Subjects and levels are stored in separate tables so the system avoids duplicated or inconsistent text values.

---

## Tech Stack

| Area      | Technology                      |
| --------- | ------------------------------- |
| Frontend  | React, TypeScript, MUI          |
| Backend   | Node.js, Express.js, TypeScript |
| Database  | PostgreSQL                      |
| Container | Docker, Docker Compose          |
| API Style | REST API                        |

---

## Assumption

The following assumptions were made when designing this project:

1. One class can only have one assigned teacher.
2. One teacher can only be assigned to one class at a time.
3. A teacher must belong to one subject.
4. A class must belong to one level.
5. Subject and level values should not be typed freely by users because they are fixed reference data.
6. Teacher email should be unique because email is used to identify a teacher.
7. Class name should be unique to avoid duplicate class records.
8. The project is designed for internal school administration, not public user registration.
9. Initial subject and level data can be seeded when the database container starts.
10. Docker is used so recruiters can run the project without manually installing PostgreSQL or setting up the schema.

---

## Database Design

The database is designed using relational tables because the data has clear relationships.

### Tables

| Table      | Purpose                            |
| ---------- | ---------------------------------- |
| `levels`   | Stores available school levels     |
| `subjects` | Stores available teaching subjects |
| `teachers` | Stores teacher information         |
| `classes`  | Stores class information           |

---

## Table Relationship

```mermaid
erDiagram
    LEVELS ||--o{ CLASSES : has
    SUBJECTS ||--o{ TEACHERS : has
    TEACHERS ||--o| CLASSES : assigned_to

    LEVELS {
        uuid id PK
        varchar name
    }

    SUBJECTS {
        uuid id PK
        varchar name
    }

    TEACHERS {
        uuid id PK
        varchar name
        varchar email
        varchar contact_number
        uuid subject_id FK
    }

    CLASSES {
        uuid id PK
        varchar name
        uuid level_id FK
        uuid teacher_id FK
    }
```

---

## Relationship Explanation

### Level to Class

One level can have many classes.

Example:

- Primary 1 can have Class 1A, Class 1B, and Class 1C.
- Each class belongs to only one level.

This is why `classes` stores `level_id` as a foreign key.

---

### Subject to Teacher

One subject can have many teachers.

Example:

- Mathematics can have multiple teachers.
- Each teacher is assigned to one subject.

This is why `teachers` stores `subject_id` as a foreign key.

---

### Teacher to Class

One teacher can be assigned to one class.

This design keeps class ownership simple and avoids having multiple teachers accidentally assigned as the main teacher of the same class.

This is why `classes` stores `teacher_id` as a foreign key.

---

## Why This System Design Was Selected

### 1. Relational Database Instead of Plain Text Fields

Instead of storing level and subject directly as text inside the `classes` and `teachers` tables, this project uses separate `levels` and `subjects` tables.

Chosen design:

```txt
classes.level_id -> levels.id
teachers.subject_id -> subjects.id
```

Alternative design:

```txt
classes.level = "Primary 1"
teachers.subject = "Math"
```

The selected design is better because:

- It prevents spelling mistakes such as `Math`, `math`, `Mathematics`.
- It avoids duplicated data.
- It makes dropdown values easier to manage from the database.
- It keeps the database normalized.
- It allows subject and level names to be updated in one place.

---

### 2. Foreign Keys Instead of Uncontrolled IDs

Foreign keys are used to make sure the data is valid.

For example, a teacher cannot be created with a `subject_id` that does not exist.  
A class cannot be created with a `level_id` or `teacher_id` that does not exist.

This improves data integrity and helps the backend return clearer error messages.

---

### 3. Backend Validation Instead of Only Frontend Validation

The frontend validates required fields for better user experience, but the backend also validates the request before saving data.

This is important because frontend validation can be bypassed.

The backend checks:

- Required fields
- Correct data type
- Existing foreign key records
- Unique class name
- Unique teacher email
- Valid request body

This makes the system safer and more reliable.

---

### 4. MVC-style Backend Structure

The backend is separated into route, controller, service, and database logic.

This makes the code easier to maintain.

Example structure:

```txt
backend/
  src/
    controllers/
    routes/
    services/
    db/
    types/
```

This design was selected instead of placing all logic inside one file because:

- Routes only handle API paths.
- Controllers handle request and response.
- Services handle business logic.
- Database files handle queries.
- Code is easier to test and debug.

---

### 5. Docker Compose Instead of Manual Setup

Docker Compose is used so the frontend, backend, and database can run together with one command.

This is better than asking the recruiter to manually install PostgreSQL, create tables, seed data, and run multiple terminals.

With Docker, the recruiter can run:

```bash
docker compose up --build
```

The project will start with the correct environment, database, tables, and seed data.

---

## API Overview

### Class APIs

| Method | Endpoint              | Purpose            |
| ------ | --------------------- | ------------------ |
| `GET`  | `/api/classes`        | Get all classes    |
| `POST` | `/api/classes/create` | Create a new class |

### Teacher APIs

| Method | Endpoint               | Purpose              |
| ------ | ---------------------- | -------------------- |
| `GET`  | `/api/teachers`        | Get all teachers     |
| `POST` | `/api/teachers/create` | Create a new teacher |

### Subject APIs

| Method | Endpoint        | Purpose          |
| ------ | --------------- | ---------------- |
| `GET`  | `/api/subjects` | Get all subjects |

### Level APIs

| Method | Endpoint      | Purpose        |
| ------ | ------------- | -------------- |
| `GET`  | `/api/levels` | Get all levels |

---

## Example Data Flow

### Create Teacher

1. User enters teacher name, email, contact number, and subject.
2. Frontend checks that all fields are filled.
3. Frontend sends the request to the backend.
4. Backend checks that the subject exists.
5. Backend checks that the email is unique.
6. Backend creates the teacher.
7. Frontend updates the teacher list without refreshing the page.

---

### Create Class

1. User enters class name.
2. User selects a level.
3. User selects a teacher.
4. Frontend checks that all fields are filled.
5. Backend checks that the level exists.
6. Backend checks that the teacher exists.
7. Backend checks that the class name is unique.
8. Backend creates the class.
9. Frontend updates the class list without refreshing the page.

---

## How to Run the Project with Docker

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd <your-project-folder>
```

---

### 2. Create Environment Files

Create the required `.env` files if they are not already included.

Example backend `.env`:

```env
PORT=5000
DB_HOST=db
DB_PORT=5432
DB_NAME=classroom_db
DB_USER=postgres
DB_PASSWORD=postgres
```

Example frontend `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

The exact values may be different depending on your `docker-compose.yml`.

---

### 3. Start the Project

```bash
docker compose up --build
```

This command will:

- Build the frontend container
- Build the backend container
- Start the PostgreSQL container
- Create database tables
- Seed initial data
- Start the full application

---

### 4. Run in Detached Mode

To run the project in the background:

```bash
docker compose up -d --build
```

---

### 5. Stop the Project

```bash
docker compose down
```

---

### 6. Stop and Remove Database Volume

Use this if you want to reset the database and run the seed script again.

```bash
docker compose down -v
```

Then start again:

```bash
docker compose up --build
```

---

## Useful Docker Commands

### Check Running Containers

```bash
docker ps
```

---

### View All Containers

```bash
docker ps -a
```

---

### View Backend Logs

```bash
docker compose logs backend
```

---

### View Frontend Logs

```bash
docker compose logs frontend
```

---

### View Database Logs

```bash
docker compose logs db
```

---

### Enter Backend Container

```bash
docker compose exec backend sh
```

---

### Enter Database Container

```bash
docker compose exec db sh
```

---

### Connect to PostgreSQL Inside Docker

```bash
docker compose exec db psql -U postgres -d classroom_db
```

---

### List Tables in PostgreSQL

```sql
\dt
```

---

### View Data in a Table

```sql
SELECT * FROM teachers;
SELECT * FROM classes;
SELECT * FROM subjects;
SELECT * FROM levels;
```

---

## Expected Local URLs

| Service      | URL                         |
| ------------ | --------------------------- |
| Frontend     | `http://localhost:5173`     |
| Backend      | `http://localhost:5000`     |
| API Base URL | `http://localhost:5000/api` |
| PostgreSQL   | `localhost:5432`            |

---

## Project Structure

```txt
project-root/
  frontend/
    src/
      components/
      context/
      pages/
      routes/
      types/

  backend/
    src/
      controllers/
      routes/
      services/
      db/
      types/
      app.ts
      server.ts

  database/
    init.sql
    seed.sql

  docker-compose.yml
  README.md
```

---

## Error Handling

The backend returns consistent error responses so the frontend can show clear messages to the user.

Example error response:

```json
{
  "success": false,
  "message": "Teacher email already exists"
}
```

Example success response:

```json
{
  "success": true,
  "data": {
    "id": "teacher-id",
    "name": "John Tan"
  }
}
```

This makes it easier for the frontend context to handle success and error states.

---

## Security Considerations

This project includes basic secure coding practices:

- Backend validation is required even when frontend validation exists.
- Foreign key checks prevent invalid relationships.
- Unique constraints prevent duplicate important records.
- API errors are handled with clear messages.
- Database credentials should be stored in `.env` files.
- Sensitive files should not be committed to GitHub.
- SQL queries should use parameterized queries to reduce SQL injection risk.

---

## Why This Project Is Useful for Recruiters

This project shows that the developer understands:

- Full-stack project structure
- React with TypeScript
- Reusable frontend components
- Context-based state management
- Express backend structure
- PostgreSQL relational design
- Foreign key relationships
- Backend validation
- Error handling
- Docker-based local development
- Database seeding
- Clean project documentation

---

## Future Improvements

Possible future improvements include:

- Authentication and role-based access control
- Update and delete functions for teachers and classes
- Search and filter for class and teacher lists
- Pagination for large data sets
- Unit tests and integration tests
- CI/CD pipeline
- Production deployment
- Audit logs for admin changes

---

## Notes

If your `docker-compose.yml` uses different service names, update commands such as:

```bash
docker compose logs backend
docker compose logs frontend
docker compose logs db
```

For example, if your database service is called `postgres` instead of `db`, use:

```bash
docker compose logs postgres
```
