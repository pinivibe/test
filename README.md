# Customer + Invoice Monorepo

This repository contains a full-stack starter for customer and invoice management:

- `backend/`: FastAPI + SQLAlchemy service with admin authentication.
- `frontend/`: React + TypeScript app for customers, invoices, and invoice details.
- `.env.example`: shared environment template for DB, auth, CORS, and SMTP config.

## Fastest way to run (Docker)

```bash
cp .env.example .env
docker compose up --build
```

Then open:

- Frontend: http://localhost:5173
- Backend API docs: http://localhost:8000/docs

The backend container automatically runs migrations + seed data at startup.

## Default seeded login

- Username: `admin`
- Password: `admin123`

## Local development (without Docker)

### Prerequisites

- Python 3.11+
- Node.js 20+

### 1) Configure environment

```bash
cp .env.example .env
```

The backend reads `.env` from the repository root.

### 2) Run backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
alembic upgrade head
python -m app.seed
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 3) Run frontend

```bash
cd frontend
npm install
npm run dev
```

The app expects API base URL at `http://localhost:8000` by default.
Override with `VITE_API_BASE_URL` if needed.

## API Overview

- `POST /auth/login`
- `GET/POST /customers` (admin token required)
- `GET/POST /invoices` (admin token required)
- `GET /invoices/{invoice_id}` (admin token required)
