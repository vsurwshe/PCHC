@echo off
REM Setup script for Palm Clinic Appointment System

echo.
echo ================================
echo Installing Dependencies...
echo ================================
echo.

echo Installing root dependencies...
call npm install

echo.
echo Installing backend dependencies...
cd backend
call npm install
cd ..

echo.
echo Installing frontend dependencies...
cd frontend
call npm install
cd ..

echo.
echo ================================
echo Installation Complete!
echo ================================
echo.
echo To start both servers, run:
echo   npm run dev
echo.
