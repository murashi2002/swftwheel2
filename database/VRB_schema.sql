-- Vehicle Rental & Reservation System (VRS) Database Schema
-- Database Name: VRB
-- Created for: SwiftWheels Enterprise

-- Create Database
CREATE DATABASE IF NOT EXISTS VRB;
USE VRB;

-- 1. Users Table
CREATE TABLE Users (
    UserID INT AUTO_INCREMENT PRIMARY KEY,
    UserName VARCHAR(50) NOT NULL UNIQUE,
    Password VARCHAR(255) NOT NULL,
    Role VARCHAR(50) NOT NULL,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Customer Table
CREATE TABLE Customer (
    CustomerID INT AUTO_INCREMENT PRIMARY KEY,
    FullName VARCHAR(100) NOT NULL,
    NationalID VARCHAR(16) NOT NULL UNIQUE,
    Phone VARCHAR(15) NOT NULL,
    Email VARCHAR(100),
    Address VARCHAR(255),
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Vehicle Table
CREATE TABLE Vehicle (
    VehicleID INT AUTO_INCREMENT PRIMARY KEY,
    PlateNumber VARCHAR(20) NOT NULL UNIQUE,
    Brand VARCHAR(50) NOT NULL,
    Model VARCHAR(50) NOT NULL,
    Year INT NOT NULL,
    VehicleType VARCHAR(50) NOT NULL,
    PurchasePrice DECIMAL(12, 2),
    Status VARCHAR(50) DEFAULT 'Available', -- Available, Rented, Reserved, Sold, Maintenance
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. ReservationRental Table
CREATE TABLE ReservationRental (
    ReservationID INT AUTO_INCREMENT PRIMARY KEY,
    CustomerID INT NOT NULL,
    VehicleID INT NOT NULL,
    UserID INT NOT NULL,
    ReservationDate DATE NOT NULL,
    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL,
    ReservationStatus VARCHAR(50) DEFAULT 'Pending', -- Pending, Confirmed, Cancelled
    RentalDate DATE,
    ReturnDate DATE,
    RentalFee DECIMAL(12, 2),
    RentalStatus VARCHAR(50) DEFAULT 'Not Started', -- Not Started, In Progress, Completed, Cancelled
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (CustomerID) REFERENCES Customer(CustomerID),
    FOREIGN KEY (VehicleID) REFERENCES Vehicle(VehicleID),
    FOREIGN KEY (UserID) REFERENCES Users(UserID)
);

-- Create Indexes for better query performance
CREATE INDEX idx_customer_id ON ReservationRental(CustomerID);
CREATE INDEX idx_vehicle_id ON ReservationRental(VehicleID);
CREATE INDEX idx_user_id ON ReservationRental(UserID);
CREATE INDEX idx_plate_number ON Vehicle(PlateNumber);
CREATE INDEX idx_national_id ON Customer(NationalID);

-- Insert Sample Admin User
INSERT INTO Users (UserName, Password, Role) 
VALUES ('admin', 'admin123', 'Admin');
