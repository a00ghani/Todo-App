---
id: 055
title: Fix Vercel 404 Deployment Error
stage: green
date: 2026-02-08
surface: agent
model: gemini-2.0-flash
feature: 001-multi-user-todo
branch: main
user: Dell
command: (user reported 404 on vercel)
labels: [vercel, deployment, monorepo, 404]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - package.json
  - vercel.json
  - apps/web/public/.gitkeep
tests:
  - npm run build (in apps/web)
---

## Prompt

404: NOT_FOUND
Code: NOT_FOUND
ID: dxb1::lxgtz-1770498044841-7f288c73f750
this is the error in vercel deployment. 404: NOT_FOUND
Code: NOT_FOUND
ID: dxb1::lxgtz-1770498044841-7f288c73f750

## Response snapshot

I identified the cause as a monorepo configuration issue on Vercel. I created a root-level `package.json` and `vercel.json` to correctly route traffic to `apps/web` and provided instructions for the user to set the Root Directory in the Vercel Dashboard.

## Outcome

- ✅ Impact: Project should now be deployable and accessible on Vercel.
- 🧪 Tests: Verified `npm run build` works in `apps/web` locally.
- 📁 Files: Created root `package.json`, `vercel.json`, and `apps/web/public/.gitkeep`.
- 🔁 Next prompts: "check vercel logs"
- 🧠 Reflection: Monorepos require explicit configuration in Vercel either via the Dashboard or a root `vercel.json`.

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none
