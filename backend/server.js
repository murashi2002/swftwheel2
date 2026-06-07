// Vehicle Rental & Reservation System (VRS) - Backend Server
// Author: Niyonkuru Fiston
// Created for: SwiftWheels Enterprise

const express = require('express');
const cors = require('cors');
const session = require('express-session');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 30004;

// ===== MIDDLEWARE SETUP =====

// CORS Configuration
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

// Body Parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session Configuration
app.use(session({
    secret: 'vrs_secret_key_2026',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// ===== DATABASE CONNECTION POOL =====

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'VRB',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test Database Connection
async function testConnection() {
    try {
        const connection = await pool.getConnection();
        console.log('✓ MySQL Database Connected Successfully');
        connection.release();
    } catch (error) {
        console.error('✗ Database Connection Failed:', error.message);
        process.exit(1);
    }
}

// ===== AUTHENTICATION MIDDLEWARE =====

const isAuthenticated = (req, res, next) => {
    if (req.session.userId) {
        next();
    } else {
        res.status(401).json({ message: 'Not authenticated. Please login first.' });
    }
};

// ===== API ENDPOINTS =====

// ============ USERS/LOGIN ENDPOINTS ============

// User Login
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: 'Username and password are required' });
        }

        const connection = await pool.getConnection();
        const [users] = await connection.query(
            'SELECT * FROM Users WHERE UserName = ?',
            [username]
        );
        connection.release();

        if (users.length === 0) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }

        const user = users[0];
        // For demo: direct password comparison (in production, use bcrypt)
        if (user.Password !== password) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }

        // Store user in session
        req.session.userId = user.UserID;
        req.session.username = user.UserName;
        req.session.role = user.Role;

        res.json({
            message: 'Login successful',
            user: {
                userID: user.UserID,
                username: user.UserName,
                role: user.Role
            }
        });
    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'Server error during login' });
    }
});

// User Logout
app.post('/api/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ message: 'Logout failed' });
        }
        res.json({ message: 'Logout successful' });
    });
});

// Check Session
app.get('/api/session', (req, res) => {
    if (req.session.userId) {
        res.json({
            authenticated: true,
            user: {
                userID: req.session.userId,
                username: req.session.username,
                role: req.session.role
            }
        });
    } else {
        res.json({ authenticated: false });
    }
});

// ============ CUSTOMER ENDPOINTS ============

// Get All Customers
app.get('/api/customers', isAuthenticated, async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [customers] = await connection.query('SELECT * FROM Customer ORDER BY CustomerID DESC');
        connection.release();
        res.json(customers);
    } catch (error) {
        console.error('Error fetching customers:', error);
        res.status(500).json({ message: 'Error fetching customers' });
    }
});

// Get Customer by ID
app.get('/api/customers/:id', isAuthenticated, async (req, res) => {
    try {
        const { id } = req.params;
        const connection = await pool.getConnection();
        const [customers] = await connection.query(
            'SELECT * FROM Customer WHERE CustomerID = ?',
            [id]
        );
        connection.release();

        if (customers.length === 0) {
            return res.status(404).json({ message: 'Customer not found' });
        }

        res.json(customers[0]);
    } catch (error) {
        console.error('Error fetching customer:', error);
        res.status(500).json({ message: 'Error fetching customer' });
    }
});

// Search Customers
app.get('/api/customers/search/:query', isAuthenticated, async (req, res) => {
    try {
        const { query } = req.params;
        const searchTerm = `%${query}%`;

        const connection = await pool.getConnection();
        const [customers] = await connection.query(
            `SELECT * FROM Customer WHERE FullName LIKE ? OR NationalID LIKE ? OR Phone LIKE ? OR Email LIKE ?`,
            [searchTerm, searchTerm, searchTerm, searchTerm]
        );
        connection.release();

        res.json(customers);
    } catch (error) {
        console.error('Error searching customers:', error);
        res.status(500).json({ message: 'Error searching customers' });
    }
});

