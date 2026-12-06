# RateNest

A full-stack web app where users rate registered stores from 1 to 5.
One login serves three roles: System Administrator, Normal User and Store Owner.

## Tech Stack

- Frontend: React (Vite), React Router
- Backend: Node.js, Express
- Database: PostgreSQL
- Auth: JWT stored in an HttpOnly cookie (1 day expiry), bcrypt password hashing

## Features

**System Administrator**
- Dashboard with total users, stores and ratings
- Add normal users, admins, and stores (a store is created together with its owner)
- View stores and users with filters (name, email, address, role) and sorting

**Normal User**
- Sign up and log in
- Search stores by name or address, and sort the list
- See the overall rating and their own rating for each store
- Submit and modify ratings (1 to 5)
- Change password

**Store Owner**
- Dashboard with store details, total ratings and average rating
- List of users who rated the store, with sorting
- Change password

## Project Structure

```
backend/    Express API (routes, controllers, services, middleware)
frontend/   React app
database/   schema.sql and seed.sql
```

## Setup

### 1. Database

```bash
createdb store_rating_db
psql -d store_rating_db -f database/schema.sql
psql -d store_rating_db -f database/seed.sql
```

`seed.sql` is optional and only adds demo data.

### 2. Backend

```bash
cd backend
cp .env.example .env
npm install
node server.js
```

Fill in your database password and a long random `JWT_SECRET` in `.env`.
The API runs on http://localhost:5000

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

The app runs on http://localhost:5173

## Demo Accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@ratenest.com | Admin@1234 |
| Store Owner | rahul@example.com | Demo@1234 |
| Normal User | sneha@example.com | Demo@1234 |

The store owner and normal user accounts exist only if `seed.sql` was run.

## API Overview

| Area | Endpoints |
|---|---|
| Auth | `POST /api/auth/signup`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, `GET /api/auth/profile`, `PUT /api/auth/password` |
| Admin | `GET /api/admin/dashboard`, `GET /api/admin/users`, `GET /api/admin/stores`, `POST /api/admin/users`, `POST /api/admin/stores` |
| Stores (user) | `GET /api/stores`, `GET /api/stores/:storeId`, `PUT /api/stores/:storeId/rating` |
| Owner | `GET /api/owner/dashboard` |

## Validations (frontend and backend)

- Name: 20 to 60 characters
- Address: up to 400 characters
- Password: 8 to 16 characters, at least one uppercase letter and one special character
- Email: standard email format

## Design Decisions

- Only normal users can sign up. Admins and store owners are created by an admin.
- A store owner is created together with their store in one database transaction.
- Each store has one owner and its own unique email.
- Role checks happen on the server for every protected route, not only in the UI.
- Login errors are generic, so registered emails are not revealed.

## Note on Git History

The frontend and backend were built in separate folders and merged into one repository once the work was complete, so the history starts with both folders added together.
