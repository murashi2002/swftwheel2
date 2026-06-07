# Database Setup Instructions - VRB

## Prerequisites
- MySQL Server installed and running
- MySQL command-line client or GUI tool (MySQL Workbench, phpMyAdmin, etc.)
- Default credentials: username: `root`, password: (blank or your password)

## Steps to Create Database

### Option 1: Using MySQL Command Line

1. **Open Command Prompt/PowerShell** and connect to MySQL:
```bash
mysql -u root -p
```
(Press Enter when prompted for password if no password is set)

2. **Execute the schema file:**
```sql
SOURCE c:\Windows\Logs\swift\Niyonkuru_Fiston_Examination_2026\database\VRB_schema.sql;
```

3. **Verify the database was created:**
```sql
SHOW DATABASES;
USE VRB;
SHOW TABLES;
```

### Option 2: Using MySQL Workbench

1. Open MySQL Workbench
2. Click on your MySQL connection
3. Go to File → Open SQL Script
4. Select `VRB_schema.sql`
5. Click Execute (or Ctrl + Shift + Enter)
6. Verify by expanding the database in the left panel

### Option 3: Using phpMyAdmin (XAMPP/LAMP)

1. Open phpMyAdmin in your browser
2. Click on "Import" tab
3. Choose the `VRB_schema.sql` file
4. Click "Import"

## Database Structure Created

```
Database: VRB
├── Tables:
│   ├── Users (UserID, UserName, Password, Role, CreatedAt)
│   ├── Customer (CustomerID, FullName, NationalID, Phone, Email, Address, CreatedAt)
│   ├── Vehicle (VehicleID, PlateNumber, Brand, Model, Year, VehicleType, PurchasePrice, Status, CreatedAt)
│   └── ReservationRental (ReservationID, CustomerID, VehicleID, UserID, ReservationDate, StartDate, EndDate, ReservationStatus, RentalDate, ReturnDate, RentalFee, RentalStatus, CreatedAt)
```

## Default Login Credentials

| Username | Password | Role |
|----------|----------|------|
| admin | admin123 | Admin |

**Important:** Change the password in production!

## Connection String for Backend

### Node.js - MySQL Connection

```javascript
const mysql = require('mysql2/promise');

const connection = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // Change if you have a password
  database: 'VRB',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
```

## Next Steps

1. Run the database schema file using one of the methods above
2. Verify all tables are created successfully
3. Move on to backend setup (`backend/README.md`)
4. Connect your Express API to this database

---

**Database Design Notes:**
- All timestamps default to current time
- Foreign keys establish relationships between tables
- Indexes optimize query performance
- Status fields use predefined values for data integrity