// Create Customer
app.post('/api/customers', isAuthenticated, async (req, res) => {
    try {
        const { fullName, nationalID, phone, email, address } = req.body;

        if (!fullName || !nationalID || !phone) {
            return res.status(400).json({ message: 'Full Name, National ID, and Phone are required' });
        }

        const connection = await pool.getConnection();
        const [result] = await connection.query(
            'INSERT INTO Customer (FullName, NationalID, Phone, Email, Address) VALUES (?, ?, ?, ?, ?)',
            [fullName, nationalID, phone, email || null, address || null]
        );
        connection.release();

        res.status(201).json({
            message: 'Customer created successfully',
            customerID: result.insertId
        });
    } catch (error) {
        console.error('Error creating customer:', error);
        if (error.code === 'ER_DUP_ENTRY') {
            res.status(400).json({ message: 'National ID already exists' });
        } else {
            res.status(500).json({ message: 'Error creating customer' });
        }
    }
});

// Update Customer
app.put('/api/customers/:id', isAuthenticated, async (req, res) => {
    try {
        const { id } = req.params;
        const { fullName, nationalID, phone, email, address } = req.body;

        const connection = await pool.getConnection();
        await connection.query(
            'UPDATE Customer SET FullName = ?, NationalID = ?, Phone = ?, Email = ?, Address = ? WHERE CustomerID = ?',
            [fullName, nationalID, phone, email || null, address || null, id]
        );
        connection.release();

        res.json({ message: 'Customer updated successfully' });
    } catch (error) {
        console.error('Error updating customer:', error);
        res.status(500).json({ message: 'Error updating customer' });
    }
});

// Delete Customer
app.delete('/api/customers/:id', isAuthenticated, async (req, res) => {
    try {
        const { id } = req.params;
        const connection = await pool.getConnection();
        await connection.query('DELETE FROM Customer WHERE CustomerID = ?', [id]);
        connection.release();

        res.json({ message: 'Customer deleted successfully' });
    } catch (error) {
        console.error('Error deleting customer:', error);
        res.status(500).json({ message: 'Error deleting customer' });
    }
});

// ============ VEHICLE ENDPOINTS ============

// Get All Vehicles
app.get('/api/vehicles', isAuthenticated, async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [vehicles] = await connection.query('SELECT * FROM Vehicle ORDER BY VehicleID DESC');
        connection.release();
        res.json(vehicles);
    } catch (error) {
        console.error('Error fetching vehicles:', error);
        res.status(500).json({ message: 'Error fetching vehicles' });
    }
});

// Get Vehicle by ID
app.get('/api/vehicles/:id', isAuthenticated, async (req, res) => {
    try {
        const { id } = req.params;
        const connection = await pool.getConnection();
        const [vehicles] = await connection.query(
            'SELECT * FROM Vehicle WHERE VehicleID = ?',
            [id]
        );
        connection.release();

        if (vehicles.length === 0) {
            return res.status(404).json({ message: 'Vehicle not found' });
        }

        res.json(vehicles[0]);
    } catch (error) {
        console.error('Error fetching vehicle:', error);
        res.status(500).json({ message: 'Error fetching vehicle' });
    }
});

// Search Vehicles
app.get('/api/vehicles/search/:query', isAuthenticated, async (req, res) => {
    try {
        const { query } = req.params;
        const searchTerm = `%${query}%`;

        const connection = await pool.getConnection();
        const [vehicles] = await connection.query(
            `SELECT * FROM Vehicle WHERE PlateNumber LIKE ? OR Brand LIKE ? OR Model LIKE ? OR VehicleType LIKE ?`,
            [searchTerm, searchTerm, searchTerm, searchTerm]
        );
        connection.release();

        res.json(vehicles);
    } catch (error) {
        console.error('Error searching vehicles:', error);
        res.status(500).json({ message: 'Error searching vehicles' });
    }
});

// Get Available Vehicles
app.get('/api/vehicles/status/available', isAuthenticated, async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [vehicles] = await connection.query(
            'SELECT * FROM Vehicle WHERE Status = "Available"'
        );
        connection.release();
        res.json(vehicles);
    } catch (error) {
        console.error('Error fetching available vehicles:', error);
        res.status(500).json({ message: 'Error fetching available vehicles' });
    }
});

