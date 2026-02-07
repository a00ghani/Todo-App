---
ID: 033
TITLE: Fix backend config and auto-db initialization
STAGE: green
DATE_ISO: 2026-02-06
SURFACE: agent
MODEL: gemini-2.0-flash-exp
FEATURE: 001-multi-user-todo
BRANCH: main
USER: Dell
COMMAND: so solve the errors
LABELS: ["config", "bugfix", "db-init"]
LINKS:
  SPEC: null
  TICKET: null
  ADR: null
  PR: null
FILES_YAML:
  - apps/api/.env
  - apps/api/src/main.py
  - apps/web/.env
TESTS_YAML:
  - Manual verification of configuration
PROMPT_TEXT: |
  so solve the errors
RESPONSE_TEXT: |
  I identified that the `.env` files were missing, which would cause Pydantic and Next.js to fail during startup. I created both `.env` files with default values. I also modified the FastAPI entry point to use a lifespan handler that automatically initializes the database tables on startup.
---
# PHR: Fix backend config and auto-db initialization

I have implemented several fixes to resolve startup errors.

## Fixes Implemented
1.  **Created `.env` files**: Both the API and Web applications were missing their environment configuration files. I created them with default local development values.
2.  **Automatic DB Initialization**: Updated `apps/api/src/main.py` to use a `lifespan` manager. This ensures that whenever the backend starts, it automatically creates the necessary SQLite tables if they don't already exist.
3.  **Frontend API Linkage**: Ensured `NEXT_PUBLIC_API_URL` is set to point to the backend in the frontend's environment.

## Next Steps
The project should now start successfully. Please run the `./start.ps1` script again.
