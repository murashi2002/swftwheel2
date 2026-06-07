# VRS Backend - Setup & Installation Guide

## Overview
Vehicle Rental & Reservation System Backend API built with Node.js and Express

## Prerequisites

- Node.js v14+ installed
- MySQL Server running and VRB database created
- npm package manager

## Installation Steps

### 1. Navigate to Backend Directory
```bash
cd backend
```

### 2. Install Dependencies
```bash
npm install
```

This will install:
- **express**: Web framework
- **mysql2**: MySQL database driver
- **cors**: Cross-Origin Resource Sharing
- **express-session**: Session management
- **bcryptjs**: Password hashing
- **dotenv**: Environment variables

### 3. Start the Server

**Development Mode (with auto-restart):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

The server will start on `http://localhost:5000`

## Database Setup

If you haven't created the VRB database yet:

```bash
mysql -u root -p < ../database/VRB_schema.sql
```

(Enter password when prompted, or leave blank if no password)

To add sample data:
```bash
mysql -u root -p VRB < ../database/sample_data.sql
```

## API Endpoints

### Authentication
- `POST /api/login` - User login
- `POST /api/logout` - User logout
- `GET /api/session` - Check current session

### Customers (CRUD)
- `GET /api/customers` - Get all customers
- `GET /api/customers/:id` - Get customer by ID
- `GET /api/customers/search/:query` - Search customers
- `POST /api/customers` - Create customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer

### Vehicles (CRUD)
- `GET /api/vehicles` - Get all vehicles
- `GET /api/vehicles/:id` - Get vehicle by ID
- `GET /api/vehicles/search/:query` - Search vehicles
- `GET /api/vehicles/status/available` - Get available vehicles
- `POST /api/vehicles` - Create vehicle
- `PUT /api/vehicles/:id` - Update vehicle
- `DELETE /api/vehicles/:id` - Delete vehicle

### Reservations/Rentals (CRUD)
- `GET /api/reservations` - Get all reservations
- `GET /api/reservations/:id` - Get reservation by ID
- `GET /api/reservations/search/:query` - Search reservations
- `POST /api/reservations` - Create reservation
- `PUT /api/reservations/:id` - Update reservation
- `DELETE /api/reservations/:id` - Delete reservation

### Reports
- `GET /api/reports/complete` - Generate complete report
- `GET /api/reports/export/csv` - Export report as CSV
- `GET /api/dashboard/stats` - Get dashboard statistics

## Default Login Credentials

```
Username: admin
Password: admin123
```

## API Request Examples

### Login
```bash
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

### Create Customer
```bash
curl -X POST http://localhost:5000/api/customers \
  -H "Content-Type: application/json" \
  -d '{
    "fullName":"Jean Gatete",
    "nationalID":"1234567890123456",
    "phone":"+250788123456",
    "email":"jean@email.com",
    "address":"Huye, Rwanda"
  }'
```

### Get All Customers
```bash
curl -X GET http://localhost:5000/api/customers \
  -H "Cookie: connect.sid=your_session_cookie"
```

## Environment Configuration

Database Connection (in server.js):
```javascript
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'VRB',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
```

## Session Configuration

Sessions are configured to:
- Last for 24 hours
- Use secure cookies with httpOnly flag
- Require authentication for most endpoints

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## Features Included

- ✓ User authentication with session management
- ✓ CRUD operations for all entities
- ✓ Search functionality for Customers, Vehicles, and Reservations
- ✓ Dashboard statistics
- ✓ Report generation (JSON and CSV export)
- ✓ Real-time vehicle status management
- ✓ Automatic session handling
- ✓ CORS enabled for frontend communication
- ✓ Error handling and validation

## Next Steps

1. Ensure MySQL database is created and populated
2. Run `npm install` to install dependencies
3. Start the server with `npm start` or `npm run dev`
4. Test endpoints using curl or Postman
5. Set up and connect the frontend (React + Vite)

## Troubleshooting

**Database Connection Failed**
- Ensure MySQL is running
- Check database name is 'VRB'
- Verify username and password in server.js

**Port Already in Use**
- Change PORT in server.js or use `PORT=3001 npm start`

**CORS Issues**
- Ensure frontend is running on http://localhost:5173
- Check CORS configuration in server.js

---

**Created by:** Niyonkuru Fiston  
**Exam:** National Practical Exam 2026  
**Project:** Vehicle Rental & Reservation System (VRS)
