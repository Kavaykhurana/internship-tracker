# Internship Tracker 📋

A full-stack web application to track and manage internship applications. Built with React, Node.js, Express, and MySQL.

![Screenshot Placeholder](https://via.placeholder.com/800x400?text=Internship+Tracker+Screenshot)

## Tech Stack

**Frontend:**
- React 18 + Vite
- React Router v6
- Axios for API calls
- Context API for state management
- Pure CSS with dark mode support

**Backend:**
- Node.js + Express.js
- MySQL (via mysql2)
- JWT authentication (jsonwebtoken)
- bcryptjs for password hashing

## Features

- User registration and login with JWT
- Dashboard with stats (total, offers, interviews, rejections)
- CRUD operations for internship applications
- Search applications by company or role
- Filter applications by status
- Status badges with distinct colors
- Dark mode toggle
- Toast notifications for all actions
- Responsive mobile-first design
- Loading skeletons and spinners

## Setup Instructions

### Prerequisites

- Node.js 18+
- MySQL 8+
- npm

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a MySQL database:
   ```sql
   CREATE DATABASE internship_tracker;
   ```

4. Configure environment variables in `backend/.env`:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_db_password
   DB_NAME=internship_tracker
   JWT_SECRET=your_jwt_secret_change_in_production
   JWT_EXPIRES_IN=7d
   ```

5. Start the server:
   ```bash
   npm run dev
   ```

The server will auto-create the required database tables on startup.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables in `frontend/.env`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   ```

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| DB_HOST | Database host | localhost |
| DB_USER | Database user | root |
| DB_PASSWORD | Database password | - |
| DB_NAME | Database name | internship_tracker |
| JWT_SECRET | JWT signing secret | - |
| JWT_EXPIRES_IN | JWT expiration | 7d |

### Frontend (`frontend/.env`)

| Variable | Description | Default |
|----------|-------------|---------|
| VITE_API_URL | Backend API URL | http://localhost:5000/api |

## API Endpoints

### Auth (`/api/auth`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /register | Register a new user |
| POST | /login | Login user |

### Applications (`/api/applications`) — Protected

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Get user's applications (supports `?search=&status=`) |
| GET | /stats | Get application stats |
| POST | / | Create a new application |
| PUT | /:id | Update an application |
| DELETE | /:id | Delete an application |

## Deployment

### Frontend (Vercel)

1. Push the frontend directory to GitHub
2. Connect Vercel to the repository
3. Set root directory to `frontend`
4. Set build command: `npm run build`
5. Set output directory: `dist`
6. Add `VITE_API_URL` environment variable pointing to your backend URL

### Backend (Render)

1. Push the backend directory to GitHub
2. Create a new Web Service on Render
3. Set root directory to `backend`
4. Set start command: `npm start`
5. Add environment variables from `.env`

### Database (Supabase / PlanetScale / Render)

Use any MySQL-compatible hosting service. Update the `DB_*` environment variables in your backend deployment.

## Project Structure

```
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
│   ├── .env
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
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Applications.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/
│   │   │   └── useApplications.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   └── package.json
└── README.md
```

## License

MIT
