-- Sample Data for VRB Database

-- Insert Sample Users/Employees
INSERT INTO Users (UserName, Password, Role) VALUES 
('admin', 'admin123', 'Admin'),
('john_employee', 'pass123', 'Employee'),
('jane_manager', 'pass123', 'Manager'),
('bob_employee', 'pass123', 'Employee');

-- Insert Sample Customers
INSERT INTO Customer (FullName, NationalID, Phone, Email, Address) VALUES 
('Jean Gatete', '1234567890123456', '+250788123456', 'jean@email.com', 'Huye, Rwanda'),
('Marie Dusabe', '1234567890123457', '+250788234567', 'marie@email.com', 'Kigali, Rwanda'),
('Pierre Mugisha', '1234567890123458', '+250788345678', 'pierre@email.com', 'Butare, Rwanda'),
('Alice Umuhire', '1234567890123459', '+250788456789', 'alice@email.com', 'Huye, Rwanda'),
('Charles Karake', '1234567890123460', '+250788567890', 'charles@email.com', 'Kigali, Rwanda');

-- Insert Sample Vehicles
INSERT INTO Vehicle (PlateNumber, Brand, Model, Year, VehicleType, PurchasePrice, Status) VALUES 
('HUY-001A', 'Toyota', 'Hiace', 2022, 'Minibus', 45000000, 'Available'),
('HUY-002B', 'Honda', 'Accord', 2021, 'Sedan', 18000000, 'Available'),
('HUY-003C', 'Ford', 'Ranger', 2020, 'Pickup', 22000000, 'Rented'),
('HUY-004D', 'Toyota', 'Fortuner', 2023, 'SUV', 35000000, 'Available'),
('HUY-005E', 'Nissan', 'Micra', 2019, 'Hatchback', 12000000, 'Available'),
('HUY-006F', 'Isuzu', 'NPR', 2021, 'Truck', 28000000, 'Reserved'),
('HUY-007G', 'Hyundai', 'Elantra', 2022, 'Sedan', 14000000, 'Available'),
('HUY-008H', 'Mitsubishi', 'Outlander', 2020, 'SUV', 24000000, 'Available');

-- Insert Sample Reservations/Rentals
INSERT INTO ReservationRental (CustomerID, VehicleID, UserID, ReservationDate, StartDate, EndDate, ReservationStatus, RentalDate, ReturnDate, RentalFee, RentalStatus) VALUES 
(1, 1, 2, '2026-06-01', '2026-06-10', '2026-06-15', 'Confirmed', '2026-06-10', NULL, 150000, 'In Progress'),
(2, 2, 2, '2026-06-02', '2026-06-12', '2026-06-14', 'Confirmed', '2026-06-12', '2026-06-14', 80000, 'Completed'),
(3, 3, 3, '2026-06-03', '2026-06-05', '2026-06-10', 'Confirmed', '2026-06-05', NULL, 120000, 'In Progress'),
(4, 4, 2, '2026-06-04', '2026-06-20', '2026-06-25', 'Pending', NULL, NULL, 180000, 'Not Started'),
(5, 5, 3, '2026-06-05', '2026-06-08', '2026-06-12', 'Confirmed', '2026-06-08', NULL, 100000, 'In Progress'),
(1, 2, 2, '2026-06-06', '2026-06-18', '2026-06-20', 'Confirmed', NULL, NULL, 90000, 'Not Started'),
(2, 4, 3, '2026-06-07', '2026-07-01', '2026-07-05', 'Pending', NULL, NULL, 160000, 'Not Started');

-- Sample Report Data Query
-- This query shows all reservation and rental information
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
ORDER BY rr.ReservationDate DESC;

-- Note: Run the above query in your MySQL client to generate the report
-- For production use, this will be automated through the backend API
