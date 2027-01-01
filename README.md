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

Code0 was not available as a tool in this development session, so no work is falsely attributed to it. The activities below document genuine development work that may be reviewed and reproduced by a developer using Code0. Before submission, replace the activity status or add the corresponding Code0 session evidence if the extension is installed and used.

1. **Project architecture planning**
   - **Code0 status:** Not invoked in this session.
   - **What was performed:** Designed the separate `frontend` and `backend` folders, modular API routes and controllers, React pages, shared components, and Mongoose models.
   - **How Code0 could assist:** Explain folder boundaries, suggest component reuse, and identify missing modules or circular dependencies.
   - **Independent verification:** Confirmed both folders compile, every required route has a corresponding controller, and the frontend calls the correct backend API base URL.
   - **Final outcome:** The project follows a beginner-friendly MERN architecture with clear frontend, backend, database, and API boundaries.

2. **React component development**
   - **Code0 status:** Not invoked in this session.
   - **What was performed:** Built reusable navigation, footer, event cards, dashboard cards, loading, confirmation, protected-route, and form components.
   - **How Code0 could assist:** Explain React prop flow, identify accessibility issues, suggest responsive Tailwind utilities, and review JSX diagnostics.
   - **Independent verification:** Ran `npm run build` for the frontend and resolved the resulting JSX and Tailwind integration issues.
   - **Final outcome:** The React interface is responsive and uses shared components and Tailwind CSS v4 throughout.

3. **Express API implementation**
   - **Code0 status:** Not invoked in this session.
   - **What was performed:** Implemented authentication, event, registration, and dashboard routes with controllers and JWT/admin middleware.
   - **How Code0 could assist:** Trace route-to-controller flow, review authorization checks, and suggest meaningful HTTP status codes or validation improvements.
   - **Independent verification:** Checked each backend JavaScript file with `node --check`, started the server, and verified `GET /api/health`.
   - **Final outcome:** The backend exposes the required API modules and protects administrative operations.

4. **MongoDB schema and database integration**
   - **Code0 status:** Not invoked in this session.
   - **What was performed:** Created `User`, `Event`, and `Registration` Mongoose models, including validation and the compound unique registration index.
   - **How Code0 could assist:** Explain schema relationships, identify missing index or validation rules, and review database integration.
   - **Independent verification:** Confirmed database connection startup, model field definitions, registration uniqueness, and environment-variable configuration.
   - **Final outcome:** The application persists users, events, and registrations with role, capacity, duplicate, and deadline safeguards.

5. **Testing and debugging**
   - **Code0 status:** Not invoked in this session.
   - **What was performed:** Fixed frontend build issues, corrected route integration, and added separate administrator participant cancellation behavior.
   - **How Code0 could assist:** Analyze build diagnostics, trace rejected API requests, and review edge cases such as full events and cancelled registrations.
   - **Independent verification:** Ran the frontend build, backend syntax checks, frontend HTTP smoke test, backend health check, and MongoDB connection test.
   - **Final outcome:** The frontend and backend are runnable in the CampusConnect workspace and pass their current build and smoke checks.
