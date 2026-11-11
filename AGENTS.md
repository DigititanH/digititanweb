# AGENTS.md

## Cursor Cloud specific instructions

This repo is a **Lovable-scaffolded Vite + React + TypeScript marketing website** (Digititan Holdings) with a small **Express + SQLite** backend that powers the inquiry/contact form.

### Services

| Service | Command (run from repo root) | Port | Notes |
| --- | --- | --- | --- |
| Frontend (Vite dev server) | `npm run dev:frontend` | 8080 | Serves the whole site (SPA). |
| Backend API (Express + SQLite) | `npm run dev:server` | 3001 | Auto-creates `server/contacts.db` on startup; no separate DB process. |
| Both together | `npm run dev` | 8080 + 3001 | Uses `concurrently`; preferred for end-to-end work. |

Standard scripts live in `package.json` (`lint`, `test`, `build`, `build:dev`, `preview`).

### Non-obvious gotchas

- **Use the root project, not `frontend/`.** `frontend/` is a near-duplicate copy of the same app. The root project is the primary/canonical one (its `src/` and `server/` are what `npm run dev` runs).
- **Package manager: npm.** A stray `bun.lockb` exists at root, but `package-lock.json` is authoritative and Bun is not installed. Use `npm`.
- **Only the inquiry form is wired to the backend.** `/training/inquiry` (`src/pages/Inquiry.tsx` → `src/lib/inquiryApi.ts`) POSTs to the API and persists to SQLite. The `/contact` page (`src/components/ContactSection.tsx`) uses a mock/no-op submit and does NOT hit the backend — do not use it to verify backend wiring.
- **Frontend→API URL is hardcoded for localhost.** When the browser host is `localhost`, `inquiryApi.ts` calls `http://localhost:3001/api/contacts` directly (cross-origin; CORS is enabled server-side). There is no Vite proxy. Override with `VITE_INQUIRY_ENDPOINT` / `VITE_CONTACT_ENDPOINT` if needed.
- **Success toast may not render.** After a successful inquiry submission the form fields clear (success path calls `reset()`), but the "Inquiry sent" toast does not reliably appear in the UI. To verify a submission actually persisted, check the DB via `curl http://localhost:3001/api/contacts` (or open that URL in the browser).
- **SMTP email is optional.** `server/index.js` tries to send a notification email via nodemailer but wraps it in a try/catch — submissions still save to SQLite if SMTP is unset/invalid. SMTP vars (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `NOTIFICATION_EMAIL`) are read directly from `process.env`; the server does NOT load a `.env` file, so export them into the environment if you want real email delivery.
- **`backend/` is not a service.** It only contains a one-off Python diagnostic script (`check_fastapi.py`); there is no Python backend.
- **Lint is currently failing on pre-existing issues.** `npm run lint` reports errors in generated shadcn/ui files (`command.tsx`, `textarea.tsx`) and `tailwind.config.ts`. These are pre-existing in the repo, not environment problems.
