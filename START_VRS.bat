@echo off
REM Vehicle Rental & Reservation System - Quick Start Script
REM This script starts both backend and frontend servers

echo.
echo ========================================
echo   VRS System - Quick Start
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js is installed: 
node --version
echo.

REM Check if MySQL is accessible
echo Checking MySQL connection...
mysql -u root -e "SELECT 1" >nul 2>&1
if %errorlevel% neq 0 (
    echo WARNING: MySQL connection failed
    echo Please ensure MySQL is running and the VRB database exists
    echo.
)

echo Starting Backend and Frontend servers...
echo.

REM Start Backend in a new window
echo Starting Backend Server (http://localhost:5000)...
start "VRS Backend Server" cmd /k "cd backend && npm install && npm start"

REM Wait a moment for backend to start
timeout /t 3 /nobreak

REM Start Frontend in a new window
echo Starting Frontend Server (http://localhost:5173)...
start "VRS Frontend Server" cmd /k "cd frontend && npm install && npm run dev"

echo.
echo ========================================
echo   Servers Starting...
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Default Login Credentials:
echo   Username: admin
echo   Password: admin123
echo.
echo Note: Two new windows have been opened for the servers
echo Close the windows to stop the servers
echo.
pause
