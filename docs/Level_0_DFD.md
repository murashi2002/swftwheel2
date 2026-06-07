# Level 0 DFD (Context Diagram) - VRS System

## System Overview
The Vehicle Rental & Reservation System (VRS) is a centralized system that manages vehicle reservations, rentals, and sales operations for SwiftWheels Enterprise.

## Level 0 DFD (Context Diagram)

```
                            ┌──────────────────────────┐
                            │                          │
                            │  VRS Web Application     │
                            │  (Main System)           │
                            │                          │
                            │  - Reservation Mgmt      │
                            │  - Rental Mgmt           │
                            │  - Vehicle Mgmt          │
                            │  - User Mgmt             │
                            │  - Reporting             │
                            │                          │
                            └──────────────────────────┘
                                     ▲    ▼
                    ┌────────────────┼────────────────┐
                    │                │                │
                    ▼                ▼                ▼
            ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
            │   Customer   │  │   Employee   │  │   Manager    │
            │  (External)  │  │  (External)  │  │  (External)  │
            └──────────────┘  └──────────────┘  └──────────────┘
                    │                │                │
                    │                │                │
                    │ • Make         │ • Record       │ • Approve
                    │   Reservation  │   Reservations │   Reservations
                    │ • View Status  │ • Manage       │ • View Reports
                    │ • Book Rental  │   Rentals      │ • Generate
                    │ • Track        │ • Update       │   Reports
                    │   Vehicle      │   Vehicle      │ • Monitor
                    │   Details      │   Status       │   Operations
                    │                │ • Generate     │
                    │                │   Reports      │
                    ▼                ▼                ▼
                    └────────────────┼────────────────┘
                                     │
                              Request/Response
                                     │
                    ┌────────────────┼────────────────┐
                    │                │                │
                    ▼                ▼                ▼
            ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
            │   Database   │  │   Session    │  │   Reports    │
            │   (MySQL)    │  │   Manager    │  │   Generator  │
            └──────────────┘  └──────────────┘  └──────────────┘
                    │                │                │
                    │ • Store data   │ • Manage user │ • Generate
                    │ • Retrieve     │   login       │   reports
                    │   data         │ • Track user  │ • Export
                    │ • Update       │   sessions    │   reports
                    │   records      │ • Maintain    │
                    │ • Delete       │   security    │
                    │   records      │               │
                    ▼                ▼                ▼
```

## Data Flows (External Entity → System)

### From Customer:
1. **Reservation Requests** - Customer submits reservation details
   - Customer ID, Vehicle preference, Date range, Contact info
   
2. **Booking Requests** - Customer books a vehicle for rental
   - Reservation confirmation, Rental start/end dates
   
3. **Status Inquiries** - Customer checks availability and status
   - Query for vehicle status, reservation status

### From Employee:
1. **Reservation Recording** - Employee logs customer reservation
   - Reservation details, Vehicle assignment, Reservation date
   
2. **Rental Recording** - Employee records vehicle rental
   - Rental start date, Expected return date, Rental fee
   
3. **Vehicle Status Updates** - Employee updates vehicle status
   - Status change (Available, Rented, Reserved, Maintenance)
   
4. **Return Processing** - Employee records vehicle return
   - Return date, Vehicle condition, Mileage

### From Manager:
1. **Report Requests** - Manager requests operational reports
   - Date range, Report type, Filters
   
2. **Approval Requests** - Manager approves/rejects reservations
   - Decision (Approve/Reject), Comments

## Data Flows (System → External Entity)

### To Customer:
1. **Reservation Confirmation** - System sends confirmation
   - Reservation ID, Confirmation number, Details
   
2. **Status Updates** - System provides status information
   - Availability, Reservation status, Vehicle details
   
3. **Receipts/Invoices** - System generates rental receipts
   - Rental charges, Vehicle info, Duration

### To Employee:
1. **Task Notifications** - System alerts on pending tasks
   - New reservations, Return due dates, Status updates
   
2. **System Data** - System provides operational data
   - Vehicle inventory, Reservation list, Customer info

### To Manager:
1. **Reports** - System generates operational reports
   - Daily transactions, Revenue reports, Vehicle utilization
   - Customer reservation report, Rental activity report
   - Fleet status report

## System Boundary
The VRS application is bounded by:
- **Input**: Customer requests, Employee transactions, Manager approvals
- **Processing**: Validation, Storage, Retrieval, Report generation
- **Output**: Confirmations, Status updates, Reports, Invoices
- **Storage**: MySQL database with 4 main tables

## External Systems/Dependencies
- MySQL Database Server
- Email/Notification Service (for confirmations)
- Report Generation Engine
- Session Management System

---

**Context Diagram Notes:**
- This is a Level 0 DFD showing only the system boundary and external entities
- Detailed processes and data flows are shown in Level 1, 2, and 3 DFDs
- The system acts as a central hub connecting all stakeholders
