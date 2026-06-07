#!/bin/bash

# Vehicle Rental & Reservation System - Quick Start Script
# This script starts both backend and frontend servers

echo ""
echo "========================================"
echo "  VRS System - Quick Start"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js is installed:"
node --version
echo ""

# Check if MySQL is accessible
echo "Checking MySQL connection..."
mysql -u root -e "SELECT 1" &> /dev/null
if [ $? -ne 0 ]; then
    echo "WARNING: MySQL connection failed"
    echo "Please ensure MySQL is running and the VRB database exists"
    echo ""
fi

echo "Starting Backend and Frontend servers..."
echo ""

# Start Backend in background
echo "Starting Backend Server (http://localhost:5000)..."
cd backend
npm install > /dev/null 2>&1
npm start &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Start Frontend in background
echo "Starting Frontend Server (http://localhost:5173)..."
cd ../frontend
npm install > /dev/null 2>&1
npm run dev &
FRONTEND_PID=$!

echo ""
echo "========================================"
echo "  Servers Started Successfully!"
echo "========================================"
echo ""
echo "Backend:  http://localhost:5000"
echo "Frontend: http://localhost:5173"
echo ""
echo "Default Login Credentials:"
echo "  Username: admin"
echo "  Password: admin123"
echo ""
echo "Press Ctrl+C to stop all servers"
echo ""

# Wait for user interruption
wait
