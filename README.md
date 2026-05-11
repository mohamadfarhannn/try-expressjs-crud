# Try ExpressJS CRUD

A simple REST API built with Express.js, TypeScript, and Prisma ORM.

## Features

- CRUD operations for Posts.
- Relation between Posts and Users.
- Zod validation for request bodies.
- Prisma ORM for database management.

## Prerequisites

- Node.js (v18 or higher recommended)
- MySQL / MariaDB

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/try-expressjs-crud.git
   cd try-expressjs-crud
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update `DATABASE_URL` and other database credentials.

4. Run Prisma migrations:
   ```bash
   npx prisma migrate dev
   ```

## Running the App

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

## API Endpoints

### Posts
- `GET /posts` - Get all posts (includes author name).
- `POST /posts` - Create a new post.
- `PUT /posts/:id` - Update a post.
- `DELETE /posts/:id` - Delete a post.
