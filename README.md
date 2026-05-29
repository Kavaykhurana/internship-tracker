# Internship Tracker

Internship Tracker is a full-stack web application for organizing internship applications from first submission through offer or rejection. It includes JWT authentication, user-specific application records, search and status filtering, dashboard metrics, dark mode, responsive layouts, and toast-based feedback for important actions.

## Tech Stack

**Frontend**
- React 18 with Vite
- React Router
- Axios
- Context API with `useState` and `useEffect`
- Plain CSS with CSS custom properties

**Backend**
- Node.js
- Express.js
- PostgreSQL
- JWT authentication
- bcrypt password hashing

**Deployment**
- Supabase PostgreSQL database
- Railway or Render backend hosting
- Netlify or Vercel frontend hosting

## Features

- Register and log in with JWT authentication
- Persist user sessions in `localStorage`
- Protected dashboard and applications pages
- Add, edit, delete, search, and filter internship applications
- User-owned data access only
- Dashboard stats for total applications, offers, interviews, and rejections
- Status badges for Applied, OA, Interview, Rejected, and Offer
- Dark mode preference stored locally
- Toast notifications for success and error states
- Loading states for async actions
- Responsive mobile-first interface

## Project Structure

```txt
internship-tracker/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── applicationController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── applicationRoutes.js
│   ├── config/
│   │   └── db.js
│   ├── .env.example
│   ├── render.yaml
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ApplicationCard.jsx
│   │   │   ├── ApplicationForm.jsx
│   │   │   ├── StatsCard.jsx
│   │   │   ├── SearchFilter.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ToastContext.jsx
│   │   ├── hooks/
│   │   │   └── useApplications.js
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Applications.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── vercel.json
│   └── package.json
├── supabase/
│   └── migrations/
│       └── 20250529_init.sql
├── netlify.toml
└── README.md
```

## Database Schema

The application uses PostgreSQL. The migration in `supabase/migrations/20250529_init.sql` creates:

- `users`: account records with bcrypt-hashed passwords
- `applications`: internship application records linked to a user with `ON DELETE CASCADE`
- `application_status`: PostgreSQL enum with `Applied`, `OA`, `Interview`, `Rejected`, and `Offer`

## Local Setup

### Prerequisites

- Node.js 18 or newer
- npm
- PostgreSQL 14 or newer, or a Supabase PostgreSQL database

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Create a local PostgreSQL database before starting the backend:

```sql
CREATE DATABASE internship_tracker;
```

The backend creates the required tables automatically on startup.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The frontend development server runs on Vite. By default, the local API URL is `http://localhost:5000/api`.

## Environment Variables

### Backend

| Variable | Description | Example |
| --- | --- | --- |
| `PORT` | API server port | `5000` |
| `DB_HOST` | PostgreSQL host for local or hosted database connections | `localhost` |
| `DB_PORT` | PostgreSQL port | `5432` |
| `DB_USER` | PostgreSQL user | `postgres` |
| `DB_PASSWORD` | PostgreSQL password | `your_password` |
| `DB_NAME` | PostgreSQL database name | `internship_tracker` |
| `DB_SSL` | Use SSL for hosted PostgreSQL connections | `true` |
| `DATABASE_URL` | Optional full PostgreSQL connection string | `postgresql://...` |
| `JWT_SECRET` | Secret key used to sign JWTs | `change_this_secret` |
| `JWT_EXPIRES_IN` | JWT lifetime | `7d` |
| `CLIENT_URL` | Allowed frontend origin for CORS | `http://localhost:5173` |

### Frontend

| Variable | Description | Example |
| --- | --- | --- |
| `VITE_API_URL` | Base URL for backend API requests | `http://localhost:5000/api` |

## REST API Reference

### Auth Routes

Base path: `/api/auth`

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/register` | No | Register a user and return JWT plus user data |
| `POST` | `/login` | No | Validate credentials and return JWT plus user data |

### Application Routes

Base path: `/api/applications`

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/` | Yes | Return the logged-in user's applications |
| `GET` | `/?search=google` | Yes | Search by company or role |
| `GET` | `/?status=Interview` | Yes | Filter by application status |
| `GET` | `/stats` | Yes | Return dashboard counts |
| `POST` | `/` | Yes | Add a new application |
| `PUT` | `/:id` | Yes | Update one owned application |
| `DELETE` | `/:id` | Yes | Delete one owned application |

## Deployment Notes

Current production deployment:

| Service | URL |
| --- | --- |
| Frontend | `https://internship-tracker-kavay.netlify.app` |
| Backend API | `https://backend-production-955fb.up.railway.app/api` |
| Health Check | `https://backend-production-955fb.up.railway.app/api/health` |
| GitHub Repository | `https://github.com/Kavaykhurana/internship-tracker` |

### Database on Supabase

1. Create a Supabase project.
2. Run the SQL in `supabase/migrations/20250529_init.sql`.
3. Copy the hosted PostgreSQL connection details.
4. Set backend variables for `DATABASE_URL`, `DB_SSL=true`, `JWT_SECRET`, `JWT_EXPIRES_IN`, and `CLIENT_URL`.

### Backend on Railway or Render

The backend reads `PORT` from the environment and starts with:

```bash
npm start
```

For Render, `backend/render.yaml` is included. For Railway, deploy the `backend` directory and configure the same backend environment variables.

### Frontend on Netlify or Vercel

Build command:

```bash
npm run build
```

Output directory:

```txt
frontend/dist
```

Set `VITE_API_URL` to the deployed backend API URL, for example:

```env
VITE_API_URL=https://your-backend-domain.com/api
```

`netlify.toml` and `frontend/vercel.json` include SPA routing support.

## Screenshots

### Dashboard

![Internship Tracker dashboard](docs/screenshots/dashboard.png)

Additional screenshot slots:

- Login page
- Applications list
- Add/Edit application modal
- Mobile responsive view

## Verification

The deployed app was smoke-tested against the production Netlify frontend, Railway backend, and Supabase database. The verification covered:

- Registration and login
- Protected dashboard routing
- Dashboard stats loading
- Application create, edit, and delete
- Search and status filtering
- Toast notifications
- Dark mode toggle
- Logout and login with an existing account

## Quality Checklist

- `npm run build` passes for the frontend
- Backend supports environment-based configuration
- JWT middleware protects all application routes
- Update and delete operations verify ownership
- No hardcoded deployed URLs are required in source code
- `.env` files are ignored and `.env.example` files are committed
