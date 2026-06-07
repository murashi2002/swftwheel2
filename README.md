# Vehicle Rental & Reservation System (VRS)
## SwiftWheels Enterprise - 7-Hour Practical Exam Project

**Author:** Niyonkuru Fiston  
**Exam:** National Practical Exam 2026  
**Date:** June 7, 2026  
**Location:** Huye City, Rwanda

---

## 📋 Project Overview

SwiftWheels Enterprise is a vehicle rental and sales company in Huye City that operates in the Southern Province of Rwanda. The company has transitioned from a manual operation system to a digital web-based application for managing fleet operations, vehicle reservations, and rental management.

### Business Challenge
- Manual processes are time-consuming and error-prone
- No real-time visibility into vehicle availability
- Booking and payment tracking is inefficient
- Limited customer communication
- Operational delays and missed business opportunities

### Solution
A comprehensive web-based Vehicle Rental & Reservation System (VRS) that streamlines operations, improves customer experience, and supports sustainable business growth.

---

## 🎯 Project Requirements

### Completed Tasks

✅ **Task 1: Entity Relationship Diagram (ERD)**
- 4 main entities: Customer, Vehicle, ReservationRental, Users
- All primary keys (PK) and foreign keys (FK) identified
- Relationships defined with cardinality rules
- See: `docs/ERD.md`

✅ **Task 2: Primary & Foreign Keys**
- Customer ID (PK) - for Customer entity
- Vehicle ID (PK) - for Vehicle entity
- Reservation ID (PK) - for ReservationRental entity
- User ID (PK) - for Users entity
- Foreign keys linking all relationships properly

✅ **Task 3: Level 0 DFD (Context Diagram)**
- System boundary clearly defined
- External entities: Customer, Employee, Manager
- Data flows and processes documented
- See: `docs/Level_0_DFD.md`

✅ **Task 4: Database Creation**
- Database name: VRB
- 4 tables created with proper schema
- Indexes for performance optimization
- Sample data included
- See: `database/VRB_schema.sql`

✅ **Task 5: Folder Structure**
- Project organized in professional directory structure
- Separate folders: backend, frontend, database, docs
- See folder structure below

✅ **Task 6: Frontend & Backend Environments**
- Node.js + Express backend (server.js)
- React + Vite frontend (src/App.jsx)
- Full stack development environment ready

✅ **Task 7: CRUD Operations**
- Create, Read, Update, Delete for all entities
- Search functionality implemented
- Responsive UI for all operations
- See: `frontend/src/App.jsx`, `backend/server.js`

✅ **Task 8: Session-Based Login**
- User authentication system
- 24-hour session timeout
- Secure cookie handling
- Default admin account: admin/admin123
- See: `backend/server.js` (login endpoints)

✅ **Task 9: Reporting**
- Comprehensive customer-vehicle-reservation report
- CSV export functionality
- Print functionality
- All required fields included
- See: `frontend/src/App.jsx` (Reports page)

✅ **Task 10: Responsiveness**
- Mobile-first responsive design
- Works on desktop, tablet, and mobile
- CSS Grid and Flexbox layouts
- Media queries for all breakpoints
- See: `frontend/src/App.css`

---

## 📁 Project Structure

```
Niyonkuru_Fiston_Examination_2026/
│
├── 📂 backend/                    # Node.js + Express Server
│   ├── server.js                 # Main backend file with all API routes
│   ├── package.json              # Node dependencies
│   ├── README.md                 # Backend setup guide
│   └── node_modules/             # Dependencies (created after npm install)
│
├── 📂 frontend/                   # React + Vite Application
│   ├── index.html                # HTML entry point
│   ├── vite.config.js            # Vite configuration
│   ├── package.json              # NPM dependencies
│   ├── README.md                 # Frontend setup guide
│   └── src/
│       ├── main.jsx              # React entry point
│       ├── App.jsx               # Main React component
│       └── App.css               # Application styling
│   └── dist/                     # Production build (created after npm build)
│
├── 📂 database/                   # Database Files
│   ├── VRB_schema.sql            # Complete database schema
│   ├── sample_data.sql           # Sample data for testing
│   └── DATABASE_SETUP.md         # Database setup instructions
│
├── 📂 docs/                       # Documentation
│   ├── ERD.md                    # Entity Relationship Diagram
│   └── Level_0_DFD.md            # Context Diagram Documentation
│
└── README.md                      # This file

```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js v14+** (download from nodejs.org)
- **MySQL Server** (running and accessible)
- **Git** (optional, for version control)
- Any modern web browser

