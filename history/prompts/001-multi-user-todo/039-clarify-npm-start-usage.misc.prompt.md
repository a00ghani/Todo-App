---
ID: 039
TITLE: Clarify npm start usage
STAGE: misc
DATE_ISO: 2026-02-06
SURFACE: agent
MODEL: gemini-2.0-flash-exp
FEATURE: 001-multi-user-todo
BRANCH: main
USER: Dell
COMMAND: npm start
LABELS: ["npm", "startup", "troubleshooting"]
LINKS:
  SPEC: null
  TICKET: null
  ADR: null
  PR: null
FILES_YAML: []
TESTS_YAML: []
PROMPT_TEXT: |
  npm start
RESPONSE_TEXT: |
  The user tried to run `npm start`. I explained that there is no `package.json` in the root directory. I clarified that for development, they should use `./start.ps1` to run both services, or `npm run dev` inside `apps/web` for just the frontend.
---
# PHR: Clarify npm start usage

The user attempted to use `npm start`.

## Analysis
- **Context**: The project is a monorepo with separate `apps/api` (Python) and `apps/web` (Next.js). There is no root `package.json`.
- **Constraint**: My internal terminal tool is still non-functional.

## Guidance Provided
- Explained why `npm start` failed in the root.
- Re-recommended `./start.ps1` for the full project.
- Provided specific commands for running only the frontend in development mode.
