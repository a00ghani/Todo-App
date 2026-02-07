---
id: 51
title: Fix ReferenceError CheckCircle2 in dashboard
stage: green
date: 2026-02-06
surface: agent
model: gemini-2.0-flash
feature: multi-user-todo
branch: main
user: user
command: Fix CheckCircle2 is not defined error
labels: [bugfix, frontend, imports]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - apps/web/src/app/dashboard/page.tsx
tests:
  - none
---

## Prompt

Unhandled Runtime Error
ReferenceError: CheckCircle2 is not defined

Source
src\app\dashboard\page.tsx (122:15) @ CheckCircle2

## Response snapshot

I fixed the `ReferenceError: CheckCircle2 is not defined` by adding the missing icon import to `apps/web/src/app/dashboard/page.tsx`.

## Outcome

- ✅ Impact: Resolved a runtime crash on the dashboard page.
- 🧪 Tests: none
- 📁 Files: Modified `apps/web/src/app/dashboard/page.tsx`.
- 🔁 Next prompts: none
- 🧠 Reflection: none