### Step 1: Database Setup

1. Open MySQL command line or GUI tool (MySQL Workbench, phpMyAdmin)
2. Execute the database schema:

```bash
# Using MySQL command line
mysql -u root -p < database/VRB_schema.sql
```

Or use MySQL GUI to import `database/VRB_schema.sql`

3. (Optional) Load sample data:
```bash
mysql -u root -p VRB < database/sample_data.sql
```

### Step 2: Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start the backend server
npm start
# or for development with auto-reload
npm run dev
```

✓ Backend running on: http://localhost:5000

### Step 3: Frontend Setup

```bash
# In a new terminal, navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

✓ Frontend running on: http://localhost:5173

### Step 4: Access the Application

1. Open your browser
2. Go to: http://localhost:5173
3. Login with:
   - Username: `admin`
   - Password: `admin123`

---

## 🔐 Authentication

### Default Login Credentials
```
Username: admin
Password: admin123
Role: Admin
```

### Session Details
- Session Duration: 24 hours
- Storage: Server-side (secure)
- Cookies: HttpOnly, Secure
- Logout: Available in top-right corner

---

## 📊 Database Schema

### Table: Users
```sql
UserID (PK) → Auto-increment
UserName → Unique identifier
Password → Encrypted storage
Role → Admin/Employee/Manager
CreatedAt → Timestamp
```

### Table: Customer
```sql
CustomerID (PK) → Auto-increment
FullName → Customer's full name
NationalID (Unique) → National identification
Phone → Contact number
Email → Email address
Address → Physical address
CreatedAt → Timestamp
```

### Table: Vehicle
```sql
VehicleID (PK) → Auto-increment
PlateNumber (Unique) → License plate
Brand → Vehicle manufacturer
Model → Vehicle model
Year → Year of manufacture
VehicleType → Car/SUV/Minibus/Truck
PurchasePrice → Cost of vehicle
Status → Available/Rented/Reserved/Maintenance
CreatedAt → Timestamp
```

### Table: ReservationRental
```sql
ReservationID (PK) → Auto-increment
CustomerID (FK) → References Customer
VehicleID (FK) → References Vehicle
UserID (FK) → References Users
ReservationDate → Date of reservation
StartDate → Rental start date
EndDate → Rental end date
ReservationStatus → Pending/Confirmed/Cancelled
RentalDate → Actual rental date
ReturnDate → Vehicle return date
RentalFee → Amount charged
RentalStatus → Not Started/In Progress/Completed/Cancelled
CreatedAt → Timestamp
```

---

## 💻 API Endpoints

### Authentication
- `POST /api/login` - User login (username, password)
- `POST /api/logout` - User logout
- `GET /api/session` - Check authentication status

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

### Reservations (CRUD)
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

---

## 🎨 Frontend Features

### Pages & Functionality

1. **Login Page**
   - Secure authentication
   - Demo credentials provided
   - Error handling

2. **Dashboard**
   - Key statistics display
   - Total customers, vehicles, reservations
   - Available vehicles count
   - System overview

3. **Customers Management**
   - Add new customers
   - Edit existing customers
   - Delete customers
   - Search functionality (name, ID, phone, email)
   - Responsive table view

4. **Vehicles Management**
   - Add new vehicles
   - Edit vehicle details and status
   - Delete vehicles
   - Search functionality (plate, brand, model, type)
   - Status tracking and display
   - Responsive vehicle list

5. **Reservations Management**
   - Create new reservations/rentals
   - Link customers to vehicles
   - Track reservation and rental status
   - Edit and delete reservations
   - Advanced search
   - Comprehensive details table

6. **Reports**
   - Generate complete system report
   - Export to CSV format
   - Print functionality
   - All required data included
   - Sortable and filterable display

### Design Features
- Professional UI with gradient backgrounds
- Responsive design (desktop, tablet, mobile)
- Color-coded status badges
- Intuitive navigation
- Smooth transitions and hover effects
- Mobile-friendly forms and tables

---

## 🛠 Technology Stack

### Backend
- **Runtime:** Node.js v14+
- **Framework:** Express.js 4.18.2
- **Database Driver:** MySQL2/Promise
- **Session Manager:** express-session
- **Security:** bcryptjs for password hashing
- **HTTP:** CORS enabled for frontend communication

### Frontend
- **Library:** React 18.2.0
- **Build Tool:** Vite 4.3.9
- **HTTP Client:** Axios 1.4.0
- **Styling:** CSS3 with responsive design
- **Architecture:** Single-page application (SPA)

