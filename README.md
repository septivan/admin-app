# Admin App — HRIS (Vite + React + TypeScript)

Small admin dashboard for HR tasks: employee management and attendance tracking.

## Features

- Employee list, create/edit, and status management
- Attendance overview and basic admin controls
- Authentication (login flow) and API integration
- Reusable table and modal form components

## Tech stack

- React + TypeScript + Vite
- Axios for HTTP, socket.io-client for realtime updates

## Prerequisites

- Node.js 18+ and npm

## Quick start

1. Install dependencies:

```powershell
cd admin-app
npm install
```

2. Create your environment file and set endpoints:

```powershell
copy .env.example .env
# then edit .env to set VITE_API_BASE_URL and VITE_SOCKET_URL
```

3. Run the development server:

```powershell
npm run dev
```

## Available scripts

- `npm run dev` — start Vite dev server
- `npm run build` — create production build
- `npm run preview` — preview production build locally

## Environment variables

- `VITE_API_BASE_URL` — base URL for the backend API (used by `src/services/api.ts`)
- `VITE_SOCKET_URL` — websocket server URL (used by `src/services/socket.ts`)

## Project structure (key files)

- `src/App.tsx` — main app and route layout
- `src/main.tsx` — app bootstrap
- `src/pages/Employees.tsx` — employee management UI
- `src/pages/Attendances.tsx` — attendance view
- `src/pages/Login.tsx` — login page
- `src/services/api.ts` — axios wrapper and auth header handling
- `src/services/socket.ts` — socket.io client setup
- `src/components/ReusableTable.tsx` — table component used across pages
- `src/components/ModalForm.tsx` — generic modal form component

## Notes & next steps

- Connect the app to your real backend endpoints and confirm auth flows.
- Add form validation, error handling, and tests as needed.

## Contributing

Feel free to open issues or PRs. Keep changes small and focused.

## License

This project is provided as-is. Add a license if you wish (e.g., MIT).
# Admin App (Vite + React + TypeScript)

Minimal scaffold for an admin-facing app to manage employees and attendance.

- Tech: React + Vite + TypeScript, MUI, axios, socket.io-client

Quick start

1. Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` and `VITE_SOCKET_URL`.

2. Install:

```powershell
cd admin-app
npm install
```

3. Run dev server:

```powershell
npm run dev
```

Environment

- `VITE_API_BASE_URL` - base URL for API (used by `src/services/api.ts`)
- `VITE_SOCKET_URL` - websocket server URL (used by `src/services/socket.ts`)

Files added

- `src/pages/Employees.tsx` - employee admin list, create/edit/deactivate
- `src/pages/Attendance.tsx` - admin attendance view
- `src/pages/Login.tsx` - basic login flow
- `src/services/api.ts` - axios wrapper with Authorization
- `src/services/socket.ts` - socket.io client helper
- Reusable UI: `src/components/ReusableTable.tsx`, `src/components/ModalForm.tsx`
- `src/hooks/useAuth.ts` - token and role helper

Next steps

- Wire to your real backend endpoints
- Add validation and richer forms
- Add unit and E2E tests
