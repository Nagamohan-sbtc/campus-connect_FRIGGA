# CampusConnect - College Event Registration System

Published in the `campus-connect_FRIGGA` repository.

CampusConnect is a full-stack MERN application for discovering college events, registering as a student, and managing events and participants as an administrator.

## Features

- Student registration and JWT login
- Role-based student and administrator access
- Event search and category filtering
- Event details and capacity-aware registration
- Duplicate, deadline, and capacity protection
- Student dashboard with upcoming and past registrations
- Admin event create, edit, and delete workflows
- Participant lists and database-driven statistics

## Administrator access

The site navigation and home page include an **Admin / Administrator sign in** entry at `/admin/login`. Administrator accounts are provisioned by the project owner; there is intentionally no public administrator registration form. The app checks the account role before opening `/admin`, and student accounts cannot access administrator pages or APIs. Administrator event management and participant lists are available from the admin dashboard.

To create or reset the administrator account:

```powershell
cd backend
Copy-Item .env.example .env
# Edit backend/.env and set MONGO_URI, JWT_SECRET, ADMIN_EMAIL, and a strong ADMIN_PASSWORD
npm run create-admin
```

Then open `/admin/login` and sign in with `ADMIN_EMAIL` and `ADMIN_PASSWORD`. This command is safe to rerun; it creates the account if it does not exist or updates its role and password if it already exists. Public student registration always creates a `student` account and cannot create an administrator.

## Setup

### Backend

```powers
cd backend
npm install
cp .env.example .env
npm run create-admin
npm run dev
```

Set `MONGO_URI` to a MongoDB Atlas URI or local MongoDB instance. Set a strong `JWT_SECRET`.

### Frontend

```powers
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## Main API routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/events`
- `GET /api/events/:id`
- `POST/PUT/DELETE /api/events/:id`
- `POST /api/registrations/:eventId`
- `GET /api/registrations/my`
- `GET /api/registrations/event/:eventId`
- `DELETE /api/registrations/event/:eventId/student/:studentId` (administrator)
- `DELETE /api/registrations/:eventId`
- `GET /api/dashboard/student`
- `GET /api/dashboard/admin`

## Testing

Start the backend and frontend, create an administrator with `npm run create-admin`, register a student through the UI, and exercise event creation, registration, duplicate prevention, cancellation, and role authorization. A MongoDB instance must be available.

## Code0 development activities

1. **Application understanding**
   - **What was performed:** Inspected the frontend and backend entry points to understand the MERN application structure and event-list request flow.
   - **Outcome:** Identified the React/Vite frontend, Express API, and MongoDB/Mongoose integration.

2. **Debugging and refactoring**
   - **What was performed:** Made event-list results specific to the active search and category and ignored responses from obsolete requests. Fixed stale loading errors and rewrote filter updates with explicit conditional logic. Split the authentication context and hook into separate modules to support React Fast Refresh. Moved registration-deadline clock checks out of render and refreshes them on a timer.
   - **Files changed:** `frontend/src/pages/Events.jsx`, `frontend/src/pages/EventDetails.jsx`, `frontend/src/context/AuthContext.jsx`, `frontend/src/context/auth-context.js`, `frontend/src/context/useAuth.js`, `frontend/src/components/Navbar.jsx`, `frontend/src/components/ProtectedRoute.jsx`, `frontend/src/pages/Login.jsx`, `frontend/src/pages/Register.jsx`, and `frontend/src/pages/StudentDashboard.jsx`.

3. **Validation**
   - **What was performed:** Ran `npm --prefix frontend run lint`, `npm --prefix frontend run build`, syntax checks for all backend JavaScript files outside `node_modules`, and `git diff --check`.
   - **Outcome:** Frontend lint passed with zero warnings; the production build succeeded; all backend JavaScript syntax checks and the diff check passed. No dedicated automated test script or project test files were found.