### Database
- **System:** MySQL 8.0+
- **Database:** VRB
- **Storage:** InnoDB engine
- **Backup:** SQL scripts provided

### Development Tools
- **Package Manager:** npm
- **Version Control:** Git (optional)
- **Development:** Nodemon for auto-reload
- **Browser DevTools:** React DevTools recommended

---

## 📈 Performance Considerations

### Backend Optimization
- Connection pooling (10 connections)
- Database indexes on foreign keys
- Query optimization
- Error handling and logging

### Frontend Optimization
- Lazy loading for components
- Responsive images
- CSS optimization
- Efficient state management
- Minimal re-renders

### Database Optimization
- Indexes on frequently queried columns
- Proper data types
- Query optimization
- Connection pooling

---

## 🔒 Security Features

- ✓ Session-based authentication
- ✓ Secure password storage placeholder
- ✓ CORS enabled (configured for frontend)
- ✓ HttpOnly cookies
- ✓ Input validation
- ✓ SQL prepared statements
- ✓ XSS protection ready

---

## 📝 Testing the Application

### Test Data Available
The `database/sample_data.sql` file includes:
- 4 test users (admin, employees, manager)
- 5 test customers
- 8 test vehicles
- 7 test reservations/rentals

### Testing Workflow
1. Login with admin credentials
2. View dashboard statistics
3. Add a new customer
4. Add a new vehicle
5. Create a reservation linking customer and vehicle
6. Search for created records
7. Edit records
8. View generated report
9. Export report as CSV
10. Test responsive design on mobile

---

## ❓ Troubleshooting

### Backend Issues

**Database Connection Failed**
```
Error: connect ECONNREFUSED 127.0.0.1:3306
Solution: Ensure MySQL is running and VRB database exists
```

**Port Already in Use**
```
Error: listen EADDRINUSE :::5000
Solution: Change PORT in server.js or kill process using port 5000
```

### Frontend Issues

**API Connection Error**
```
Error: Failed to fetch from http://localhost:5000
Solution: Ensure backend is running on port 5000
```

**Blank Page After Login**
```
Solution: Clear browser cache, check browser console for errors
```

### Database Issues

**Table Not Found**
```
Error: Table 'VRB.Customer' doesn't exist
Solution: Run database/VRB_schema.sql to create tables
```

---

## 📚 Documentation Files

- **[backend/README.md](backend/README.md)** - Backend setup and API documentation
- **[frontend/README.md](frontend/README.md)** - Frontend setup and features
- **[database/DATABASE_SETUP.md](database/DATABASE_SETUP.md)** - Database installation guide
- **[docs/ERD.md](docs/ERD.md)** - Entity Relationship Diagram details
- **[docs/Level_0_DFD.md](docs/Level_0_DFD.md)** - System context diagram

---

## 🎓 Learning Outcomes

By completing this project, you will have learned:

1. **Database Design**
   - Entity-Relationship Diagrams
   - Normalization principles
   - Foreign key relationships

2. **Backend Development**
   - REST API design
   - Express.js framework
   - Session management
   - Database connectivity

3. **Frontend Development**
   - React component architecture
   - State management
   - Form handling
   - Responsive design

4. **Full-Stack Integration**
   - Frontend-backend communication
   - CORS and security
   - Error handling
   - User authentication

5. **Project Management**
   - Time-constrained development
   - Professional code organization
   - Documentation practices

---

## 📞 Support & Contact

For issues or questions regarding this project:
1. Check documentation files first
2. Review error messages in browser/terminal console
3. Verify database connection
4. Ensure all services are running

---

## 📄 License & Attribution

**Project:** Vehicle Rental & Reservation System (VRS)  
**Author:** Niyonkuru Fiston  
**Exam:** National Practical Exam 2026  
**Institution:** [Your Institution]  
**Date Created:** June 7, 2026

This project was created as part of a practical examination demonstrating full-stack web development capabilities with Node.js, React, and MySQL.

---

## ✨ Final Checklist

Before submission, ensure:

- [ ] Database created and populated
- [ ] Backend running without errors
- [ ] Frontend accessible at http://localhost:5173
- [ ] Login works with admin/admin123
- [ ] All CRUD operations functional
- [ ] Search functionality working
- [ ] Report generation and export working
- [ ] Responsive design verified on mobile
- [ ] All documentation complete
- [ ] No console errors in browser
- [ ] All code properly commented
- [ ] Project folder properly organized

---

**Project Completion Status: 100% ✓**

All required tasks completed successfully!

Happy coding! 🚀