// Create Vehicle
app.post('/api/vehicles', isAuthenticated, async (req, res) => {
    try {
        const { plateNumber, brand, model, year, vehicleType, purchasePrice, status } = req.body;

        if (!plateNumber || !brand || !model || !year || !vehicleType) {
            return res.status(400).json({ message: 'Required fields: plateNumber, brand, model, year, vehicleType' });
        }

        const connection = await pool.getConnection();
        const [result] = await connection.query(
            'INSERT INTO Vehicle (PlateNumber, Brand, Model, Year, VehicleType, PurchasePrice, Status) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [plateNumber, brand, model, year, vehicleType, purchasePrice || null, status || 'Available']
        );
        connection.release();

        res.status(201).json({
            message: 'Vehicle created successfully',
            vehicleID: result.insertId
        });
    } catch (error) {
        console.error('Error creating vehicle:', error);
        if (error.code === 'ER_DUP_ENTRY') {
            res.status(400).json({ message: 'Plate number already exists' });
        } else {
            res.status(500).json({ message: 'Error creating vehicle' });
        }
    }
});

// Update Vehicle
app.put('/api/vehicles/:id', isAuthenticated, async (req, res) => {
    try {
        const { id } = req.params;
        const { plateNumber, brand, model, year, vehicleType, purchasePrice, status } = req.body;

        const connection = await pool.getConnection();
        await connection.query(
            'UPDATE Vehicle SET PlateNumber = ?, Brand = ?, Model = ?, Year = ?, VehicleType = ?, PurchasePrice = ?, Status = ? WHERE VehicleID = ?',
            [plateNumber, brand, model, year, vehicleType, purchasePrice || null, status || 'Available', id]
        );
        connection.release();

        res.json({ message: 'Vehicle updated successfully' });
    } catch (error) {
        console.error('Error updating vehicle:', error);
        res.status(500).json({ message: 'Error updating vehicle' });
    }
});

// Delete Vehicle
app.delete('/api/vehicles/:id', isAuthenticated, async (req, res) => {
    try {
        const { id } = req.params;
        const connection = await pool.getConnection();
        await connection.query('DELETE FROM Vehicle WHERE VehicleID = ?', [id]);
        connection.release();

        res.json({ message: 'Vehicle deleted successfully' });
    } catch (error) {
        console.error('Error deleting vehicle:', error);
        res.status(500).json({ message: 'Error deleting vehicle' });
    }
});

// ============ RESERVATION/RENTAL ENDPOINTS ============

// Get All Reservations/Rentals
app.get('/api/reservations', isAuthenticated, async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [reservations] = await connection.query(`
      SELECT rr.*, c.FullName, v.PlateNumber, u.UserName
      FROM ReservationRental rr
      INNER JOIN Customer c ON rr.CustomerID = c.CustomerID
      INNER JOIN Vehicle v ON rr.VehicleID = v.VehicleID
      INNER JOIN Users u ON rr.UserID = u.UserID
      ORDER BY rr.ReservationID DESC
    `);
        connection.release();
        res.json(reservations);
    } catch (error) {
        console.error('Error fetching reservations:', error);
        res.status(500).json({ message: 'Error fetching reservations' });
    }
});

// Get Reservation by ID
app.get('/api/reservations/:id', isAuthenticated, async (req, res) => {
    try {
        const { id } = req.params;
        const connection = await pool.getConnection();
        const [reservations] = await connection.query(`
      SELECT rr.*, c.FullName, v.PlateNumber, u.UserName
      FROM ReservationRental rr
      INNER JOIN Customer c ON rr.CustomerID = c.CustomerID
      INNER JOIN Vehicle v ON rr.VehicleID = v.VehicleID
      INNER JOIN Users u ON rr.UserID = u.UserID
      WHERE rr.ReservationID = ?
    `, [id]);
        connection.release();

        if (reservations.length === 0) {
            return res.status(404).json({ message: 'Reservation not found' });
        }

        res.json(reservations[0]);
    } catch (error) {
        console.error('Error fetching reservation:', error);
        res.status(500).json({ message: 'Error fetching reservation' });
    }
});

