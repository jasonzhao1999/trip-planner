# Trip Planner

A full-stack trip planning application built with FastAPI and React.

## Tech Stack

**Backend:** FastAPI, SQLAlchemy, PostgreSQL, Alembic, JWT Authentication

**Frontend:** React, React Router, Axios, Vite

## Setup

### Prerequisites

- Python 3.12+
- Node.js 18+
- PostgreSQL

### Backend

```bash
cd backend
pip install -r requirements.txt
```

Create a `.env` file in `backend/`:

```
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/tripplanner
```

Create the database and run migrations:

```bash
psql -U postgres -c "CREATE DATABASE tripplanner;"
alembic upgrade head
```

Start the server:

```bash
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.
