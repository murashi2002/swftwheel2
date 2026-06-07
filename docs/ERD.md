# Entity Relationship Diagram (ERD) - VRS System

## Entities and Attributes with Primary Keys (PK) and Foreign Keys (FK)

### 1. Users Entity
```
Users
├─ UserID (PK) - Auto-increment Integer
├─ UserName - VARCHAR(50) - UNIQUE, NOT NULL
├─ Password - VARCHAR(255) - NOT NULL
├─ Role - VARCHAR(50) - NOT NULL
└─ CreatedAt - TIMESTAMP
```

### 2. Customer Entity
```
Customer
├─ CustomerID (PK) - Auto-increment Integer
├─ FullName - VARCHAR(100) - NOT NULL
├─ NationalID - VARCHAR(16) - UNIQUE, NOT NULL
├─ Phone - VARCHAR(15) - NOT NULL
├─ Email - VARCHAR(100)
├─ Address - VARCHAR(255)
└─ CreatedAt - TIMESTAMP
```

### 3. Vehicle Entity
```
Vehicle
├─ VehicleID (PK) - Auto-increment Integer
├─ PlateNumber - VARCHAR(20) - UNIQUE, NOT NULL
├─ Brand - VARCHAR(50) - NOT NULL
├─ Model - VARCHAR(50) - NOT NULL
├─ Year - INT - NOT NULL
├─ VehicleType - VARCHAR(50) - NOT NULL
├─ PurchasePrice - DECIMAL(12, 2)
├─ Status - VARCHAR(50) - DEFAULT 'Available'
└─ CreatedAt - TIMESTAMP
```

### 4. ReservationRental Entity
```
ReservationRental
├─ ReservationID (PK) - Auto-increment Integer
├─ CustomerID (FK) → Customer(CustomerID)
├─ VehicleID (FK) → Vehicle(VehicleID)
├─ UserID (FK) → Users(UserID)
├─ ReservationDate - DATE
├─ StartDate - DATE
├─ EndDate - DATE
├─ ReservationStatus - VARCHAR(50) - DEFAULT 'Pending'
├─ RentalDate - DATE
├─ ReturnDate - DATE
├─ RentalFee - DECIMAL(12, 2)
├─ RentalStatus - VARCHAR(50) - DEFAULT 'Not Started'
└─ CreatedAt - TIMESTAMP
```

## Relationship Rules (Cardinality)

| From | To | Relationship | Type |
|------|-----|-------------|------|
| Customer | ReservationRental | 1 : Many | One customer can make many reservations/rentals |
| Vehicle | ReservationRental | 1 : Many | One vehicle can be reserved/rented many times |
| Users | ReservationRental | 1 : Many | One user can record many reservations/rentals |

## Key Constraints

### Primary Keys (PK)
- **Users**: UserID
- **Customer**: CustomerID
- **Vehicle**: VehicleID
- **ReservationRental**: ReservationID

### Foreign Keys (FK)
- **ReservationRental.CustomerID** → References Customer.CustomerID
- **ReservationRental.VehicleID** → References Vehicle.VehicleID
- **ReservationRental.UserID** → References Users.UserID

### Unique Constraints
- Users.UserName (must be unique for login)
- Customer.NationalID (national ID is unique)
- Vehicle.PlateNumber (plate numbers are unique)

## Indexes for Performance
- `idx_customer_id` on ReservationRental(CustomerID)
- `idx_vehicle_id` on ReservationRental(VehicleID)
- `idx_user_id` on ReservationRental(UserID)
- `idx_plate_number` on Vehicle(PlateNumber)
- `idx_national_id` on Customer(NationalID)

## Status Values

### Vehicle Status
- Available
- Rented
- Reserved
- Sold
- Maintenance

### Reservation Status
- Pending
- Confirmed
- Cancelled

### Rental Status
- Not Started
- In Progress
- Completed
- Cancelled

---

**Notes:**
- All timestamp fields automatically capture creation time
- Password should be hashed before storage in production
- Email and Address fields are optional for Customer
- ReservationRental is a junction/bridge table connecting Customer, Vehicle, and Users
