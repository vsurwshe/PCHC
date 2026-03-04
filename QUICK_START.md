# Quick Start Guide - Palm Clinic Appointment System

## 🚀 One-Line Setup

### Option 1: Using Root Package.json (Recommended)

**First Time Setup:**
```powershell
# Install all dependencies at once
npm run install:all
```

**Start Both Servers:**
```powershell
npm run dev
```

This will start:
- ✅ Backend API on `http://localhost:5000`
- ✅ Frontend on `http://localhost:3000`

Both will run in the same terminal window.

---

### Option 2: Using Setup Scripts

**Windows Batch:**
```bash
setup.bat
```

**PowerShell:**
```powershell
.\setup.ps1
```

Then run:
```powershell
npm run dev
```

---

## 📋 Individual Commands

### First Time Installation

```powershell
# Option A: Install all at once from root
cd D:\Project\React\PCHC
npm run install:all

# Option B: Install individually
npm install

cd backend
npm install
cd ..

cd frontend
npm install
cd ..
```

### Start Both Servers Together

```powershell
cd D:\Project\React\PCHC
npm run dev
```

Output will show:
```
Backend Server: http://localhost:5000
Frontend Server: http://localhost:3000
```

---

### Start Servers Individually

**Backend Only:**
```powershell
npm run dev:backend
```

**Frontend Only:**
```powershell
npm run dev:frontend
```

---

## 🛠️ Available Root Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start both backend & frontend |
| `npm run dev:backend` | Start backend server only |
| `npm run dev:frontend` | Start frontend server only |
| `npm run install:all` | Install dependencies in all folders |
| `npm run build` | Build both projects for production |
| `npm run build:backend` | Build backend only |
| `npm run build:frontend` | Build frontend only |
| `npm run start:backend` | Start backend in production mode |
| `npm run start:frontend` | Start frontend in production mode |

---

## 🌐 Access Points

Once both servers are running:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Backend Health Check**: http://localhost:5000/api/health

---

## 📝 Next Steps After Setup

### 1. Configure Environment Variables

**Backend** (`backend/.env`):
```bash
cp backend/.env.example backend/.env
# Update database credentials if needed
```

**Frontend** (`frontend/.env`):
```bash
cp frontend/.env.example frontend/.env
# Update API URL if backend is on different host
```

### 2. Setup MySQL Database

```sql
CREATE DATABASE palm_clinic;
```

The backend will auto-create the required tables on startup.

### 3. Login

- URL: http://localhost:3000
- Test credentials after backend starts and database is created

---

## ⚡ Quick Terminal Workflow

**One Terminal - Run Everything:**
```powershell
# Navigate to project root
cd D:\Project\React\PCHC

# First time only
npm run install:all

# Every time you want to start
npm run dev
```

Both servers will run in the same terminal with colored output distinguishing each server's logs.

---

## 🔍 Troubleshooting

### Port Already in Use
If port 3000 or 5000 is already in use:

```powershell
# Backend only (change port in backend/.env)
PORT=5001 npm run dev:backend

# Frontend only (change port in vite.config.js)
npm run dev:frontend
```

### Dependencies Not Installing
```powershell
# Clean and reinstall
rm -r node_modules, backend\node_modules, frontend\node_modules
npm run install:all
```

### Backend Connection Error
- Ensure MySQL is running
- Check `backend/.env` configuration
- Run `npm run dev:backend` to see detailed errors

---

## 📦 Project Structure Reminder

```
PCHC/
├── backend/              # Express.js API
│   └── package.json
├── frontend/             # React.js UI
│   └── package.json
├── package.json         # Root config (START HERE)
├── setup.ps1           # PowerShell setup script
├── setup.bat           # Batch setup script
└── README.md
```

---

## ✨ That's It!

You now have a complete full-stack development environment that starts with a single command:

```powershell
npm run dev
```

Happy coding! 🎉
