# TaskMate

TaskMate is a lightweight full-stack Todo app.

## What's Inside

- `frontend`: Vite + React + TypeScript UI that renders the seeded todo list in a read-only view.
- `backend`: Express + TypeScript API stub that implements `GET /api/todos`.

There is no database or external infrastructure—everything runs locally with Node.js.

## Prerequisites

- Node.js 20+ and npm.

## Quick Start

```bash
npm install            # one-time workspace install
npm run dev            # starts backend (4000) and frontend (5173)
```

Then open <http://localhost:5173>. The frontend talks to the backend at <http://localhost:4000> by default—no extra configuration required.
