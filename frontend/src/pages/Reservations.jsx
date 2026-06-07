import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:30004/api';

export default function Reservations({ reservations, formData, editId, searchQuery, onDataChange, onFormChange, onEdit, onDelete, onSearch, onClear }) {
    const [customers, setCustomers] = useState([]);
    const [vehicles, setVehicles] = useState([]);

    useEffect(() => {
        onDataChange();
        fetchCustomersAndVehicles();
    }, []);

    const fetchCustomersAndVehicles = async () => {
        try {
            const [customersRes, vehiclesRes] = await Promise.all([
                axios.get(`${API_URL}/customers`, { withCredentials: true }),
                axios.get(`${API_URL}/vehicles`, { withCredentials: true })
            ]);
            setCustomers(customersRes.data);
            setVehicles(vehiclesRes.data);
        } catch (error) {
            console.error('Error fetching customers/vehicles:', error);
        }
    };

    const handleAddReservation = async (e) => {
        e.preventDefault();
        try {
            // Convert PascalCase to camelCase for backend
            const payload = {
                customerID: formData.CustomerID || formData.customerID,
                vehicleID: formData.VehicleID || formData.vehicleID,
                reservationDate: formData.ReservationDate || formData.reservationDate,
                startDate: formData.StartDate || formData.startDate,
                endDate: formData.EndDate || formData.endDate,
                reservationStatus: formData.ReservationStatus || formData.reservationStatus || 'Pending',
                rentalDate: formData.RentalDate || formData.rentalDate || null,
                returnDate: formData.ReturnDate || formData.returnDate || null,
                rentalFee: formData.RentalFee || formData.rentalFee || null,
                rentalStatus: formData.RentalStatus || formData.rentalStatus || 'Not Started'
            };

            if (editId) {
                await axios.put(`${API_URL}/reservations/${editId}`, payload, { withCredentials: true });
                alert('Reservation updated successfully');
            } else {
                await axios.post(`${API_URL}/reservations`, payload, { withCredentials: true });
                alert('Reservation created successfully');
            }
            onFormChange({});
            onDataChange();
        } catch (error) {
            alert('Error: ' + (error.response?.data?.message || error.message));
        }
    };

    return (
        <section>
            <h2>📅 Reservations Management</h2>

            <div className="form-container">
                <h3>{editId ? 'Edit Reservation' : 'Add New Reservation'}</h3>
                <form onSubmit={handleAddReservation}>
                    <select value={formData.CustomerID || formData.customerID || ''} onChange={(e) => onFormChange({ ...formData, CustomerID: e.target.value })} required>
                        <option value="">Select Customer</option>
                        {customers.map(c => (
                            <option key={c.CustomerID} value={c.CustomerID}>{c.FullName} (ID: {c.CustomerID})</option>
                        ))}
                    </select>
                    <select value={formData.VehicleID || formData.vehicleID || ''} onChange={(e) => onFormChange({ ...formData, VehicleID: e.target.value })} required>
                        <option value="">Select Vehicle</option>
                        {vehicles.map(v => (
                            <option key={v.VehicleID} value={v.VehicleID}>{v.Brand} {v.Model} ({v.PlateNumber}) - ID: {v.VehicleID}</option>
                        ))}
                    </select>
                    <input type="number" placeholder="User ID" value={formData.UserID || formData.userID || ''} onChange={(e) => onFormChange({ ...formData, UserID: e.target.value })} required />
                    <input type="date" placeholder="Reservation Date" value={formData.ReservationDate || formData.reservationDate || ''} onChange={(e) => onFormChange({ ...formData, ReservationDate: e.target.value })} required />
                    <input type="date" placeholder="Start Date" value={formData.StartDate || formData.startDate || ''} onChange={(e) => onFormChange({ ...formData, StartDate: e.target.value })} required />
                    <input type="date" placeholder="End Date" value={formData.EndDate || formData.endDate || ''} onChange={(e) => onFormChange({ ...formData, EndDate: e.target.value })} required />
                    <select value={formData.ReservationStatus || formData.reservationStatus || 'Pending'} onChange={(e) => onFormChange({ ...formData, ReservationStatus: e.target.value })}>
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>
                    <input type="date" placeholder="Rental Date" value={formData.RentalDate || formData.rentalDate || ''} onChange={(e) => onFormChange({ ...formData, RentalDate: e.target.value })} />
                    <input type="date" placeholder="Return Date" value={formData.ReturnDate || formData.returnDate || ''} onChange={(e) => onFormChange({ ...formData, ReturnDate: e.target.value })} />
                    <input type="number" placeholder="Rental Fee" value={formData.RentalFee || formData.rentalFee || ''} onChange={(e) => onFormChange({ ...formData, RentalFee: e.target.value })} />
                    <select value={formData.RentalStatus || formData.rentalStatus || 'Not Started'} onChange={(e) => onFormChange({ ...formData, RentalStatus: e.target.value })}>
                        <option value="Not Started">Not Started</option>
                        <option value="Active">Active</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>
                    <button type="submit">{editId ? 'Update' : 'Add'} Reservation</button>
                    {editId && <button type="button" onClick={() => onFormChange({})}>Cancel</button>}
                </form>
            </div>

            <div className="search-container">
                <input
                    type="text"
                    placeholder="Search reservations..."
                    value={searchQuery}
                    onChange={(e) => onSearch(e.target.value)}
                />
                <button onClick={() => onDataChange()}>Search</button>
                <button onClick={onClear}>Clear</button>
            </div>

            <table className="data-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Customer</th>
                        <th>Vehicle</th>
                        <th>Agent</th>
                        <th>Res. Date</th>
                        <th>Start</th>
                        <th>End</th>
                        <th>Res. Status</th>
                        <th>Rental Date</th>
                        <th>Return Date</th>
                        <th>Rental Fee</th>
                        <th>Rental Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {reservations.map((res) => (
                        <tr key={res.ReservationID}>
                            <td>{res.ReservationID}</td>
                            <td>{res.FullName}</td>
                            <td>{res.PlateNumber}</td>
                            <td>{res.UserName || 'N/A'}</td>
                            <td>{res.ReservationDate}</td>
                            <td>{res.StartDate}</td>
                            <td>{res.EndDate}</td>
                            <td>{res.ReservationStatus}</td>
                            <td>{res.RentalDate || 'N/A'}</td>
                            <td>{res.ReturnDate || 'N/A'}</td>
                            <td>{res.RentalFee || 0}</td>
                            <td>{res.RentalStatus}</td>
                            <td className="actions">
                                <button onClick={() => onEdit(res)} className="edit-btn">Edit</button>
                                <button onClick={() => onDelete(res.ReservationID)} className="delete-btn">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}
