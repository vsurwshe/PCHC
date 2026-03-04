# Palm Clinic Health Center - Appointment Booking System

A full-stack web application for managing patient appointments at Palm Clinic Health Center.

## ⚡ Quick Start

Start both frontend and backend with a **single command**:

```bash
npm run dev
```

✅ Backend: http://localhost:5000
✅ Frontend: http://localhost:3000

For detailed setup, see [QUICK_START.md](QUICK_START.md)

## Project Structure

```
palm-clinic-appointment-system/
├── frontend/                    # React.js Frontend Application
│   ├── src/
│   │   ├── pages/              # Page components & forms
│   │   ├── shared-components/  # Reusable UI components
│   │   ├── services/           # API integration services
│   │   ├── utils/              # Utility functions
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/                 # Static assets
│   ├── index.html
│   ├── vite.config.js          # Vite configuration
│   ├── package.json
│   └── .env.example
│
├── backend/                     # Node.js Express Backend
│   ├── controllers/            # Business logic handlers
│   ├── models/                 # Database models
│   ├── routes/                 # API endpoints
│   ├── middleware/             # Custom middleware (auth, error handling)
│   ├── config/                 # Configuration files
│   ├── utils/                  # Utility functions
│   ├── server.js              # Main server file
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

## Setup Instructions

### Initial Setup (First Time Only)

```bash
# Install all dependencies at once
npm run install:all
```

### Start Both Servers

```bash
# Start frontend on port 3000 and backend on port 5000
npm run dev
```

### Individual Setup & Startup

**Frontend Only:**
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:3000
```

**Backend Only:**
```bash
cd backend
npm install
cp .env.example .env
npm run dev
# Runs on http://localhost:5000
```

## Available Root Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start both servers |
| `npm run dev:backend` | Start backend only |
| `npm run dev:frontend` | Start frontend only |
| `npm run install:all` | Install all dependencies |
| `npm run build` | Build both for production |

## Technology Stack

- **Frontend**: React.js with Vite, JavaScript
- **Backend**: Node.js with Express.js
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs

## Features

- Admin authentication with JWT tokens
- Create and manage appointments
- View today's appointments
- Filter appointments by date
- Prevent duplicate time slot booking
- Secure API endpoints with middleware

## Database Schema

### admin_users table
- id (INT, PK)
- username (VARCHAR)
- password (VARCHAR) - bcrypt hashed
- created_at (TIMESTAMP)

### appointments table
- id (INT, PK)
- full_name (VARCHAR)
- mobile_number (VARCHAR)
- identity_document (VARCHAR)
- address (TEXT)
- booking_date (DATE)
- time_slot (VARCHAR)
- created_at (TIMESTAMP)

## API Endpoints

- `POST /api/auth/login` - Admin Login
- `POST /api/appointments` - Create Appointment (Protected)
- `GET /api/appointments/today` - Get Today's Appointments
- `GET /api/appointments/date` - Get Appointments by Date

## Development Guidelines

- Use reusable shared components in the frontend
- Follow MVC architecture in the backend
- Use prepared statements to prevent SQL injection
- Store sensitive data in environment variables
- Implement proper error handling

## 📖 Detailed Documentation

- **Quick Start Guide**: [QUICK_START.md](QUICK_START.md) - 👈 **Start here!**
- **Frontend Setup**: [frontend/FRONTEND_SETUP.md](frontend/FRONTEND_SETUP.md)
- **Backend Setup**: [backend/BACKEND_SETUP.md](backend/BACKEND_SETUP.md)

## License

ISC
