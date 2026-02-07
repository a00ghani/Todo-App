---

description: "Task list for Multi-User Todo App"
---

# Tasks: Multi-User Todo App

**Input**: Design documents from `/specs/001-multi-user-todo/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/openapi.yaml
**Tests**: OPTIONAL (Included as per Constitution Principle V: Test-First Reliability)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel
- **[Story]**: [US1] Auth, [US2] Todos, [US3] Isolation

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create monorepo structure with `apps/api` and `apps/web`
- [x] T002 Initialize FastAPI project in `apps/api` with `pyproject.toml`
- [x] T003 [P] Initialize Next.js project in `apps/web` with `package.json`
- [x] T004 [P] Configure Docker Compose for local PostgreSQL (Neon compatibility) in `docker-compose.yml`
- [x] T005 [P] Create shared `.env.example` and `.env` files for both apps

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure required before user stories

- [x] T006 Setup SQLModel configuration and database connection in `apps/api/src/core/db.py`
- [x] T007 Initialize Alembic for migrations in `apps/api/alembic/`
- [x] T008 [P] Implement `User` model in `apps/api/src/models/user.py`
- [x] T009 [P] Configure Better Auth integration in `apps/api/src/core/security.py`
- [x] T010 [P] Setup global exception handling in `apps/api/src/core/exceptions.py`
- [x] T011 [P] Setup API Router structure in `apps/api/src/main.py`

**Checkpoint**: Database connected, User model defined, Auth infrastructure ready.

---

## Phase 3: User Story 1 - User Authentication (Priority: P1)

**Goal**: Users can sign up, log in, and maintain a session.
**Independent Test**: Register a user -> Login -> Verify Session -> Logout -> Verify Invalid.

### Tests for User Story 1 ⚠️

- [x] T012 [P] [US1] Create contract tests for Auth endpoints in `apps/api/tests/contract/test_auth.py`
- [x] T013 [P] [US1] Create E2E test for Login flow in `apps/web/tests/e2e/auth.spec.ts`

### Implementation for User Story 1

- [x] T014 [US1] Implement Auth API endpoints (Login/Register/Logout) in `apps/api/src/api/v1/auth.py`
- [x] T015 [US1] Create Frontend Auth Provider/Context in `apps/web/src/lib/auth-context.tsx`
- [x] T016 [US1] Implement Login Page in `apps/web/src/app/login/page.tsx`
- [x] T017 [US1] Implement Register Page in `apps/web/src/app/register/page.tsx`
- [x] T018 [US1] Add middleware to protect dashboard routes in `apps/web/src/middleware.ts`

**Checkpoint**: Users can authenticate and access protected routes.

---

## Phase 4: User Story 2 - Personal Todo Management (Priority: P1)

**Goal**: Users can CRUD their own tasks.
**Independent Test**: Create Task -> List (see 1) -> Update -> Delete -> List (see 0).

### Tests for User Story 2 ⚠️

- [x] T019 [P] [US2] Create contract tests for Todo CRUD in `apps/api/tests/contract/test_todos.py`
- [x] T020 [P] [US2] Create unit tests for TodoService in `apps/api/tests/unit/test_todo_service.py`

### Implementation for User Story 2

- [x] T021 [P] [US2] Implement `Todo` model in `apps/api/src/models/todo.py`
- [x] T022 [P] [US2] Generate migration for `Todo` table and apply it
- [x] T023 [US2] Implement `TodoService` with CRUD logic in `apps/api/src/services/todo_service.py`
- [x] T024 [US2] Implement Todo API endpoints (`GET/POST/PATCH/DELETE /todos`) in `apps/api/src/api/v1/todos.py`
- [x] T025 [P] [US2] Create Todo API client in `apps/web/src/lib/api.ts`
- [x] T026 [US2] Implement Dashboard Page (List Todos) in `apps/web/src/app/dashboard/page.tsx`
- [x] T027 [US2] Implement Create Todo Component in `apps/web/src/components/create-todo.tsx`
- [x] T028 [US2] Implement Todo Item Component (Update/Delete) in `apps/web/src/components/todo-item.tsx`

**Checkpoint**: Full CRUD functionality for logged-in users.

---

## Phase 5: User Story 3 - Data Isolation Enforcement (Priority: P1)

**Goal**: Strict privacy - User A cannot access User B's data.
**Independent Test**: Create User A & B -> A creates task -> B tries to fetch A's task -> 404/403.

### Tests for User Story 3 ⚠️

- [x] T029 [P] [US3] Create Security Test for Cross-User Access in `apps/api/tests/security/test_isolation.py`

### Implementation for User Story 3

- [x] T030 [US3] Verify and harden `get_current_user` dependency in `apps/api/src/core/security.py`
- [x] T031 [US3] Audit `TodoService` to ensure ALL queries use `where(Todo.user_id == current_user.id)` in `apps/api/src/services/todo_service.py`
- [x] T032 [US3] Add negative test cases for ID guessing in `apps/api/tests/contract/test_todos.py`

**Checkpoint**: Application is secure and multi-tenant ready.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Cleanup and final verification.

- [x] T033 [P] Update `README.md` with startup instructions
- [x] T034 Run full test suite (`pytest` and `npm test`)
- [x] T035 Verify `quickstart.md` steps against fresh environment

---

## Dependencies & Execution Order

- **Phase 1 & 2** are blocking.
- **Phase 3 (Auth)** must complete before Phase 4 (Todos) because Todos require a logged-in user context.
- **Phase 5 (Isolation)** validates Phase 4 but can be implemented/hardened in parallel with Phase 4 polish.

## Parallel Opportunities

- **Frontend/Backend Split**: Once Phase 2 (Foundational) is done, Frontend dev (Pages/Components) can proceed using mocked API responses while Backend dev builds actual endpoints.
- **Tests**: T012, T013, T019, T020, T029 can be written in parallel with implementation tasks.
