import React, { useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:30004/api';

export default function Customers({ customers, formData, editId, searchQuery, onDataChange, onFormChange, onEdit, onDelete, onSearch, onClear }) {
    useEffect(() => {
        onDataChange();
    }, []);

    const handleAddCustomer = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await axios.put(`${API_URL}/customers/${editId}`, formData, { withCredentials: true });
                alert('Customer updated successfully');
            } else {
                await axios.post(`${API_URL}/customers`, formData, { withCredentials: true });
                alert('Customer created successfully');
            }
            onFormChange({});
            onDataChange();
        } catch (error) {
            alert('Error: ' + (error.response?.data?.message || error.message));
        }
    };

    return (
        <section>
            <h2>👥 Customers Management</h2>

            <div className="form-container">
                <h3>{editId ? 'Edit Customer' : 'Add New Customer'}</h3>
                <form onSubmit={handleAddCustomer}>
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={formData.FullName || formData.fullName || ''}
                        onChange={(e) => onFormChange({ ...formData, fullName: e.target.value })}
                        required
                    />
                    <input
                        type="text"
                        placeholder="National ID"
                        value={formData.NationalID || formData.nationalID || ''}
                        onChange={(e) => onFormChange({ ...formData, nationalID: e.target.value })}
                        required
                    />
                    <input
                        type="tel"
                        placeholder="Phone"
                        value={formData.Phone || formData.phone || ''}
                        onChange={(e) => onFormChange({ ...formData, phone: e.target.value })}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={formData.Email || formData.email || ''}
                        onChange={(e) => onFormChange({ ...formData, email: e.target.value })}
                    />
                    <input
                        type="text"
                        placeholder="Address"
                        value={formData.Address || formData.address || ''}
                        onChange={(e) => onFormChange({ ...formData, address: e.target.value })}
                    />
                    <button type="submit">{editId ? 'Update' : 'Add'} Customer</button>
                    {editId && <button type="button" onClick={() => onFormChange({})}>Cancel</button>}
                </form>
            </div>

            <div className="search-container">
                <input
                    type="text"
                    placeholder="Search customers..."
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
                        <th>Full Name</th>
                        <th>National ID</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Address</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {customers.map((customer) => (
                        <tr key={customer.CustomerID}>
                            <td>{customer.CustomerID}</td>
                            <td>{customer.FullName}</td>
                            <td>{customer.NationalID}</td>
                            <td>{customer.Phone}</td>
                            <td>{customer.Email}</td>
                            <td>{customer.Address}</td>
                            <td className="actions">
                                <button onClick={() => onEdit(customer)} className="edit-btn">Edit</button>
                                <button onClick={() => onDelete(customer.CustomerID)} className="delete-btn">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}
