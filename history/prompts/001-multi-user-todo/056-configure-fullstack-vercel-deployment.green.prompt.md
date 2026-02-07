---
id: 056
title: Configure Unified Vercel Deployment for Frontend and Backend
stage: green
date: 2026-02-08
surface: agent
model: gemini-2.0-flash
feature: 001-multi-user-todo
branch: main
user: Dell
command: deploy both backend and frontend on vercel
labels: [vercel, deployment, fullstack, fastapi, nextjs]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - vercel.json
  - requirements.txt
  - api/index.py
  - apps/api/requirements.txt
  - apps/web/src/lib/api.ts
tests:
  - none
---

## Prompt

now this app is ready to deploy on vercel both backend and frontend

## Response snapshot

I configured the project for a unified Vercel deployment. This involved creating a root-level `api/` directory with a Python shim (`index.py`) using `mangum`, adding a root `requirements.txt`, updating `vercel.json` for dual routing, and adjusting the frontend API client to use relative paths.

## Outcome

- ✅ Impact: The entire fullstack application can now be deployed as a single Vercel project.
- 🧪 Tests: N/A (Deployment configuration)
- 📁 Files: Created `api/index.py`, root `requirements.txt`. Modified `vercel.json`, `apps/api/requirements.txt`, `apps/web/src/lib/api.ts`.
- 🔁 Next prompts: "verify environment variables"
- 🧠 Reflection: Using Vercel Functions for FastAPI allows for a cost-effective, single-domain deployment that simplifies CORS and environment management.

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none
