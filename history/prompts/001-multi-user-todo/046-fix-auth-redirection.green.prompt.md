---
id: 46
title: Fixing Auth and Dashboard Redirection
stage: green
date: 2026-02-06
surface: agent
model: gemini-2.0-flash
feature: multi-user-todo
branch: main
user: user
command: address console errors (400 on register, 401 on todos)
labels: [auth, bugfix, redirect, logging]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - apps/api/src/core/exceptions.py
  - apps/web/src/app/dashboard/page.tsx
  - apps/web/src/lib/api.ts
tests:
  - none
---

## Prompt

(User provided console logs showing 400 Bad Request on /register and 401 Unauthorized on /todos/)

## Response snapshot

I analyzed the console logs and identified two main issues:
1.  **401 Unauthorized**: Users could stay on the dashboard without a valid token, leading to failed API calls. I added a redirect to `/login` in `DashboardPage.tsx` if no user is found.
2.  **400 Bad Request**: Likely due to duplicate emails or validation issues on registration. I added backend logging in `exceptions.py` to capture exactly why these occur.
3.  **Token Verification**: Added logging to `api.ts` to verify when tokens are attached to outgoing requests.

## Outcome

- ✅ Impact: Improved user experience with proper redirects and better diagnostic capabilities for registration failures.
- 🧪 Tests: none
- 📁 Files: Modified `exceptions.py`, `page.tsx` (dashboard), and `api.ts`.
- 🔁 Next prompts: "check console logs for 'API Request' or backend logs for 'HTTP Error'"
- 🧠 Reflection: Redirecting unauthenticated users is a basic but critical security/UX step that was missing.

## Evaluation notes (flywheel)

- Failure modes observed: Missing auth guards on protected routes.
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none