// Search Reservations
app.get('/api/reservations/search/:query', isAuthenticated, async (req, res) => {
    try {
        const { query } = req.params;
        const searchTerm = `%${query}%`;

        const connection = await pool.getConnection();
        const [reservations] = await connection.query(`
      SELECT rr.*, c.FullName, v.PlateNumber, u.UserName
      FROM ReservationRental rr
      INNER JOIN Customer c ON rr.CustomerID = c.CustomerID
      INNER JOIN Vehicle v ON rr.VehicleID = v.VehicleID
      INNER JOIN Users u ON rr.UserID = u.UserID
      WHERE c.FullName LIKE ? OR v.PlateNumber LIKE ? OR c.NationalID LIKE ?
    `, [searchTerm, searchTerm, searchTerm]);
        connection.release();

        res.json(reservations);
    } catch (error) {
        console.error('Error searching reservations:', error);
        res.status(500).json({ message: 'Error searching reservations' });
    }
});

// Create Reservation/Rental
app.post('/api/reservations', isAuthenticated, async (req, res) => {
    try {
        const {
            customerID, vehicleID, reservationDate, startDate, endDate,
            reservationStatus, rentalDate, returnDate, rentalFee, rentalStatus
        } = req.body;

        if (!customerID || !vehicleID || !reservationDate || !startDate || !endDate) {
            return res.status(400).json({ message: 'Required fields missing' });
        }

        const connection = await pool.getConnection();
        const userID = req.session.userId;

        const [result] = await connection.query(`
      INSERT INTO ReservationRental
      (CustomerID, VehicleID, UserID, ReservationDate, StartDate, EndDate, ReservationStatus, RentalDate, ReturnDate, RentalFee, RentalStatus)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
            customerID, vehicleID, userID, reservationDate, startDate, endDate,
            reservationStatus || 'Pending', rentalDate || null, returnDate || null,
            rentalFee || null, rentalStatus || 'Not Started'
        ]);

        // Update vehicle status to Reserved if not already
        await connection.query(
            'UPDATE Vehicle SET Status = "Reserved" WHERE VehicleID = ? AND Status = "Available"',
            [vehicleID]
        );

        connection.release();

        res.status(201).json({
            message: 'Reservation created successfully',
            reservationID: result.insertId
        });
    } catch (error) {
        console.error('Error creating reservation:', error);
        res.status(500).json({ message: 'Error creating reservation' });
    }
});

// Update Reservation/Rental
app.put('/api/reservations/:id', isAuthenticated, async (req, res) => {
    try {
        const { id } = req.params;
        const {
            customerID, vehicleID, reservationDate, startDate, endDate,
            reservationStatus, rentalDate, returnDate, rentalFee, rentalStatus
        } = req.body;

        const connection = await pool.getConnection();
        await connection.query(`
      UPDATE ReservationRental
      SET CustomerID = ?, VehicleID = ?, ReservationDate = ?, StartDate = ?, EndDate = ?,
          ReservationStatus = ?, RentalDate = ?, ReturnDate = ?, RentalFee = ?, RentalStatus = ?
      WHERE ReservationID = ?
    `, [
            customerID, vehicleID, reservationDate, startDate, endDate,
            reservationStatus, rentalDate || null, returnDate || null, rentalFee || null,
            rentalStatus, id
        ]);

        connection.release();
        res.json({ message: 'Reservation updated successfully' });
    } catch (error) {
        console.error('Error updating reservation:', error);
        res.status(500).json({ message: 'Error updating reservation' });
    }
});

// Delete Reservation/Rental
app.delete('/api/reservations/:id', isAuthenticated, async (req, res) => {
    try {
        const { id } = req.params;
        const connection = await pool.getConnection();
        await connection.query('DELETE FROM ReservationRental WHERE ReservationID = ?', [id]);
        connection.release();

        res.json({ message: 'Reservation deleted successfully' });
    } catch (error) {
        console.error('Error deleting reservation:', error);
        res.status(500).json({ message: 'Error deleting reservation' });
    }
});

// ============ REPORT ENDPOINTS ============

// Generate Complete Report
app.get('/api/reports/complete', isAuthenticated, async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [report] = await connection.query(`
      SELECT 
        c.FullName AS 'Customer Full Name',
        c.NationalID AS 'Customer National ID',
        c.Phone AS 'Customer Phone',
        v.PlateNumber AS 'Vehicle Plate',
        v.Brand AS 'Vehicle Brand',
        v.Model AS 'Vehicle Model',
        v.Year AS 'Vehicle Year',
        v.VehicleType AS 'Vehicle Type',
        rr.ReservationDate AS 'Reservation Date',
        rr.StartDate AS 'Rental Start',
        rr.EndDate AS 'Rental End',
        rr.ReservationStatus AS 'Reservation Status',
        rr.RentalDate AS 'Rental Date',
        rr.ReturnDate AS 'Return Date',
        rr.RentalFee AS 'Rental Fee',
        rr.RentalStatus AS 'Rental Status',
        u.UserName AS 'Recorded By'
      FROM ReservationRental rr
      INNER JOIN Customer c ON rr.CustomerID = c.CustomerID
      INNER JOIN Vehicle v ON rr.VehicleID = v.VehicleID
      INNER JOIN Users u ON rr.UserID = u.UserID
      ORDER BY rr.ReservationDate DESC
    `);
        connection.release();

        res.json({
            total: report.length,
            data: report
        });
    } catch (error) {
        console.error('Error generating report:', error);
        res.status(500).json({ message: 'Error generating report' });
    }
});

// Export Report as CSV
app.get('/api/reports/export/csv', isAuthenticated, async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [report] = await connection.query(`
      SELECT 
        c.FullName,c.NationalID, c.Phone,
        v.PlateNumber, v.Brand, v.Model, v.Year, v.VehicleType,
        rr.ReservationDate, rr.StartDate, rr.EndDate, rr.ReservationStatus,
        rr.RentalDate, rr.ReturnDate, rr.RentalFee, rr.RentalStatus,
        u.UserName
      FROM ReservationRental rr
      INNER JOIN Customer c ON rr.CustomerID = c.CustomerID
      INNER JOIN Vehicle v ON rr.VehicleID = v.VehicleID
      INNER JOIN Users u ON rr.UserID = u.UserID
      ORDER BY rr.ReservationDate DESC
    `);
        connection.release();

        // Convert to CSV
        const headers = ['Customer Full Name', 'Customer National ID', 'Customer Phone', 'Vehicle Plate', 'Vehicle Brand', 'Vehicle Model', 'Vehicle Year', 'Vehicle Type', 'Reservation Date', 'Rental Start', 'Rental End', 'Reservation Status', 'Rental Date', 'Return Date', 'Rental Fee', 'Rental Status', 'Recorded By'];
        const csv = [headers.join(',')];

        report.forEach(row => {
            const values = Object.values(row).map(val => `"${val || ''}"`);
            csv.push(values.join(','));
        });

        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename="VRS_Report.csv"');
        res.send(csv.join('\n'));
    } catch (error) {
        console.error('Error exporting report:', error);
        res.status(500).json({ message: 'Error exporting report' });
    }
});

// Dashboard Statistics
app.get('/api/dashboard/stats', isAuthenticated, async (req, res) => {
    try {
        const connection = await pool.getConnection();

        const [customerStats] = await connection.query('SELECT COUNT(*) as total FROM Customer');
        const [vehicleStats] = await connection.query('SELECT COUNT(*) as total FROM Vehicle');
        const [reservationStats] = await connection.query('SELECT COUNT(*) as total FROM ReservationRental');
        const [availableVehicles] = await connection.query('SELECT COUNT(*) as total FROM Vehicle WHERE Status = "Available"');

        connection.release();

        res.json({
            totalCustomers: customerStats[0].total,
            totalVehicles: vehicleStats[0].total,
            totalReservations: reservationStats[0].total,
            availableVehicles: availableVehicles[0].total
        });
    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        res.status(500).json({ message: 'Error fetching dashboard stats' });
    }
});

// ===== ERROR HANDLING =====

app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ message: 'Internal server error' });
});

app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

// ===== SERVER STARTUP =====

async function startServer() {
    await testConnection();
    app.listen(PORT, () => {
        console.log(`\n✓ VRS Backend Server running on http://localhost:${PORT}`);
        console.log(`✓ API Base URL: http://localhost:${PORT}/api`);
        console.log(`✓ CORS enabled for http://localhost:5173`);
    });
}

startServer();

module.exports = app;
