# VRS System - Complete Installation & Setup Guide

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Step 1: Database Setup](#step-1-database-setup)
3. [Step 2: Backend Setup](#step-2-backend-setup)
4. [Step 3: Frontend Setup](#step-3-frontend-setup)
5. [Step 4: Running the Application](#step-4-running-the-application)
6. [Verification Checklist](#verification-checklist)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before starting, ensure you have installed:

### 1. Node.js (v14 or higher)
- Download from: https://nodejs.org/
- Verify installation:
```bash
node --version
npm --version
```

### 2. MySQL Server
- Download from: https://dev.mysql.com/downloads/mysql/
- Or use XAMPP, WAMP, MAMP for all-in-one setup
- Verify MySQL is running:
```bash
mysql -u root -p
# Enter password (if set) or press Enter
# Type: exit
```

### 3. Git (Optional but recommended)
- Download from: https://git-scm.com/
- For version control

### 4. Text Editor / IDE (Recommended)
- Visual Studio Code: https://code.visualstudio.com/
- Or any text editor of your choice

---

## Step 1: Database Setup

### Option A: Using MySQL Command Line (Recommended)

1. **Open Command Prompt/PowerShell/Terminal**

2. **Navigate to project folder:**
```bash
cd c:\Windows\Logs\swift\Niyonkuru_Fiston_Examination_2026
```

3. **Connect to MySQL:**
```bash
mysql -u root -p
```
(Press Enter if no password is set)

4. **Execute the database schema:**
```sql
SOURCE database/VRB_schema.sql;
```

5. **Verify database was created:**
```sql
SHOW DATABASES;
USE VRB;
SHOW TABLES;
```

6. **(Optional) Load sample data:**
```sql
SOURCE database/sample_data.sql;
EXIT;
```

### Option B: Using MySQL Workbench

1. Open MySQL Workbench
2. Connect to your MySQL instance
3. Go to: File → Open SQL Script
4. Select: `database/VRB_schema.sql`
5. Click Execute (Ctrl + Shift + Enter)
6. Verify by expanding database in left panel

### Option C: Using phpMyAdmin (XAMPP/LAMP)

1. Open phpMyAdmin in browser
2. Click "Import" tab
3. Choose `database/VRB_schema.sql`
4. Click "Import"
5. Verify in left sidebar

### Verify Database Setup
```bash
mysql -u root -p VRB -e "SELECT * FROM Customer LIMIT 1;"
```

✓ If no error appears, database is ready!

---

## Step 2: Backend Setup

### 1. Navigate to Backend Directory
```bash
cd backend
```

### 2. Install Dependencies
```bash
npm install
```

This will install:
- express
- mysql2
- cors
- express-session
- bcryptjs
- dotenv

**Wait for installation to complete** (may take 2-3 minutes)

### 3. Verify Installation
```bash
npm list --depth=0
```

You should see the listed packages.

### 4. Test Backend Connection
```bash
npm start
```

You should see:
```
✓ MySQL Database Connected Successfully
✓ VRS Backend Server running on http://localhost:5000
✓ API Base URL: http://localhost:5000/api
```

**Press Ctrl+C to stop the server**

✓ Backend is ready to run!

---

## Step 3: Frontend Setup

### 1. Navigate to Frontend Directory
```bash
cd frontend
```

From the root folder, this would be:
```bash
cd ../frontend
```

### 2. Install Dependencies
```bash
npm install
```

This will install:
- react
- react-dom
- axios
- vite

**Wait for installation to complete** (may take 2-3 minutes)

### 3. Verify Installation
```bash
npm list --depth=0
```

### 4. Build Project (Optional)
```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

✓ Frontend is ready to run!

---

## Step 4: Running the Application

### Method 1: Using Windows Batch Script (Windows Only)

From the project root directory:
```bash
START_VRS.bat
```

This will:
- Check Node.js installation
- Check MySQL connection
- Open Backend server in new window
- Open Frontend server in new window
- Auto-install dependencies (if needed)

### Method 2: Using Shell Script (Linux/Mac)

```bash
chmod +x start_vrs.sh
./start_vrs.sh
```

### Method 3: Manual Setup (All Platforms)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Expected output:
```
✓ MySQL Database Connected Successfully
✓ VRS Backend Server running on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Expected output:
```
  ➜  Local:   http://localhost:5173/
```

### Step 5: Access the Application

1. **Open your web browser**
2. **Go to:** http://localhost:5173
3. **You should see the login page**

### Step 6: Login

**Enter credentials:**
- Username: `admin`
- Password: `admin123`

**Click "Login"**

✓ You should now see the Dashboard!

---

## Verification Checklist

After setup, verify everything works:

- [ ] MySQL database created with 4 tables
- [ ] Backend server running on port 5000
- [ ] Frontend server running on port 5173
- [ ] Able to login with admin/admin123
- [ ] Dashboard shows statistics
- [ ] Can view Customers page
- [ ] Can view Vehicles page
- [ ] Can view Reservations page
- [ ] Can generate Reports
- [ ] Search functionality works
- [ ] CRUD operations work (Create, Read, Update, Delete)
- [ ] Can logout successfully
- [ ] Mobile view is responsive (resize browser)

---

## Troubleshooting

### Issue 1: "Database Connection Failed"

**Error Message:**
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```

**Solutions:**
1. Verify MySQL is running
2. Check MySQL username and password in `backend/server.js`
3. Verify VRB database exists:
   ```bash
   mysql -u root -p -e "SHOW DATABASES;"
   ```
4. Recreate the database:
   ```bash
   mysql -u root -p < database/VRB_schema.sql
   ```

### Issue 2: "Port Already in Use"

**Error Message:**
```
Error: listen EADDRINUSE :::5000
```

**Solutions:**
1. Change the port in `backend/server.js` (line 8: `const PORT = 5001`)
2. Or kill the process using that port:
   - Windows: `netstat -ano | findstr :5000`
   - Mac/Linux: `lsof -i :5000`

### Issue 3: "Cannot Find Module"

**Error Message:**
```
Error: Cannot find module 'express'
```

**Solutions:**
1. Ensure you ran `npm install` in both frontend and backend folders
2. Delete `node_modules` and `package-lock.json`:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```
3. Check your Node.js and npm versions:
   ```bash
   node --version
   npm --version
   ```

### Issue 4: "Blank Page / Cannot Connect to Backend"

**Solutions:**
1. Ensure backend is running on http://localhost:5000
2. Check browser console (F12) for errors
3. Verify CORS is enabled in backend (it is by default)
4. Clear browser cache (Ctrl+Shift+Delete)
5. Try incognito/private window

### Issue 5: "Login Not Working"

**Solutions:**
1. Verify database has sample data:
   ```bash
   mysql -u root -p VRB -e "SELECT * FROM Users;"
   ```
2. Ensure default admin user exists:
   ```sql
   SELECT * FROM Users WHERE UserName='admin';
   ```
3. Check browser console for error details
4. Verify backend is running

### Issue 6: "Port 5173 Not Working"

**Solutions:**
1. Try a different port:
   ```bash
   npm run dev -- --port 3000
   ```
2. Update the frontend API URL if needed
3. Check if frontend installation completed:
   ```bash
   cd frontend
   npm list
   ```

### Issue 7: "npm install hangs or fails"

**Solutions:**
1. Clear npm cache:
   ```bash
   npm cache clean --force
   ```
2. Try installing again:
   ```bash
   npm install
   ```
3. Check internet connection
4. Use older npm version (if issues persist):
   ```bash
   npm install -g npm@8
   ```

---

## Environment Configuration

### Backend Connection String
Located in `backend/server.js` (lines 44-51):

```javascript
const pool = mysql.createPool({
  host: 'localhost',      // MySQL host
  user: 'root',          // MySQL username
  password: '',          // MySQL password (empty if none)
  database: 'VRB',       // Database name
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
```

**If your MySQL setup is different, update these values:**
- `host`: Your MySQL server address
- `user`: Your MySQL username
- `password`: Your MySQL password
- `database`: VRB (should not change)

### Frontend API URL
Located in `frontend/src/App.jsx` (line 7):

```javascript
const API_URL = 'http://localhost:5000/api';
```

**If your backend runs on different port, update this.**

---

## Production Deployment

### Frontend Production Build
```bash
cd frontend
npm run build
```

This creates a `dist` folder with optimized files.

### Deploy Frontend
1. Copy `dist` folder to your web server
2. Configure web server to serve `index.html` for all routes

### Deploy Backend
1. Install production dependencies only
2. Set environment variables for production
3. Use a process manager like PM2
4. Configure reverse proxy (Nginx/Apache)
5. Enable HTTPS

---

## Getting Help

1. **Check the Documentation:**
   - `README.md` - Overview
   - `backend/README.md` - Backend details
   - `frontend/README.md` - Frontend details
   - `database/DATABASE_SETUP.md` - Database help

2. **Check Console/Terminal Output:**
   - Backend error messages
   - Frontend error messages
   - Browser console (F12)

3. **Verify All Prerequisites:**
   - Node.js installed
   - MySQL running
   - Ports available
   - Database created

4. **Try Restart:**
   - Stop all servers (Ctrl+C)
   - Close all windows
   - Restart from Step 4

---

## Next Steps After Successful Setup

1. Explore the application features
2. Create test data
3. Run all CRUD operations
4. Generate reports
5. Test on mobile devices
6. Read through the code to understand structure
7. Consider deployment options for production

---

## Quick Command Reference

### Database
```bash
# Create database
mysql -u root -p < database/VRB_schema.sql

# View database
mysql -u root -p VRB
```

### Backend
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run production server
npm start
```

### Frontend
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

### Quick Restart
```bash
# Stop all servers: Press Ctrl+C in each terminal

# Windows: Run quick start
START_VRS.bat

# Mac/Linux: Run quick start
./start_vrs.sh
```

---

## Success Indicators

✓ **Backend Running:**
```
✓ MySQL Database Connected Successfully
✓ VRS Backend Server running on http://localhost:5000
```

✓ **Frontend Running:**
```
➜  Local:   http://localhost:5173/
```

✓ **Application Accessible:**
- Login page loads at http://localhost:5173
- Can login with admin/admin123
- Dashboard displays with statistics
- All menu items clickable
- No errors in browser console

---

## Support

For additional support:
1. Review error messages carefully
2. Check troubleshooting section above
3. Verify all prerequisites are installed
4. Restart from scratch if needed
5. Check project documentation files

---

**Created by:** Niyonkuru Fiston  
**Exam:** National Practical Exam 2026  
**Project:** Vehicle Rental & Reservation System (VRS)

Good luck! 🚀
