import React, { useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:30004/api';

export default function Vehicles({ vehicles, formData, editId, searchQuery, onDataChange, onFormChange, onEdit, onDelete, onSearch, onClear }) {
    useEffect(() => {
        onDataChange();
    }, []);

    const handleAddVehicle = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await axios.put(`${API_URL}/vehicles/${editId}`, formData, { withCredentials: true });
                alert('Vehicle updated successfully');
            } else {
                await axios.post(`${API_URL}/vehicles`, formData, { withCredentials: true });
                alert('Vehicle created successfully');
            }
            onFormChange({});
            onDataChange();
        } catch (error) {
            alert('Error: ' + (error.response?.data?.message || error.message));
        }
    };

    return (
        <section>
            <h2>🚙 Vehicles Management</h2>

            <div className="form-container">
                <h3>{editId ? 'Edit Vehicle' : 'Add New Vehicle'}</h3>
                <form onSubmit={handleAddVehicle}>
                    <input
                        type="text"
                        placeholder="Plate Number"
                        value={formData.PlateNumber || formData.plateNumber || ''}
                        onChange={(e) => onFormChange({ ...formData, plateNumber: e.target.value })}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Brand"
                        value={formData.Brand || formData.brand || ''}
                        onChange={(e) => onFormChange({ ...formData, brand: e.target.value })}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Model"
                        value={formData.Model || formData.model || ''}
                        onChange={(e) => onFormChange({ ...formData, model: e.target.value })}
                        required
                    />
                    <input
                        type="number"
                        placeholder="Year"
                        value={formData.Year || formData.year || ''}
                        onChange={(e) => onFormChange({ ...formData, year: e.target.value })}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Vehicle Type"
                        value={formData.VehicleType || formData.vehicleType || ''}
                        onChange={(e) => onFormChange({ ...formData, vehicleType: e.target.value })}
                        required
                    />
                    <input
                        type="number"
                        placeholder="Purchase Price"
                        value={formData.PurchasePrice || formData.purchasePrice || ''}
                        onChange={(e) => onFormChange({ ...formData, purchasePrice: e.target.value })}
                    />
                    <select value={formData.Status || formData.status || 'Available'} onChange={(e) => onFormChange({ ...formData, status: e.target.value })}>
                        <option>Available</option>
                        <option>Rented</option>
                        <option>Reserved</option>
                        <option>Maintenance</option>
                    </select>
                    <button type="submit">{editId ? 'Update' : 'Add'} Vehicle</button>
                    {editId && <button type="button" onClick={() => onFormChange({})}>Cancel</button>}
                </form>
            </div>

            <div className="search-container">
                <input
                    type="text"
                    placeholder="Search vehicles..."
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
                        <th>Plate</th>
                        <th>Brand</th>
                        <th>Model</th>
                        <th>Year</th>
                        <th>Type</th>
                        <th>Price</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {vehicles.map((vehicle) => (
                        <tr key={vehicle.VehicleID}>
                            <td>{vehicle.VehicleID}</td>
                            <td>{vehicle.PlateNumber}</td>
                            <td>{vehicle.Brand}</td>
                            <td>{vehicle.Model}</td>
                            <td>{vehicle.Year}</td>
                            <td>{vehicle.VehicleType}</td>
                            <td>{vehicle.PurchasePrice}</td>
                            <td><span className={`status ${vehicle.Status.toLowerCase()}`}>{vehicle.Status}</span></td>
                            <td className="actions">
                                <button onClick={() => onEdit(vehicle)} className="edit-btn">Edit</button>
                                <button onClick={() => onDelete(vehicle.VehicleID)} className="delete-btn">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}
