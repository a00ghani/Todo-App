# Quickstart: Multi-User Todo App

## Prerequisites
- Node.js 18+
- Python 3.11+
- Docker (for local Postgres/Neon)

## Setup

1. **Clone & Install**:
   ```bash
   git clone <repo>
   cd <repo>
   
   # Backend
   cd apps/api
   python -m venv venv
   source venv/bin/activate  # or venv\Scripts\activate
   pip install -r requirements.txt
   
   # Frontend
   cd ../../apps/web
   npm install
   ```

2. **Environment**:
   - Copy `.env.example` to `.env` in both `apps/api` and `apps/web`.
   - Set `DATABASE_URL` in `apps/api/.env`.
   - Set `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` in `apps/api/.env`.

3. **Database**:
   ```bash
   # In apps/api
   alembic upgrade head
   ```

4. **Run**:
   ```bash
   # Terminal 1: Backend
   cd apps/api
   uvicorn src.main:app --reload
   
   # Terminal 2: Frontend
   cd apps/web
   npm run dev
   ```

## Verification

- **API Health**: `curl http://localhost:8000/health` -> `{"status": "ok"}`
- **Frontend**: Open `http://localhost:3000` -> Should see Login page.
