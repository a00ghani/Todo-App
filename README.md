# Multi-User Todo App

A secure, multi-user Todo application built with Next.js, FastAPI, and SQLModel.

## Tech Stack
- **Frontend**: Next.js 14 (App Router), Tailwind CSS, Lucide Icons.
- **Backend**: FastAPI (Python 3.11+), SQLModel ORM.
- **Database**: Neon PostgreSQL (or local Postgres via Docker).
- **Auth**: JWT-based authentication with strict User Isolation.

## Project Structure
```text
apps/
├── api/       # FastAPI Backend
└── web/       # Next.js Frontend
specs/         # Design and Spec documents
```

## Quick Start

### 1. Prerequisites
- Node.js 18+
- Python 3.11+
- Docker (optional, for database)

### 2. Launching the App (Windows)
We provide a convenient startup script that handles both Backend and Frontend:
```powershell
./start.ps1
```
*This will install dependencies, start servers, and open http://localhost:3000.*

### 3. Manual Startup
**Backend**:
```bash
cd apps/api
pip install -r requirements.txt
uvicorn src.main:app --reload
```
**Frontend**:
```bash
cd apps/web
npm install
npm run dev
```

## Security & Isolation
This app enforces strict data isolation. Every API request is filtered by the authenticated user's ID at the service layer, preventing data leakage between accounts.

## Testing
- **Backend**: `pytest` from `apps/api`
- **Frontend**: `npm test` from `apps/web`
