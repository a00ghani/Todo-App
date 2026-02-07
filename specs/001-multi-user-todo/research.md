# Research: Multi-User Todo App

**Feature**: Multi-User Todo App
**Date**: 2026-01-05
**Status**: Complete

## 1. Authentication & User Isolation
**Decision**: Use **Better Auth** (JWT-based) integrated with FastAPI.
**Rationale**: 
- Lightweight and stateless (JWT).
- Easy to extract `user_id` in FastAPI dependency injection (`get_current_user`).
- Enables strict isolation by injecting `user_id` into every Service layer call.
**Alternatives Considered**: 
- OAuth2 with external provider (Auth0/Supabase): Rejected to keep stack self-contained as requested.
- Session-based auth: Rejected in favor of JWT for easier scalability/API usage.

## 2. Database & ORM
**Decision**: **Neon PostgreSQL** + **SQLModel**.
**Rationale**:
- SQLModel combines Pydantic validation with SQLAlchemy ORM, perfect for FastAPI.
- Neon provides serverless Postgres, fitting the modern stack.
- Migration management via **Alembic** (standard for SQLAlchemy/SQLModel).
**Alternatives Considered**:
- Raw SQL: Too much boilerplate / manual validation.
- Tortoise ORM: Less mature/standard than SQLAlchemy-based solutions.

## 3. API Structure
**Decision**: **REST API** with `apps/api`.
**Rationale**:
- Simple, standard resource mapping (`POST /todos`, `GET /todos`).
- Matches the User Story requirements directly.
- Clear separation of concerns.
**Alternatives Considered**:
- GraphQL: Overkill for simple Todo data shape; adds complexity to caching/queries.

## 4. Frontend Framework
**Decision**: **Next.js 14+ (App Router)**.
**Rationale**:
- Constitution mandates Next.js.
- App Router provides easy layout management (Dashboard vs. Login).
- Server Components can handle initial data fetching (if SSR is used), though client-side fetch is fine for this dynamic app.
**Alternatives Considered**:
- React SPA (Vite): Rejected due to Constitution mandate for Next.js.
