# VRS Frontend - Setup & Installation Guide

## Overview
Vehicle Rental & Reservation System Frontend built with React and Vite

## Prerequisites

- Node.js v14+ installed
- npm package manager
- Backend API running on http://localhost:5000

## Installation Steps

### 1. Navigate to Frontend Directory
```bash
cd frontend
```

### 2. Install Dependencies
```bash
npm install
```

This will install:
- **react**: React library
- **react-dom**: React DOM rendering
- **axios**: HTTP client for API calls
- **vite**: Fast build tool and dev server
- **@vitejs/plugin-react**: Vite plugin for React

### 3. Start the Development Server

```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` directory.

## Features

- ✓ **User Authentication** - Session-based login system
- ✓ **Dashboard** - Real-time statistics and overview
- ✓ **Customer Management** - Add, edit, delete, search customers
- ✓ **Vehicle Management** - Add, edit, delete, search vehicles with status tracking
- ✓ **Reservation Management** - Full CRUD for reservations and rentals
- ✓ **Advanced Search** - Search across customers, vehicles, and reservations
- ✓ **Reporting** - Generate and export reports as CSV
- ✓ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ✓ **Session Management** - 24-hour session timeout
- ✓ **Real-time Updates** - Automatic data refresh

## Application Structure

### Pages

#### 1. Login Page
- Username and password authentication
- Session-based login
- Default demo credentials: admin / admin123

#### 2. Dashboard
- Total customers count
- Total vehicles count
- Total reservations count
- Available vehicles count
- Quick overview of the system

#### 3. Customers Management
- Add new customers with full details
- Edit existing customer information
- Delete customers
- Search customers by name, ID, phone, or email
- Responsive customer list table

#### 4. Vehicles Management
- Add new vehicles with specifications
- Edit vehicle details and status
- Delete vehicles
- Search vehicles by plate, brand, model, or type
- Vehicle status tracking (Available, Rented, Reserved, Maintenance)
- Responsive vehicle list table

#### 5. Reservations Management
- Create new reservations and rentals
- Link customers to vehicles
- Set reservation and rental dates
- Track reservation and rental status
- Edit and delete reservations
- Search reservations by customer or vehicle
- Full reservation details table

#### 6. Reports
- Generate complete customer-vehicle-reservation report
- Export report as CSV file
- Print report functionality
- Comprehensive report with all relevant details

## API Integration

The frontend communicates with the backend API at `http://localhost:5000/api`

### Authentication Endpoints
- `POST /api/login` - User login
- `POST /api/logout` - User logout
- `GET /api/session` - Check authentication status

### CRUD Endpoints
- Customers: `/api/customers` (GET, POST, PUT, DELETE)
- Vehicles: `/api/vehicles` (GET, POST, PUT, DELETE)
- Reservations: `/api/reservations` (GET, POST, PUT, DELETE)

### Search Endpoints
- `/api/customers/search/:query`
- `/api/vehicles/search/:query`
- `/api/reservations/search/:query`

### Report Endpoints
- `/api/reports/complete` - Get full report
- `/api/reports/export/csv` - Export as CSV
- `/api/dashboard/stats` - Get dashboard statistics

## Form Validation

The frontend includes basic validation for:
- Required fields (Full Name, National ID, Phone, etc.)
- Email format validation
- Date format validation
- Numeric fields (Year, Price, Fee)

## Styling

The application uses:
- **CSS Grid** for layouts
- **Flexbox** for component alignment
- **Media Queries** for responsive design
- **CSS Transitions** for smooth interactions

### Responsive Breakpoints
- Desktop: 1024px and above
- Tablet: 768px - 1023px
- Mobile: Below 768px
- Small Mobile: Below 480px

## Session Management

- Sessions are stored on the server side
- Each session lasts 24 hours
- Automatic logout on browser close (with server configuration)
- Secure cookies with HttpOnly flag

## Data Display

### Customers Table
- Customer ID
- Full Name
- National ID
- Phone Number
- Email
- Address
- Edit/Delete Actions

### Vehicles Table
- Vehicle ID
- Plate Number
- Brand
- Model
- Year
- Vehicle Type
- Purchase Price
- Status (with color-coded badges)
- Edit/Delete Actions

### Reservations Table
- Reservation ID
- Customer Name
- Vehicle Plate Number
- Reservation Date
- Start/End Dates
- Reservation Status
- Rental Date/Return Date
- Rental Fee
- Rental Status
- Edit/Delete Actions

### Report Table
- All reservation details
- All customer information
- All vehicle details
- All relevant dates and statuses
- Employee/User who recorded the transaction

## Search Functionality

### Customer Search
- Search by Full Name
- Search by National ID
- Search by Phone Number
- Search by Email

### Vehicle Search
- Search by Plate Number
- Search by Brand
- Search by Model
- Search by Vehicle Type

### Reservation Search
- Search by Customer Name
- Search by Vehicle Plate Number
- Search by Customer National ID

## Color Scheme

- **Primary Color**: #667eea (Purple-Blue)
- **Secondary Color**: #764ba2 (Purple)
- **Success**: #27ae60 (Green)
- **Warning**: #f39c12 (Orange)
- **Error**: #e74c3c (Red)
- **Background**: #f5f5f5 (Light Gray)

## File Structure

```
frontend/
├── index.html          # HTML entry point
├── package.json        # NPM dependencies
├── vite.config.js      # Vite configuration
├── src/
│   ├── main.jsx        # React entry point
│   ├── App.jsx         # Main application component
│   └── App.css         # Application styles
└── README.md           # This file
```

## Troubleshooting

### Backend Connection Error
- Ensure backend is running on http://localhost:5000
- Check if CORS is enabled in backend
- Verify API routes in backend/server.js

### Login Issues
- Verify database is created with sample data
- Check default credentials: admin / admin123
- Ensure backend is accessible

### Data Not Displaying
- Check browser console for errors
- Verify backend API responses
- Ensure session cookie is being sent
- Check network requests in browser DevTools

### Port Already in Use
- Change port in vite.config.js
- Or use: `npm run dev -- --port 3000`

### Build Issues
- Clear node_modules: `rm -rf node_modules`
- Reinstall dependencies: `npm install`
- Clear Vite cache: `rm -rf .vite`

## Performance Tips

- Use browser DevTools to identify slow components
- Check network tab for slow API calls
- Use React DevTools for component profiling
- Clear browser cache periodically

## Next Steps

1. Install backend dependencies
2. Create MySQL database
3. Start backend server: `npm start` (in backend folder)
4. Start frontend server: `npm run dev` (in frontend folder)
5. Open http://localhost:5173 in your browser
6. Login with admin / admin123

## Development Workflow

```bash
# Terminal 1: Backend
cd backend
npm install
npm start

# Terminal 2: Frontend
cd frontend
npm install
npm run dev
```

## Production Deployment

```bash
# Build frontend
npm run build

# Deploy dist folder to web server
# Configure backend URL in production environment
```

---

**Created by:** Niyonkuru Fiston  
**Exam:** National Practical Exam 2026  
**Project:** Vehicle Rental & Reservation System (VRS)
