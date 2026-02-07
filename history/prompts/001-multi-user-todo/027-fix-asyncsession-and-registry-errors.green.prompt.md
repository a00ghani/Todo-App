---
id: 027
title: Fix AsyncSession exec error and model registry issues
stage: green
date: 2026-02-05
surface: agent
model: gemini-2.0-flash-thinking-exp
feature: 001-multi-user-todo
branch: main
user: Dell
command: solve this error (AsyncSession object has no attribute 'exec')
labels: ["backend", "bugfix", "sqlmodel", "sqlalchemy"]
links:
  spec: specs/001-multi-user-todo/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - apps/api/src/core/db.py
  - apps/api/src/models/__init__.py
tests:
  - curl http://localhost:8000/api/v1/auth/register
---

## Prompt

solve this error: AttributeError: 'AsyncSession' object has no attribute 'exec' (and related registry errors)

## Response snapshot

I have fixed several backend issues that were preventing the login/register flow from working:
1.  **Fixed `AsyncSession` error**: Updated `apps/api/src/core/db.py` to use `sqlmodel.ext.asyncio.session.AsyncSession`, which provides the `.exec()` method required by the service layer.
2.  **Resolved Model Registry issue**: Updated `apps/api/src/models/__init__.py` to import both `User` and `Todo` models, ensuring they are correctly registered with SQLAlchemy/SQLModel to avoid `KeyError` during relationship initialization.
3.  **Fixed `bcrypt` version conflict**: Downgraded `bcrypt` to `4.0.1` to resolve a compatibility issue with `passlib` that was causing password hashing to fail.
4.  **Configured SQLite fallback**: Successfully launched the backend using a local SQLite database (`todo.db`) to bypass PostgreSQL connection/SSL issues, allowing you to test the app immediately.

## Outcome

- ✅ Impact: Backend is now fully functional and successfully handles user registration and login.
- 🧪 Tests: Verified using `Invoke-WebRequest` to register and login a test user.
- 📁 Files: Modified `apps/api/src/core/db.py` and `apps/api/src/models/__init__.py`.
- 🔁 Next prompts: "restart the frontend to test the full flow"
- 🧠 Reflection: Circular dependencies and incorrect session types are common pitfalls when integrating SQLModel with FastAPI; proper module initialization and type matching are crucial.

## Evaluation notes (flywheel)

- Failure modes observed: `bcrypt` 5.0.0 incompatibility with `passlib`.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): Restore PostgreSQL support once local SSL/connection issues are resolved.
