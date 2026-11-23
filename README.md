# Library Management System

A Library Management System built with Node.js, TypeScript, PostgreSQL, and Drizzle ORM, following Domain-Driven Design (DDD) architecture.

## Tech Stack

- Node.js
- TypeScript
- PostgreSQL
- Drizzle ORM
- Express.js
- Zod (Validation)

## Architecture

The project follows Domain-Driven Design (DDD) principles.

### Project Structure

```text
src/
├── Modules/
│   ├── Books/
│   │   ├── Domain/
│   │   ├── Application/
│   │   ├── Infrastructure/
│   │   └── Presentation/
│   │
│   ├── Authors/
│   │   ├── Domain/
│   │   ├── Application/
│   │   ├── Infrastructure/
│   │   └── Presentation/
│   │
│   ├── Users/
│   │   ├── Domain/
│   │   ├── Application/
│   │   ├── Infrastructure/
│   │   └── Presentation/
│   │
│   └── Borrowings/
│       ├── Domain/
│       ├── Application/
│       ├── Infrastructure/
│       └── Presentation/
│
├── Shared/
│
├── Database/
│   ├── schema/
│   ├── migrations/
│   └── connection.ts
│
└── index.ts
```

## Main Modules

- **Books:** Manage books and available copies.
- **Authors:** Manage authors and their books.
- **Users:** Manage library members and administrators.
- **Borrowings:** Handle borrowing, returning, and overdue books.

## Database

PostgreSQL is used as the main database, with Drizzle ORM for database schema definition, queries, and migrations.

## Team Collaboration

This project is maintained collaboratively using GitHub.

- Use feature branches for new features.
- Create Pull Requests before merging into `main`.
- Write clear commit messages.
- Do not commit `.env` files or secrets.

## Getting Started

Installation and setup instructions will be added during development.

## Project Status

🚧 In Development
